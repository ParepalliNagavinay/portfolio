import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="relative grid items-center gap-12 overflow-hidden px-6 py-16 md:grid-cols-2 md:px-16 md:py-24 lg:px-20"
    >
      <div className="absolute right-0 top-0 h-64 w-64 -translate-y-1/2 translate-x-1/3 rounded-full bg-fuchsia-200/70 blur-3xl"></div>
      <div className="absolute bottom-8 left-8 h-40 w-40 rounded-full bg-cyan-100/80 blur-3xl"></div>

      <div className="relative z-10">
        <div className="mb-8 h-1.5 w-24 rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-500"></div>

        <motion.h1
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl font-black leading-[1.05] tracking-tight text-slate-950 md:text-7xl"
        >
          Hi, I'm <span className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 bg-clip-text text-transparent">Naga Vinay</span>,
          <br />
          Full Stack Developer
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 max-w-xl text-lg leading-8 text-slate-600"
        >
          Passionate B.Tech IT student skilled in Java, React.js,
          Spring Boot, REST APIs, databases, and modern full stack
          web application development.
        </motion.p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#contact"
            className="rounded-full bg-indigo-600 px-8 py-4 font-bold text-white shadow-xl shadow-indigo-600/25 transition hover:-translate-y-1 hover:bg-indigo-700"
          >
            Hire me
          </a>

          <a
            href="#projects"
            className="rounded-full border border-slate-200 bg-white px-8 py-4 font-bold text-indigo-700 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:bg-indigo-50"
          >
            View Projects
          </a>
        </div>
      </div>

      <div className="relative z-10 flex justify-center">
        <div className="relative rounded-full bg-gradient-to-br from-indigo-600 via-fuchsia-500 to-cyan-400 p-3 shadow-[0_30px_80px_rgba(79,70,229,0.35)]">
          <div className="absolute inset-8 rounded-full border border-white/40"></div>
          <div className="flex h-[310px] w-[310px] items-center justify-center rounded-full bg-white p-4 shadow-inner md:h-[420px] md:w-[420px]">
            <img
              src="/profile.png"
              alt="Naga Vinay"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
