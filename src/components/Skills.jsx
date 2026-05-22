function Skills() {
  const skills = [
    {
      title: "Programming",
      items: ["Java", "JavaScript"],
    },
    {
      title: "Frontend",
      items: ["HTML", "CSS", "React.js", "Tailwind CSS"],
    },
    {
      title: "Backend",
      items: ["Spring Boot", "Hibernate", "RESTful APIs", "Microservices"],
    },
    {
      title: "Databases & Tools",
      items: ["MySQL", "PostgreSQL", "Git", "GitHub", "Firebase", "Supabase"],
    },
  ];

  return (
    <section id="skills" className="px-6 py-20 md:px-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">Skills</h2>

        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((group) => (
            <div key={group.title} className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-950/10">
              <h3 className="mb-5 text-xl font-black text-slate-950">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
