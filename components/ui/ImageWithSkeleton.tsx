"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type ImageWithSkeletonProps = ImageProps;

export function ImageWithSkeleton({ className = "", onLoad, alt, ...props }: ImageWithSkeletonProps) {
  const [loaded, setLoaded] = useState(false);
  return <><span aria-hidden="true" className={`absolute inset-0 animate-pulse bg-ink/10 transition-opacity duration-300 motion-reduce:animate-none ${loaded ? "opacity-0" : "opacity-100"}`} /><Image {...props} alt={alt} className={className} onLoad={(event) => { setLoaded(true); onLoad?.(event); }} /></>;
}
