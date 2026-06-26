import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-12 text-white">

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">

        {/* Left */}

        <div>

          <h3 className="text-2xl font-black">
            Naga Vinay Parepalli
          </h3>

          <p className="mt-2 text-slate-400">
            Full Stack Developer • AI Enthusiast • Computer Vision
          </p>

        </div>

        {/* Center */}

        <div className="flex gap-5">

          <a
            href="https://github.com/ParepalliNagavinay"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-white/10 p-3 transition hover:bg-indigo-600"
          >
            <FaGithub size={22} />
          </a>

          <a
            href="https://linkedin.com/in/parepalli-nagavinay-3a2063248"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-white/10 p-3 transition hover:bg-blue-600"
          >
            <FaLinkedin size={22} />
          </a>

          <a
            href="mailto:parepallinagavinay1234@gmail.com"
            className="rounded-xl bg-white/10 p-3 transition hover:bg-emerald-600"
          >
            <FaEnvelope size={22} />
          </a>

        </div>

      </div>

      <div className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">

        © {year} Naga Vinay Parepalli. All Rights Reserved.

        <div className="mt-3 flex items-center justify-center gap-2">

          Built with

          <FaHeart className="text-red-500" />

          using React & Tailwind CSS

        </div>

      </div>

    </footer>
  );
}

export default Footer;