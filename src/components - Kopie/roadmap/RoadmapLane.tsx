import React, {ReactNode} from "react";

const RoadmapLane: React.FC<{ children: ReactNode }> = ({children}): ReactNode => {
    return <div className="grid grid-cols-10 gap-3">{children}</div>
}

export default RoadmapLane;