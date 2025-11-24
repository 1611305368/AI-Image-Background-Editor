import React from 'react';

interface ImageViewerProps {
  src: string;
  alt: string;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({ src, alt }) => {
  return (
    <div className="w-full h-full flex items-center justify-center p-2">
      <img
        src={src}
        alt={alt}
        className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-sm"
      />
    </div>
  );
};