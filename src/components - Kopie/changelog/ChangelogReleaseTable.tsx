import React, {useEffect, useState} from "react";
// @ts-ignore
import Link from "@docusaurus/Link";
// @ts-ignore
import useBaseUrl from "@docusaurus/useBaseUrl";
import {ErrorBox} from "@site/src/components/ErrorBox";
import {formatReleaseDate, releaseAnchorLink} from "@site/src/components/changelog/common";
import FilterDropdown from "@site/src/components/changelog/FilterDropdown";

interface ReleaseLinkProps {
    entry: ChangelogEntry,
}

const ReleaseLink: React.FC<ReleaseLinkProps> = ({entry}) => {
    return <div>
        <Link to={`/docs/changelog#${releaseAnchorLink(entry)}`}>{entry.name} {entry.version}</Link>
    </div>;
}

function datesAreInSameMonth(date1: Date, date2: Date) {
    return date1.getMonth() === date2.getMonth() && date1.getFullYear() === date2.getFullYear();
}

function datesAreOnTheSameDay(date1: Date, date2: Date) {
    return date1.toDateString() === date2.toDateString();
}

function isValidDate(e: ChangelogEntry, env: string) {
    return Object.hasOwn(e.releases, env) && !Number.isNaN(Date.parse(e.releases[env]));
}

// returns how many environments saw releases on this day
const countReleasedEnvironmentsAt = (date: Date, changelog: ChangelogEntry[], environments: string[]): number => {
    const envsOnThisDay = new Set<string>();
    changelog.forEach(entry => {
        environments.forEach(env => {
            if (isValidDate(entry, env)) {
                if (datesAreOnTheSameDay(new Date(entry.releases[env]), date)) {
                    envsOnThisDay.add(env)
                }
            }
        })
    });

    return envsOnThisDay.size;
}
// this function basically calculates how many table rows will appear for a month (used for rowspan)
const countReleaseDatesInSameMonth = (date: Date, changelog: ChangelogEntry[], environments: string[]): number => {
    const bar: Record<string, number> = changelog.reduce((acc, entry) => {
        environments.forEach(env => {
            if (isValidDate(entry, env)) {
                if (datesAreInSameMonth(new Date(entry.releases[env]), date)) {
                    acc[env + entry.releases[env]] = 1
                }
            }
        })
        return acc;
    }, {});

    return Object.values(bar).reduce((acc: number, v: number): number => acc + v, 0);
}

function monthDifference(date1: Date, date2: Date): number {
    return (date2.getFullYear() - date1.getFullYear()) * 12 + (date2.getMonth() - date1.getMonth());
}

function envStyle(env: string): string {
    switch (env) {
        case 'prod':
            return 'bg-blue-100 font-semibold';
        case 'stage':
            return 'bg-blue-50';
        default:
            return 'bg-white font-light';
    }
}

interface ReleaseTableRowProps {
    allReleaseDates: string[];
    changelog: ChangelogEntry[];
    envFilter: string;
    monthFilter: number;
}

const ReleaseTableRow: React.FC<ReleaseTableRowProps> = ({allReleaseDates, changelog, envFilter, monthFilter}) => {
    let previousReleaseDate = null;
    const environments = !!envFilter
        ? [envFilter]
        : ['prod', 'stage', 'test'];

    return allReleaseDates.map(releaseDate => {
        const date = new Date(releaseDate);
        if (monthFilter > 0) {
            const cutoffDate = new Date();
            cutoffDate.setMonth(cutoffDate.getMonth() - monthFilter);
            if (monthDifference(cutoffDate, date) < 0) {
                return null;
            }
        }

        return environments.map((env) => {
            // find and iterate over matching changelog entries
            const entriesForReleaseDate = changelog
                .filter(e => e.releases[env] === releaseDate)
                .filter(e => isValidDate(e, env))

            // do not render empty rows
            if (entriesForReleaseDate.length == 0) {
                return null
            }

            // check if we have a new day or month, compared to the previous table row
            const newDay = previousReleaseDate == null || date.toDateString() !== previousReleaseDate.toDateString();
            const newMonth = previousReleaseDate == null || !datesAreInSameMonth(previousReleaseDate, date);
            // today will be tomorrow's yesterday
            previousReleaseDate = new Date(releaseDate);

            // render table row with varying rowSpan's for the first 2 columns
            return <tr key={releaseDate + env}>
                {
                    // because of the rowSpan we only render this when the month changed
                    newMonth &&
                    <td
                        className="bg-gray-100 text-center font-semibold"
                        rowSpan={countReleaseDatesInSameMonth(date, changelog, environments)}
                    >
                        {date.toLocaleDateString("de", {month: "long"})}
                    </td>
                }
                {
                    // because of the rowSpan we only render this when the day changed
                    newDay &&
                    <td className="bg-gray-100 text-center font-semibold"
                        rowSpan={countReleasedEnvironmentsAt(date, changelog, environments)}>
                        {formatReleaseDate(date)}
                    </td>
                }
                <td className={`${envStyle(env)} text-center`}>
                    {env.toUpperCase()}
                </td>
                <td className="bg-white">
                    {
                        entriesForReleaseDate.map(entry => <ReleaseLink entry={entry} key={entry.name + entry.version}/>)
                    }
                </td>
            </tr>
        });
    });
}

