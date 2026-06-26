import { useEffect, useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import ivDocProject from "../data/ivDocProject";

function IVDocCarousel() {
  const screenshots = ivDocProject.screenshots;

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === screenshots.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? screenshots.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(timer);
  }, [current]);

  return (
    <div className="relative">

      {/* Browser Frame */}

      <div className="overflow-hidden rounded-[30px] border border-slate-700 bg-slate-900 shadow-[0_25px_80px_rgba(6,182,212,0.25)]">

        {/* Browser Header */}

        <div className="flex items-center gap-2 border-b border-slate-700 bg-slate-800 px-5 py-3">

          <div className="h-3 w-3 rounded-full bg-red-400"></div>

          <div className="h-3 w-3 rounded-full bg-yellow-400"></div>

          <div className="h-3 w-3 rounded-full bg-green-400"></div>

        </div>

        {/* Screenshot */}

        <img
          src={screenshots[current].image}
          alt={screenshots[current].title}
          className="w-full object-cover transition-all duration-700"
        />

      </div>

      {/* Previous */}

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/80 p-4 text-white backdrop-blur transition hover:bg-cyan-600"
      >
        <FaChevronLeft />
      </button>

      {/* Next */}

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/80 p-4 text-white backdrop-blur transition hover:bg-cyan-600"
      >
        <FaChevronRight />
      </button>

      {/* Dots */}

      <div className="mt-6 flex justify-center gap-3">

        {screenshots.map((_, index) => (

          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 w-3 rounded-full transition-all ${
              current === index
                ? "w-10 bg-cyan-500"
                : "bg-slate-600"
            }`}
          />

        ))}

      </div>

      {/* Title */}

      <h3 className="mt-5 text-center text-xl font-bold text-white">

        {screenshots[current].title}

      </h3>

      {/* Description */}

      <p className="mt-2 text-center text-slate-400">

        {screenshots[current].description}

      </p>

    </div>
  );
}

export default IVDocCarousel;