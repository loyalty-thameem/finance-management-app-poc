import React from "react";

interface Props {
  src: string | null;
  alt?: string;
  className?: string;
}

const PreviewImage= ({ src, alt = "Preview", className = "preview-image" }:Props) => {
  if (!src) return null;
  return <img src={src} alt={alt} className={className} />;
};

export default PreviewImage;
