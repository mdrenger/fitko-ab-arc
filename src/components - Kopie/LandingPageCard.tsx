import React from "react";
import IconArrowRight from "@site/src/components/IconArrowRight";

interface LandingPageCardProps {
  caption: string;
  text: string;
  link: string;
  imageSrc: string;
  imageAlt: string;
  termineLink: string;
  termineText: string;
}

export const LandingPageCard: React.FC<LandingPageCardProps> = ({caption, text, link, imageSrc, imageAlt, termineLink, termineText}) => {
  return <div className="bg-itplr-color-blau-100 border border-gray-300 rounded-lg shadow-lg flex flex-col">
    <a href={link}>
      <img className="rounded-t-lg" src={imageSrc} alt={imageAlt}/>
    </a>
    <div className="p-5 flex-grow flex flex-col">
      <a href={link}>
        <h5 className="mb-4 text-xl font-bold tracking-tight text-gray-900">
          {caption}
        </h5>
      </a>
      <p className="mb-5 font-normal text-gray-700">
        {text}
      </p>
    </div>
    <div className="p-5">
      <a
          href={link}
          className="block items-center px-4 py-3 text-sm font-medium text-center text-white bg-itplr-color-blau-400 rounded-lg hover:bg-itplr-color-blau-500 hover:text-white focus:ring-4 focus:outline-none focus:bg-itplr-color-blau-500"
      >
        Jetzt informieren
        <IconArrowRight />
      </a>
    </div>
    <a href={termineLink} className="p-5 pt-0 text-blue-800 text-sm text-center">{termineText}</a>
  </div>;
}
