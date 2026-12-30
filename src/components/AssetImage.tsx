'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';

interface Props {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  fallback?: ReactNode;
  onMissing?: () => void;
}

export default function AssetImage({ src, alt, className, style, fallback = null, onMissing }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={() => {
        setFailed(true);
        onMissing?.();
      }}
    />
  );
}
