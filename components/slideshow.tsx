import React, { useEffect, useState } from "react";

interface SlideshowProps {
  images: string[];
  interval?: number;
  className?: string;
}

export const Slideshow: React.FC<SlideshowProps> = ({
  images,
  interval = 3000,
  className,
}) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <div
      className={`relative min-w-[300px] h-[420px] rounded-xl  flex items-center justify-center overflow-hidden shadow ${className ?? ""}`}
    >
      {images.map((img, idx) => (
        <img
          key={img}
          src={img}
          alt={`Slideshow image ${idx + 1}`}
          className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-700 ${idx === current ? "opacity-100 z-10" : "opacity-0 z-0"}`}
        />
      ))}
      {/* <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, idx) => (
          <span
            key={idx}
            className={`block w-3 h-3 rounded-full bg-orange-300 transition-all duration-300 ${idx === current ? "scale-125 bg-red-500" : "opacity-60"}`}
          />
        ))}
      </div> */}
    </div>
  );
};
