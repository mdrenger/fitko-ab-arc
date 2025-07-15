import React from "react";

interface TerminProps {
    anchor: string;
    title: string;
    date: Date;
    children: any;
    turnus: string;
    imageSrc: string;
    imageAlt: string;
}

function formatDate(date: Date): string {
    return date.toLocaleDateString('de', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

const Termin: React.FC<TerminProps> = ({anchor, title, date, children, turnus, imageSrc, imageAlt}) => {
    return (
        <article className="grid grid-cols-4">
            <img className="rounded-lg w-full border" alt={imageAlt} src={imageSrc}/>
            <div className="flex flex-col col-span-3">
                <div className="text-gray-500 font-medium text-xs px-5">
                    Nächster Termin:
                </div>
                <div className="text-gray-600 font-bold px-5">
                    {formatDate(date)}
                </div>
                <h3 className="pl-5 mt-3 text-2xl" id={anchor}>{title}</h3>
                <div className="flex-grow px-5">
                    {children}
                </div>
                <div className="flex items-end text-sm ml-5 py-5 text-gray-500 border-t mt-5">
                    <span><b>Turnus:&nbsp;</b>{turnus}</span>
                </div>
            </div>
        </article>
    );
}

export default Termin;