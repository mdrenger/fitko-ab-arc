import React, {ReactNode} from "react";
import RoadmapState, {colorsForState, iconForState, textForState} from "@site/src/components/roadmap/RoadmapState";

const RoadmapLegend = (): ReactNode => {
    return (
        <div className="flex gap-5 text-xs font-bold mt-3">
            {
                ['open', 'in progress', 'done'].map((state: RoadmapState) =>
                    <div className={`flex items-center gap-2 p-2 rounded ${colorsForState(state)}`} key={state}>
                        {iconForState(state)}
                        {textForState(state)}
                    </div>
                )
            }
        </div>
    );
}

export default RoadmapLegend;