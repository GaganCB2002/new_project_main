"use client";

import { useState, useRef, useEffect } from "react";

const videos = [
  "/video/Cinematic_Product_Launch_Video.mp4",
  "/video/Master_Prompt_Build_an_Enterp.mp4",
];

export function BackgroundVideoLoop() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleEnded = () => {
    setCurrentIndex((prev) => (prev + 1) % videos.length);
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.error("Video play failed:", e));
    }
  }, [currentIndex]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-black">
      <video
        ref={videoRef}
        key={videos[currentIndex]}
        src={videos[currentIndex]}
        onEnded={handleEnded}
        autoPlay
        muted
        playsInline
        className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover opacity-60"
      />
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px]" />
    </div>
  );
}
