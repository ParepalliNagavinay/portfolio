function Projects() {
  const projects = [
    {
      title: "AI Sports Talent Assessment Platform",
      stack: "React Native, Expo, Firebase, Supabase, REST APIs, JavaScript",
      description:
        "Smart India Hackathon 2025 mobile platform for the Sports Authority of India to assess athletes using AI video analysis, fitness tests, dashboards, leaderboards, badges, and instant feedback.",
    },
    {
      title: "Student Management System",
      stack: "Java, Spring Boot, MySQL, HTML, CSS",
      description:
        "Team project for managing student records with CRUD operations, course registration, attendance tracking, Spring Boot APIs, and MySQL storage.",
    },
    {
      title: "Online Quiz App",
      stack: "HTML, CSS, JavaScript, React.js",
      description:
        "Responsive quiz application with timed questions, dynamic rendering, result viewing, score storage, and local state management.",
    },
    {
      title: "BSNL Industrial Training",
      stack: "Telecom, networking, switching systems, broadband",
      description:
        "Six-month industrial training at BSNL covering telecom infrastructure, mobile communication, fiber optic communication, networking principles, and service operations.",
    },
  ];

  return (
    <section id="projects" className="bg-slate-50 px-6 py-20 md:px-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">Projects</h2>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-950/10"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-600 via-fuchsia-500 to-cyan-400 opacity-0 transition group-hover:opacity-100"></div>
              <h3 className="mb-3 text-2xl font-black tracking-tight text-slate-950">
                {project.title}
              </h3>

              <p className="mb-4 text-sm font-bold text-indigo-600">
                {project.stack}
              </p>

              <p className="leading-7 text-slate-600">{project.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
