import {ChangelogEntry} from "@site/src/components/changelog/ChangelogEntry";
import React from "react";

interface ChangelogListProps {
  entries: {
    date: string,
    entries: ChangelogEntry[],
  }[],
}

export const ChangelogList: React.FC<ChangelogListProps> = ({entries}) => {
  return (
    <>
      {entries.map((entryNotes) => {
        if (entryNotes.entries.length === 0) {
          // do not render dates without notes
          return null;
        }
        return <ChangelogEntry date={entryNotes.date} entries={entryNotes.entries} key={entryNotes.date}/>
      })}
    </>
  );
}
