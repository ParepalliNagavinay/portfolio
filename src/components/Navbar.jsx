function Navbar() {
  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-white/20 bg-white/80 backdrop-blur-xl">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}

        <a
          href="#home"
          className="text-3xl font-black tracking-tight"
        >
          <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
            Naga
          </span>

          <span className="text-slate-900">
            Vinay
          </span>
        </a>

        {/* Navigation */}

        <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white/70 p-2 shadow-lg md:flex">

          {navItems.map((item) => (

            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-5 py-2 text-sm font-semibold text-slate-700 transition-all duration-300 hover:bg-indigo-600 hover:text-white"
            >
              {item.label}
            </a>

          ))}

        </div>

        {/* Buttons */}

        <div className="hidden items-center gap-4 md:flex">

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:border-indigo-600 hover:text-indigo-600"
          >
            Resume
          </a>

          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105"
          >
            Hire Me
          </a>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;