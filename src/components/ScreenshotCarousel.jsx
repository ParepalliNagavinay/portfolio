import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import landing from "../assets/projects/veri-detect/landing.png";
import dashboard from "../assets/projects/veri-detect/dashboard.png";
import workspace from "../assets/projects/veri-detect/workspace.png";
import detection from "../assets/projects/veri-detect/detection.png";

const screenshots = [
  {
    title: "Landing Page",
    description:
      "AI-powered homepage introducing Veri-Detect.",
    image: landing,
  },
  {
    title: "Project Dashboard",
    description:
      "Manage inspection projects and workspaces.",
    image: dashboard,
  },
  {
    title: "Inspection Workspace",
    description:
      "Configure inspection settings and run analysis.",
    image: workspace,
  },
  {
    title: "Detection Result",
    description:
      "AI detects defects with bounding boxes and labels.",
    image: detection,
  },
];

export default function ScreenshotCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % screenshots.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const previous = () => {
    setCurrent((prev) =>
      prev === 0 ? screenshots.length - 1 : prev - 1
    );
  };

  const next = () => {
    setCurrent((prev) =>
      (prev + 1) % screenshots.length
    );
  };

  return (
    <div className="relative">

      <div className="relative overflow-hidden rounded-[30px] border border-slate-700 bg-slate-900 shadow-[0_25px_80px_rgba(59,130,246,0.25)]">

    <div className="flex items-center gap-2 border-b border-slate-700 bg-slate-800 px-5 py-3">

        <div className="h-3 w-3 rounded-full bg-red-400"></div>

        <div className="h-3 w-3 rounded-full bg-yellow-400"></div>

        <div className="h-3 w-3 rounded-full bg-green-400"></div>

        </div>



<img
    src={screenshots[current].image}
    alt={screenshots[current].title}
    className="w-full h-auto object-cover"
/>

      </div>

      <button
        onClick={previous}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-3 shadow-lg backdrop-blur hover:bg-white"
      >
        <ChevronLeft size={22} />
      </button>

      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-3 shadow-lg backdrop-blur hover:bg-white"
      >
        <ChevronRight size={22} />
      </button>

      <div className="mt-5 flex justify-center gap-3">

        {screenshots.map((_, index) => (

          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 w-3 rounded-full transition ${
              current === index
                ? "bg-blue-600"
                : "bg-slate-400"
            }`}
          />

        ))}

      </div>

      <p className="mt-5 text-center text-slate-500">

        {screenshots[current].title}

      </p>
      <p className="mt-2 text-center text-slate-400">
    {screenshots[current].description}
</p>

    </div>
  );
}