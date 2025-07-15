import React, {ReactNode} from "react";

type RoadmapState = "open" | "in progress" | "done";
export default RoadmapState;

export const colorsForState = (state: RoadmapState): string => {
    const textColor = state === 'done' ? 'text-white' : 'text-black';
    let bgColor;
    switch (state) {
        case 'in progress':
            bgColor = 'bg-itplr-color-blau-300';
            break;
        case 'done':
            bgColor = 'bg-itplr-color-blau-600';
            break;
        default:
            bgColor = 'bg-itplr-color-grau-200';
            break;
    }
    return `${textColor} ${bgColor}`;
}

export const textForState = (state: RoadmapState) => {
    switch (state) {
        case "open":
            return "Noch offen"
        case "in progress":
            return "In Arbeit"
        case "done":
            return "Fertig";
    }
    return 'unknown';
}

const InProgressIcon = () => {
    return (
        <div className="bg-white rounded rounded-full w-4 h-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"
                 transform="rotate(180)">
                <path d="M8 15A7 7 0 1 0 8 1zm0 1A8 8 0 1 1 8 0a8 8 0 0 1 0 16"/>
            </svg>
        </div>
    );
}

const OpenIcon = () => {
    return (
        <div className="bg-white rounded rounded-full w-4 h-4 border border-black">
            &nbsp;
        </div>
    );
}

const CheckmarkIcon = () => {
    return (
        <div className="bg-itplr-color-blau-600 text-white rounded rounded-full w-4 h-4 border border-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                <path
                    d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425z"/>
            </svg>
        </div>
    );
}

export const iconForState = (state: RoadmapState): ReactNode => {
    let icon;
    if (state === 'in progress') {
        icon = <InProgressIcon/>;
    } else if (state === 'done') {
        icon = <CheckmarkIcon/>;
    } else {
        icon = <OpenIcon/>
    }
    return (
        <div className="relative group inline-block">
            {icon}
            <div
                className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block bg-gray-800 text-white text-sm px-2 py-1 rounded">
                {textForState(state)}
            </div>
        </div>
    );
}