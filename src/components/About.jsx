import {
  FaCode,
  FaLaptopCode,
  FaBrain,
  FaDatabase,
} from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="bg-white px-6 py-24 md:px-20"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">

          <span className="rounded-full bg-indigo-100 px-5 py-2 text-sm font-semibold text-indigo-700">
            About Me
          </span>

          <h2 className="mt-6 text-5xl font-black text-slate-900">
            Building Intelligent Software Solutions
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            I'm a passionate Full Stack Developer and Computer Vision enthusiast
            who enjoys building real-world applications using AI, React,
            Java, Spring Boot, Python, FastAPI, and modern web technologies.
          </p>

        </div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Left */}

          <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-lg">

            <h3 className="text-3xl font-bold text-slate-900">
              Who I Am
            </h3>

            <p className="mt-6 leading-8 text-slate-600">
              I am currently pursuing a B.Tech in Information Technology
              at Vishnu Institute of Technology. I enjoy solving practical
              problems through software engineering and continuously explore
              AI, Computer Vision, Full Stack Development, and Mobile
              Application Development.
            </p>

            <p className="mt-6 leading-8 text-slate-600">
              My projects focus on real-world applications such as AI-powered
              textile quality inspection, sports talent assessment, and OCR
              document processing. I enjoy turning complex ideas into
              user-friendly software.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">

              <div className="rounded-2xl bg-slate-50 p-5">

                <FaLaptopCode className="text-3xl text-indigo-600" />

                <h4 className="mt-4 font-bold">
                  Full Stack Development
                </h4>

                <p className="mt-2 text-sm text-slate-600">
                  React, Java, Spring Boot, REST APIs
                </p>

              </div>

              <div className="rounded-2xl bg-slate-50 p-5">

                <FaBrain className="text-3xl text-fuchsia-600" />

                <h4 className="mt-4 font-bold">
                  AI & Computer Vision
                </h4>

                <p className="mt-2 text-sm text-slate-600">
                  OpenCV, OCR, SSIM, SIFT, FastAPI
                </p>

              </div>

              <div className="rounded-2xl bg-slate-50 p-5">

                <FaDatabase className="text-3xl text-cyan-600" />

                <h4 className="mt-4 font-bold">
                  Databases
                </h4>

                <p className="mt-2 text-sm text-slate-600">
                  MySQL, PostgreSQL, Firebase, Supabase
                </p>

              </div>

              <div className="rounded-2xl bg-slate-50 p-5">

                <FaCode className="text-3xl text-emerald-600" />

                <h4 className="mt-4 font-bold">
                  Programming
                </h4>

                <p className="mt-2 text-sm text-slate-600">
                  Java, Python, JavaScript
                </p>

              </div>

            </div>

          </div>

          {/* Right */}

          <div className="space-y-8">

            <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-950 p-8 text-white shadow-xl">

              <h3 className="text-2xl font-bold">
                Education
              </h3>

              <div className="mt-8">

                <h4 className="font-semibold">
                  B.Tech – Information Technology
                </h4>

                <p className="mt-2 text-slate-300">
                  Vishnu Institute of Technology,
                  Bhimavaram
                </p>

                <p className="text-sm text-indigo-300">
                  2024 – 2027
                </p>

              </div>

              <div className="mt-8">

                <h4 className="font-semibold">
                  Diploma – Computer Engineering
                </h4>

                <p className="mt-2 text-slate-300">
                  A.A.N.M. & V.V.R.S.R Polytechnic
                </p>

                <p className="text-sm text-indigo-300">
                  2021 – 2024
                </p>

                <p className="mt-2 font-semibold text-emerald-300">
                  Percentage: 92.68%
                </p>

              </div>

            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">

              <h3 className="text-2xl font-bold text-slate-900">
                Career Objective
              </h3>

              <p className="mt-5 leading-8 text-slate-600">
                Seeking a Software Development Internship where I can
                contribute to impactful products while strengthening my
                skills in Full Stack Development, Artificial Intelligence,
                and Computer Vision.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;