import React from "react";
import useBaseUrl from '@docusaurus/useBaseUrl';

interface VideoCardProps {
    videoUrl: any;
    videoAbout: string;
    title: string;
    inhalt: string;
    tags: string;
    link: string;
    linkText: string;
}

export const VideoCard: React.FC<VideoCardProps> = ({videoUrl, videoAbout, title, inhalt, tags, link, linkText}) => {
    const isAbsoluteUrl = /^(?:[a-z]+:)?\/\//i.test(videoUrl);
    const finalVideoUrl = isAbsoluteUrl ? videoUrl : useBaseUrl(videoUrl);

    return (
        <div className="bg-white border border-gray-300 rounded-lg shadow-lg flex flex-col">
            <div className="flex">
                <video
                    data-title={title}
                    src={finalVideoUrl}
                    about={videoAbout}
                    className="w-full rounded-t-lg"
                    controls
                />
            </div>
            <div className="p-5 flex flex-col rounded-b-lg h-100">
                <div className="text-lg font-bold mb-5 text-gray-900">
                    {title}
                </div>
                <dl>
                    <div className="grid grid-cols-4 gap-4 text-sm">
                        <dt className="font-bold text-right text-gray-900">Inhalt</dt>
                        <dd className="text-gray-700 col-span-3 ">{inhalt}</dd>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm mt-2">
                        <dt className="font-bold text-right text-gray-900">Tags</dt>
                        <dd className="text-gray-700 col-span-3 ">{tags}</dd>
                    </div>
                    {link && linkText && (
                        <div className="grid grid-cols-4 gap-4 text-sm mt-2">
                            <dt className="font-bold text-right text-gray-900">Verwendung</dt>
                            <dd className="text-gray-700 col-span-3 ">
                                <a href={link}>{linkText}</a>
                            </dd>
                        </div>
                    )}
                </dl>
            </div>
        </div>
    )
}