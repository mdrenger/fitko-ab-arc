import React from "react";
import {ServiceReleaseNotes} from "@site/src/components/changelog/ServiceReleaseNotes";
import {formatReleaseDate, releaseAnchorLink} from "@site/src/components/changelog/common";
// @ts-ignore
import Heading from "@theme/Heading";

interface ChangelogEntryProps {
  date: string,
  entries: ChangelogEntry[]
}

export const ChangelogEntry: React.FC<ChangelogEntryProps> = ({date, entries}) => {
  return (
    <div id={date}>
      <div className="flex gap-x-3">
        <div className="relative last:after:hidden after:absolute after:top-6 after:bottom-0 after:start-3.5 after:w-px after:translate-x-1.5 after:bg-gray-200">
          <div className="relative z-10 h-6 flex justify-center items-center">
            <div className="w-3 h-3 rounded-full bg-blue-800"></div>
            <div className="w-2 h-2 absolute rounded-full bg-white"></div>
          </div>
        </div>
        <div className="grow pb-3">
          <div className="font-medium text-blue-800 uppercase mb-3">
            <Heading as="h3" id={date}>{formatReleaseDate(new Date(date))}</Heading>
          </div>
          {entries.map((entry) => <ServiceReleaseNotes entry={entry} key={entry.name + entry.version} />)}
        </div>
      </div>
    </div>
  );
}
