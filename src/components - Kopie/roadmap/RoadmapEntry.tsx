import React, {ReactNode} from "react";
import RoadmapState, {colorsForState, iconForState} from "@site/src/components/roadmap/RoadmapState";

interface RoadmapEntryProps {
    state: RoadmapState;
    children: ReactNode;
    skip?: number;
    length?: number;
    link?: string;
}

const RoadmapEntry: React.FC<RoadmapEntryProps> = ({state, children, length, skip, link}) => {
    const icon = iconForState(state);
    let lengthClass = 'col-span-' + (length || 2);
    let skipClass = skip > 0 ? 'col-start-' + skip : '';
    const content = (
        <>
            <div className="flex flex-col flex-grow overflow-hidden">
                {children}
            </div>
            <div className="w-4 ml-2">
                {icon}
            </div>
        </>
    );
    if (link) {
        return (
            <a href={link} target="_blank"
               className={`cursor-pointer flex m-2 p-3 text-sm rounded ${colorsForState(state)} ${skipClass} ${lengthClass}`}
               style={{'minHeight': '5em'}}>
                {content}
            </a>
        );
    }
    return (
        <div
            className={`flex m-2 p-3 text-sm rounded ${colorsForState(state)} ${skipClass} ${lengthClass}`}
            style={{'minHeight': '5em'}}
        >
            {content}
        </div>
    );
}

export default RoadmapEntry;