import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { FaFileArrowDown } from "react-icons/fa6";

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 px-6 py-24 text-white md:px-20"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-3xl"></div>

      <div className="relative mx-auto max-w-6xl">

        <div className="text-center">

          <span className="rounded-full bg-indigo-500/20 px-5 py-2 text-sm font-semibold text-indigo-300">
            Let's Connect
          </span>

          <h2 className="mt-6 text-5xl font-black">
            Interested in Working Together?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            I'm currently looking for Software Development Internship and
            Full Stack Developer opportunities where I can contribute,
            learn, and build impactful products.
          </p>

        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">

          {/* Contact Details */}

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">

            <h3 className="text-2xl font-bold">
              Contact Information
            </h3>

            <div className="mt-8 space-y-6">

              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-indigo-500/20 p-4">
                  <FaEnvelope className="text-2xl text-indigo-300" />
                </div>

                <div>
                  <p className="text-sm text-slate-400">
                    Email
                  </p>

                  <p className="font-medium">
                    parepallinagavinay1234@gmail.com
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-indigo-500/20 p-4">
                  <FaMapMarkerAlt className="text-2xl text-indigo-300" />
                </div>

                <div>
                  <p className="text-sm text-slate-400">
                    Location
                  </p>

                  <p className="font-medium">
                    Nandigama, India
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Buttons */}

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">

            <h3 className="text-2xl font-bold">
              Connect With Me
            </h3>

            <div className="mt-8 flex flex-col gap-4">

              <a
                href="mailto:parepallinagavinay1234@gmail.com"
                className="flex items-center justify-center gap-3 rounded-xl bg-indigo-600 px-6 py-4 font-semibold transition hover:bg-indigo-500"
              >
                <FaEnvelope />
                Send Email
              </a>

              <a
                href="https://github.com/ParepalliNagavinay"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/10 px-6 py-4 font-semibold transition hover:bg-white/20"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/parepalli-nagavinay-3a2063248"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/10 px-6 py-4 font-semibold transition hover:bg-white/20"
              >
                <FaLinkedin />
                LinkedIn
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-4 font-semibold transition hover:scale-[1.02]"
              >
                <FaFileArrowDown />
                Download Resume
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;