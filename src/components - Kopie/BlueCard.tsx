import React from "react";

interface BlueCardProps {
    children: any;
    headline: string;
    imageSrc: string;
    imageAlt: string;
}

const BlueCard: React.FC<BlueCardProps> = ({children, headline, imageSrc, imageAlt}) => {
    return (
        <div className="bg-white border border-gray-300 rounded-lg shadow-lg flex flex-col">
            <div className="flex p-5 ">
                <img src={imageSrc} alt={imageAlt} style={{ aspectRatio: "1/1" }} />
            </div>
            <div className="bg-itplr-color-blau-100 border-t p-5 flex-grow flex flex-col rounded-b-lg">
                <div className="mb-4 text-lg h-16 font-bold text-gray-900">
                    {headline}
                </div>
                {children}
            </div>
        </div>
    )
}
export default BlueCard;