"use client";

import Link from "next/link";

import { useState, useEffect } from "react";

import Circle from "@/components/svg/Circle";

import slides from "@/utils/data/slides.mjs";

const Carousel = () => {
  const [current, setCurrent] = useState(0);

  // const prevSlide = () => {
  //   setCurrent((previous) =>
  //     previous === 0 ? slides.length - 1 : previous - 1
  //   );
  // };

  const nextSlide = () => {
    setCurrent((previous) =>
      previous === slides.length - 1 ? 0 : previous + 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative mx-auto p-0 sm:p-8 w-full md:container">
      <Link href={slides[current].image_url} target="_blank">
        <img
          className="rounded-lg w-full h-full object-cover cursor-pointer"
          src={slides[current].image_url}
          alt={slides[current].caption}
        />
      </Link>

      <div className="absolute left-1/2 -translate-x-1/2 -bottom-8 sm:bottom-0 flex flex-wrap gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`${
              current !== index
                ? "rounded-full p-2 text-white cursor-pointer bg-gray-400 hover:bg-gray-700 active:bg-gray-800 group"
                : "rounded-full p-2 text-white cursor-pointer bg-gray-600 hover:bg-gray-700 active:bg-gray-800 group"
            }`}
            onClick={() => setCurrent(index)}
          >
            <Circle size={2} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
