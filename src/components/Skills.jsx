import {
  FaCode,
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaMobileAlt,
  FaBrain,
  FaTools,
} from "react-icons/fa";

function Skills() {
  const skills = [
    {
      title: "Programming Languages",
      icon: <FaCode className="text-3xl text-indigo-600" />,
      items: ["Java", "Python", "JavaScript"],
    },
    {
      title: "Frontend",
      icon: <FaLaptopCode className="text-3xl text-cyan-600" />,
      items: [
        "React.js",
        "HTML",
        "CSS",
        "Tailwind CSS",
        "Vite",
      ],
    },
    {
      title: "Backend",
      icon: <FaServer className="text-3xl text-emerald-600" />,
      items: [
        "Spring Boot",
        "Hibernate",
        "FastAPI",
        "REST APIs",
        "Microservices",
      ],
    },
    {
      title: "Mobile Development",
      icon: <FaMobileAlt className="text-3xl text-fuchsia-600" />,
      items: [
        "React Native",
        "Expo",
        "Firebase",
        "Supabase",
      ],
    },
    {
      title: "AI & Computer Vision",
      icon: <FaBrain className="text-3xl text-orange-500" />,
      items: [
        "OpenCV",
        "PaddleOCR",
        "OCR",
        "SSIM",
        "SIFT",
        "Homography",
        "Image Processing",
      ],
    },
    {
      title: "Databases & Tools",
      icon: <FaDatabase className="text-3xl text-blue-600" />,
      items: [
        "MySQL",
        "PostgreSQL",
        "Git",
        "GitHub",
        "VS Code",
      ],
    },
    {
      title: "Development Tools",
      icon: <FaTools className="text-3xl text-violet-600" />,
      items: [
        
        "Docker (Basics)",
        "Vercel",
        "Render",
        "npm",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="bg-slate-50 px-6 py-24 md:px-20"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">

          <span className="rounded-full bg-indigo-100 px-5 py-2 text-sm font-semibold text-indigo-700">
            Technical Skills
          </span>

          <h2 className="mt-6 text-5xl font-black text-slate-900">
            Technologies I Work With
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            A combination of programming languages, frameworks,
            AI technologies, cloud services, databases, and
            development tools used to build modern applications.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {skills.map((group) => (

            <div
              key={group.title}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-2xl"
            >

              <div className="mb-5">
                {group.icon}
              </div>

              <h3 className="mb-6 text-2xl font-bold text-slate-900">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">

                {group.items.map((skill) => (

                  <span
                    key={skill}
                    className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50"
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