import React from "react";
import {formatReleaseDate} from "@site/src/components/changelog/common";

interface ChangelogFilterProps {
    services: string[],
    testReleases: string[],
    nameFilter: string | null,
    setNameFilter: (serviceName: string) => void,
}

export const ChangelogFilter: React.FC<ChangelogFilterProps> = ({services, testReleases, nameFilter, setNameFilter}) => {
  const releaseDates: Date[] = testReleases.map(releaseDate => new Date(releaseDate));
  const years: number[] = Array.from(new Set(releaseDates.map((releaseDate) => releaseDate.getFullYear()))).sort().reverse();
  return (
    <>
      <h2>Filter</h2>
      <details open>
        <summary className="py-2 font-bold">Komponenten</summary>
        <div>
          {
            services.map((service) => <div className="flex items-center mb-1.5 ml-4" key={service}>
                <input
                  id={"filter-" + service}
                  type="checkbox"
                  key={service}
                  checked={nameFilter === service}
                  onChange={() => setNameFilter(nameFilter === service ? null : service)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 mr-2"
                />
                <label
                  htmlFor={"filter-" + service}
                  className="text-sm font-medium text-gray-700"
                >
                  {service}
                </label>
              </div>
            )}
        </div>
      </details>
      <details open>
        <summary className="py-2 font-bold">Datum</summary>
          {
              years.map((year) => (
                  <details key={year} className="pl-4">
                      <summary className="py-2 font-bold">{year}</summary>
                      <div className="mt-1">
                          {releaseDates
                              .filter((releaseDate) => releaseDate.getFullYear() == year)
                              .map(release => <div className="ml-4 mb-1" key={release.toLocaleString()}>

                                <a className="text-s font-medium" href={`#${release.toISOString().substring(0, 10)}`}>{formatReleaseDate(release)}</a>
                          </div>)}
                      </div>
                  </details>
              ))
          }
      </details>
    </>
  );
}
