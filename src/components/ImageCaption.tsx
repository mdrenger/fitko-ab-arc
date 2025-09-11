import React from 'react';

interface ImageCaptionProps {
  text: string;
}

const ImageCaption: React.FC<ImageCaptionProps> = ({ text }) => {
  return (
    <div className="img-caption">
      {text}
    </div>
  );
};

export default ImageCaption;