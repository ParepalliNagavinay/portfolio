import ScreenshotCarousel from "./ScreenshotCarousel";

import {
  FaGithub,
  FaCheckCircle,
  FaReact,
  FaPython,
} from "react-icons/fa";

import {
  SiFastapi,
  SiOpencv,
} from "react-icons/si";

const features = [
  "🎯 Print Defect Detection",
  "🎨 Color Stain Detection",
  "🧽 Smudge Detection",
  "🧠 AI Image Alignment",
  "📄 OCR Integration",
  "🔥 Heatmap Visualization",
  "📦 Bounding Box Detection",
  "⚡ Real-Time Inspection",
];

const techStack = [
  {
    name: "React",
    icon: <FaReact />,
  },
  {
    name: "Python",
    icon: <FaPython />,
  },
  {
    name: "FastAPI",
    icon: <SiFastapi />,
  },
  {
    name: "OpenCV",
    icon: <SiOpencv />,
  },
  {
    name: "OCR",
  },
  {
    name: "SSIM",
  },
  {
    name: "SIFT",
  },
  {
    name: "Homography",
  },
];

function FeaturedProject() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-6 py-20">

      <div className="mx-auto max-w-7xl">

        <div className="mb-8 inline-flex rounded-full bg-blue-500/20 px-5 py-2 text-blue-300">
          ⭐ Featured Project
        </div>

        <div className="mb-10 h-1 w-28 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500"></div>

        <div className="grid items-center gap-20 lg:grid-cols-[0.9fr_1.1fr]">

          {/* LEFT */}

          <div>

            <h2 className="text-5xl font-black leading-tight text-white">
              Veri-Detect
            </h2>

            <p className="mt-5 text-2xl font-semibold text-blue-400">
              AI Fabric Quality Inspection Platform
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <span className="rounded-full bg-blue-500/15 px-4 py-2 text-sm font-medium text-blue-300">
                🚀 AI Powered
              </span>

              <span className="rounded-full bg-emerald-500/15 px-4 py-2 text-sm font-medium text-emerald-300">
                👁 Computer Vision
              </span>

              <span className="rounded-full bg-violet-500/15 px-4 py-2 text-sm font-medium text-violet-300">
                ⚡ Real-Time Detection
              </span>

              <span className="rounded-full bg-orange-500/15 px-4 py-2 text-sm font-medium text-orange-300">
                🏭 Textile Industry
              </span>

            </div>

            <p className="mt-8 text-lg leading-9 text-slate-300">
              Veri-Detect is an AI-powered Computer Vision platform that
              automates garment quality inspection by detecting print defects,
              color stains, smudges, misalignment and manufacturing defects
              using advanced image processing algorithms.
            </p>

            <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-800/40 p-6">

              <h3 className="text-xl font-bold text-white">
                What Veri-Detect Solves
              </h3>

              <p className="mt-4 leading-8 text-slate-300">
                Manual garment inspection is slow, inconsistent and prone
                to human error. Veri-Detect automates inspection using
                Computer Vision to identify print defects, color stains,
                smudges and alignment issues with real-time feedback.
              </p>

            </div>

            {/* Technology */}

            <div className="mt-10 flex flex-wrap gap-3">

              {techStack.map((tech) => (

                <div
                  key={tech.name}
                  className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-white"
                >

                  {tech.icon}

                  {tech.name}

                </div>

              ))}

            </div>
                        {/* Project Metrics */}

            <div className="mt-10 grid grid-cols-2 gap-5">

              <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-5">

                <h3 className="text-3xl font-black text-white">
                  Stereo
                </h3>

                <p className="mt-2 text-slate-400">
                  Vision System
                </p>

              </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-5">

                <h3 className="text-3xl font-black text-white">
                  AI
                </h3>

                <p className="mt-2 text-slate-400">
                  Defect Detection
                </p>

              </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-5">

                <h3 className="text-3xl font-black text-white">
                  Real-Time
                </h3>

                <p className="mt-2 text-slate-400">
                  Inspection
                </p>

              </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-5">

                <h3 className="text-3xl font-black text-white">
                  OpenCV
                </h3>

                <p className="mt-2 text-slate-400">
                  Computer Vision
                </p>

              </div>

            </div>

            {/* Features */}

            <div className="mt-12 grid gap-4 md:grid-cols-2">

              {features.map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-3"
                >

                  <FaCheckCircle className="text-green-400" />

                  <span className="text-slate-200">

                    {feature}

                  </span>

                </div>

              ))}

            </div>

            {/* GitHub */}

            <div className="mt-12">

              <a
                href="https://github.com/ParepalliNagavinay"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-8 py-4 font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-blue-500/40"
              >

                <FaGithub size={22} />

                GitHub Repository →

              </a>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative">

            {/* Glow */}

            <div className="absolute -inset-6 rounded-[40px] bg-blue-600/20 blur-3xl"></div>

            <div className="relative">

              <div className="mb-6">

                <h3 className="text-2xl font-bold text-white">
                  Product Walkthrough
                </h3>

                <p className="mt-2 text-slate-400">
                  Explore the AI-powered fabric inspection workflow.
                </p>

              </div>

              <ScreenshotCarousel />

            </div>

          </div>

        </div>

        <div className="mt-20 border-b border-slate-800"></div>

      </div>

    </section>
  );
}

export default FeaturedProject;