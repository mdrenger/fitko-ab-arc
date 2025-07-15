import React from "react";

interface CardContactProps {
  children: any;
  title: string;
  imageSrc: string;
  imageAlt: string;
}

const CardContact: React.FC<CardContactProps> = ({title, imageSrc, imageAlt, children}) => {
  return (
    <div className="bg-white border border-gray-300 rounded-lg shadow-lg flex flex-col">
      <div className="flex p-5">
        <img src={imageSrc} alt={imageAlt} className="w-16 h-16 m-auto"  />
      </div>
      <div className="bg-white p-5 flex-grow flex flex-col rounded-b-lg">
        <div className="mb-10 h-12 text-xl text-center font-bold text-gray-900">
          {title}
        </div>
        {children}
      </div>
    </div>
  )
}
export default CardContact;
