import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { FaFileArrowDown, FaPhone } from "react-icons/fa6";

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-slate-950 px-6 py-20 text-white md:px-20">
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/30 blur-3xl"></div>
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="mb-5 text-4xl font-black tracking-tight md:text-5xl">Contact Me</h2>
        <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300">
          Open to full stack, Java, React, and backend development
          opportunities.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="mailto:parepallinagavinay1234@gmail.com"
            className="inline-flex items-center gap-3 rounded-full bg-indigo-600 px-6 py-3 font-bold shadow-lg shadow-indigo-600/25 transition hover:-translate-y-1 hover:bg-indigo-500"
          >
            <FaEnvelope /> Email
          </a>

          

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-slate-200"
          >
            <FaFileArrowDown /> Resume
          </a>
        </div>

        <div className="mt-10 flex justify-center gap-8 text-4xl">
          <a
            href="https://github.com/ParepalliNagavinay"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-full bg-white/10 p-3 transition hover:-translate-y-1 hover:bg-white/15"
          >
            <FaGithub className="transition hover:text-slate-300" />
          </a>

          <a
            href="https://linkedin.com/in/parepalli-nagavinay-3a2063248"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-full bg-white/10 p-3 transition hover:-translate-y-1 hover:bg-white/15"
          >
            <FaLinkedin className="transition hover:text-slate-300" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
