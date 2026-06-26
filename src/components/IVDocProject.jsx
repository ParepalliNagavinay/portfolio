import {
  FaGithub,
  FaCheckCircle,
} from "react-icons/fa";

import IVDocCarousel from "./IVDocCarousel";
import ivDocProject from "../data/ivDocProject";

function IVDocProject() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-6 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mb-8 inline-flex rounded-full bg-cyan-500/20 px-5 py-2 text-cyan-300">
          📄 Featured OCR Project
        </div>

        <div className="mb-10 h-1 w-28 rounded-full bg-gradient-to-r from-cyan-500 via-blue-400 to-indigo-500"></div>

        <div className="grid items-center gap-20 lg:grid-cols-[0.9fr_1.1fr]">

          {/* LEFT */}

          <div>

            <h2 className="text-5xl font-black leading-tight text-white">
              {ivDocProject.title}
            </h2>

            <p className="mt-5 text-2xl font-semibold text-cyan-400">
              {ivDocProject.subtitle}
            </p>

            {/* Badges */}

            <div className="mt-6 flex flex-wrap gap-3">

              {ivDocProject.badges.map((badge) => (

                <span
                  key={badge.text}
                  className={`rounded-full bg-gradient-to-r ${badge.color} px-4 py-2 text-sm font-medium text-white`}
                >
                  {badge.emoji} {badge.text}
                </span>

              ))}

            </div>

            {/* Description */}

            <p className="mt-8 text-lg leading-9 text-slate-300">
              {ivDocProject.description}
            </p>

            {/* Problem */}

            <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-800/40 p-6">

              <h3 className="text-xl font-bold text-white">
                {ivDocProject.problemTitle}
              </h3>

              <p className="mt-4 leading-8 text-slate-300">
                {ivDocProject.problemDescription}
              </p>

            </div>

            {/* Technologies */}

            <div className="mt-10 flex flex-wrap gap-3">

              {ivDocProject.technologies.map((tech) => (

                <div
                  key={tech.name}
                  className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-white transition hover:border-cyan-400 hover:bg-slate-700"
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
                  OCR
                </h3>

                <p className="mt-2 text-slate-400">
                  AI Extraction
                </p>

              </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-5">

                <h3 className="text-3xl font-black text-white">
                  PDF
                </h3>

                <p className="mt-2 text-slate-400">
                  Multi-format Support
                </p>

              </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-5">

                <h3 className="text-3xl font-black text-white">
                  JSON
                </h3>

                <p className="mt-2 text-slate-400">
                  Structured Output
                </p>

              </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-5">

                <h3 className="text-3xl font-black text-white">
                  AI
                </h3>

                <p className="mt-2 text-slate-400">
                  Document Validation
                </p>

              </div>

            </div>

            {/* Features */}

            <div className="mt-12 grid gap-4 md:grid-cols-2">

              {ivDocProject.features.map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-3"
                >

                  <FaCheckCircle className="text-cyan-400" />

                  <span className="text-slate-200">
                    {feature}
                  </span>

                </div>

              ))}

            </div>

            {/* GitHub Button */}

            <div className="mt-12">

              <a
                href={ivDocProject.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 px-8 py-4 font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/40"
              >

                <FaGithub size={22} />

                GitHub Repository →

              </a>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative">

            {/* Glow */}

            <div className="absolute -inset-6 rounded-[40px] bg-cyan-600/20 blur-3xl"></div>

            <div className="relative">

              <div className="mb-6">

                <h3 className="text-2xl font-bold text-white">
                  Product Walkthrough
                </h3>

                <p className="mt-2 text-slate-400">
                  Explore the Intelligent OCR workflow from upload to structured data extraction.
                </p>

              </div>

              <IVDocCarousel />

            </div>

          </div>

        </div>

        {/* Bottom Divider */}

        <div className="mt-20 border-b border-slate-800"></div>

      </div>

    </section>
  );
}

export default IVDocProject;