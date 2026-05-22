function About() {
  return (
    <section id="about" className="px-6 py-20 md:px-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">About Me</h2>

        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 text-lg leading-8 text-slate-600 shadow-sm">
            <p>
              I am a motivated B.Tech Information Technology student from
              Vishnu Institute of Technology, building a career in software
              engineering with a strong foundation in Core Java, frontend, and
              backend development.
            </p>

            <p className="mt-5">
              I build responsive user interfaces and scalable backend services
              using React.js, JavaScript, Spring Boot, Hibernate, REST APIs,
              MySQL, and PostgreSQL.
            </p>
          </div>

          <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-slate-950 to-indigo-950 p-7 text-white shadow-xl shadow-indigo-950/15">
            <h3 className="text-xl font-bold">Education</h3>
            <p className="mt-5 font-semibold">B.Tech Information Technology</p>
            <p className="text-slate-200">Vishnu Institute of Technology, Bhimavaram</p>
            <p className="text-sm text-indigo-200">2024 - 2027</p>

            <p className="mt-6 font-semibold">Diploma in CME</p>
            <p className="text-slate-200">A.A.N Murthy & V.V.R Seshadri Rao Polytechnic</p>
            <p className="text-sm text-indigo-200">2021 - 2024 | 92.68%</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
