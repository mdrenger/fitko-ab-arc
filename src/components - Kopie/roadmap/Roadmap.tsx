import React, {ReactNode} from "react";
import RoadmapLegend from "@site/src/components/roadmap/RoadmapLegend";

interface RoadmapProps {
    children: ReactNode;
}

const RoadmapHeader: React.FC<RoadmapProps> = ({children}) => {
    return (
        <span className="font-semibold text-sm border border-2 border-b-0 border-black p-2 rounded-t text-center mx-3">
            {children}
        </span>
    );
}

const Roadmap: React.FC<RoadmapProps> = ({children}) => {
    return (
        <div className="mb-5">
            <div className="overflow-x-auto overflow-hidden">
                <div className="relative mb-16" style={{minWidth: '1200px'}}>
                    <div className="absolute top-0 bottom-0 w-full">
                        <div className="grid grid-cols-5 gap-3">
                            <RoadmapHeader>1. Quartal</RoadmapHeader>
                            <RoadmapHeader>2. Quartal</RoadmapHeader>
                            <RoadmapHeader>3. Quartal</RoadmapHeader>
                            <RoadmapHeader>4. Quartal</RoadmapHeader>
                            <RoadmapHeader>Backlog</RoadmapHeader>
                        </div>
                        <div className="grid grid-cols-5 gap-3 h-full">
                            <span className="bg-gray-200 rounded"></span>
                            <span className="bg-gray-200 rounded"></span>
                            <span className="bg-gray-200 rounded"></span>
                            <span className="bg-gray-200 rounded"></span>
                            <span className="bg-gray-200 rounded"></span>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="pt-10"></div>
                        {children}
                    </div>
                </div>
            </div>
            <RoadmapLegend/>
        </div>
    )
}
export default Roadmap;