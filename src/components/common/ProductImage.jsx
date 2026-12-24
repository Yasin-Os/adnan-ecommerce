import React, { useState } from 'react';

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="500" viewBox="0 0 600 500">
      <rect width="600" height="500" fill="#eef4f0"/>
      <circle cx="300" cy="215" r="56" fill="#c1e3d3"/>
      <text x="300" y="232" text-anchor="middle" font-family="sans-serif" font-size="42" font-weight="700" fill="#0b6e4f">A</text>
      <text x="300" y="310" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#4c5754">Adnan-ইকমার্স</text>
    </svg>`
  );

export default function ProductImage({ src, alt, className = '', ...rest }) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_SVG);

  React.useEffect(() => {
    setImgSrc(src || FALLBACK_SVG);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (imgSrc !== FALLBACK_SVG) setImgSrc(FALLBACK_SVG);
      }}
      {...rest}
    />
  );
}
