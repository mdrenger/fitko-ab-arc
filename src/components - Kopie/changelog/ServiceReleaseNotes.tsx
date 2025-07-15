import React from "react";
// @ts-ignore
import Heading from "@theme/Heading";
import {formatReleaseDate, releaseAnchorLink} from "@site/src/components/changelog/common";

interface EnvReleaseDateProps {
    releases: string[],
    environment: string,
}

const EnvReleaseDate: React.FC<EnvReleaseDateProps> = ({releases, environment}) => {
    return (
        <td
            className={`p-1 text-center ${releases[environment] ? 'bg-green-50' : 'bg-white'}`}
            style={{minWidth: '8em'}}
        >
            {!!releases[environment] ? formatReleaseDate(new Date(releases[environment])) : '-'}
        </td>
    );
}

interface ReleaseDatesByEnvProps {
    entry: any,
}

const ReleaseDatesByEnv: React.FC<ReleaseDatesByEnvProps> = ({entry}) => {
    return (
        <table className="table-auto text-sm mt-2">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr className="border-0">
                <th className="p-1 text-center" style={{minWidth: '8em'}}>TEST</th>
                <th className="p-1 text-center" style={{minWidth: '8em'}}>STAGE</th>
                <th className="p-1 text-center" style={{minWidth: '8em'}}>PROD</th>
            </tr>
            </thead>
            <tbody>
            <tr>
                <EnvReleaseDate releases={entry.releases} environment="test"/>
                <EnvReleaseDate releases={entry.releases} environment="stage"/>
                <EnvReleaseDate releases={entry.releases} environment="prod"/>
            </tr>
            </tbody>
        </table>
    );
}

interface ServiceReleaseNotesProps {
    entry: ChangelogEntry,
}

export const ServiceReleaseNotes: React.FC<ServiceReleaseNotesProps> = ({entry}) => {
    return (
        <div className="mb-8">
            <div className="flex justify-between gap-1">
                <Heading as="h3" id={releaseAnchorLink(entry)}>{entry.name} {entry.version}</Heading>
            </div>
            <ul className="text-gray-700">
                {entry.notes.map((note) => (
                    <li key={note} className="lading-6 mb-2">
                        <div dangerouslySetInnerHTML={{__html: note}}></div>
                    </li>
                ))}
                <li className="leading-6 mb-2">
                    Release-Zeitpunkte für die einzelnen FIT-Connect Umgebungen:
                    <ReleaseDatesByEnv entry={entry}/>
                </li>
            </ul>
        </div>
    );
}