export const ChangelogReleaseTable = () => {
    const changelogUrl = useBaseUrl('/data/changelog.json');

    const [error, setError] = useState(null);
    const [monthFilter, setMonthFilter] = useState<number>(6);
    const [nameFilter, setNameFilter] = useState<string>('');
    const [envFilter, setEnvFilter] = useState<string>('');
    const [changelog, setChangelog] = useState<ChangelogEntry[]>([]);
    const [filteredChangelog, setFilteredChangelog] = useState<ChangelogEntry[]>([]);
    const [services, setServices] = useState<string[]>([]);
    const [allReleaseDates, setAllReleaseDates] = useState<string[]>([]);

    useEffect(() => {
        fetch(changelogUrl)
            .then(res => res.json())
            .then((dataReceived) => setChangelog(dataReceived))
            .catch((err) => {
                console.error(err);
                setError(err);
            });
    }, []);

    useEffect(() => {
        setFilteredChangelog(changelog.filter(c => !nameFilter || c.name === nameFilter));
    }, [changelog, nameFilter]);

    useEffect(() => {
        const sortedReleaseDates = new Set<string>();
        changelog
            .flatMap((e) => Object.values(e.releases))
            .forEach((date) => sortedReleaseDates.add(date));
        setAllReleaseDates(Array.from(sortedReleaseDates).sort().reverse());
        setServices([...new Set(changelog.map((changelog) => changelog.name))]);
    }, [filteredChangelog, envFilter, monthFilter]);

    if (error) {
        return <ErrorBox caption="Fehler beim laden des Changelogs!" message={error.message}/>;
    }

    return (
        <div>
            <div className="flex mt-12 mb-5 gap-5 items-end">
                <FilterDropdown
                    id="monthFilter"
                    label="Release-Zeitraum"
                    value={monthFilter}
                    setValue={(v) => setMonthFilter(Number(v))}
                    options={[
                        { value: 0, label: "Alle" },
                        { value: 6, label: "Letzte 6 Monate" },
                        { value: 12, label: "Letzte 12 Monate" },
                        { value: 24, label: "Letzte 24 Monate" },
                    ]}
                />
                <FilterDropdown
                    id="envFilter"
                    label="Umgebung"
                    value={envFilter}
                    setValue={(v) => setEnvFilter(String(v))}
                    options={[
                        { value: '', label: "Alle" },
                        { value: 'prod', label: "PROD" },
                        { value: 'stage', label: "STAGE" },
                        { value: 'test', label: "TEST" },
                    ]}
                />
                <FilterDropdown
                    id="nameFilter"
                    label="Komponente"
                    value={nameFilter}
                    setValue={(v) => setNameFilter(String(v))}
                    options={[
                        { value: '', label: "Alle" },
                        ...services.map((service) => ({ value: service, label: service }))
                    ]}
                />
            </div>
            <table className="table w-full">
                <thead>
                <tr className="border-0 bg-gray-100">
                    <th className="w-40">Monat</th>
                    <th className="w-40">Datum</th>
                    <th className="w-40">Umgebung</th>
                    <th>Version</th>
                </tr>
                </thead>
                <tbody>
                <ReleaseTableRow
                    allReleaseDates={allReleaseDates}
                    changelog={filteredChangelog}
                    envFilter={envFilter}
                    monthFilter={monthFilter}
                />
                </tbody>
            </table>
        </div>
    )
};