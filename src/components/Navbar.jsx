function Navbar() {
  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/70 bg-white/85 px-6 py-5 shadow-sm backdrop-blur-xl md:px-10 lg:px-12">
      <a href="#home" className="text-2xl font-black tracking-tight text-indigo-700 md:text-3xl">
        I'm NagaVinay
      </a>

      <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50/80 p-1.5 md:flex">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-indigo-700 hover:shadow-sm"
          >
            {item.label}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-slate-950/20 transition hover:-translate-y-0.5 hover:bg-indigo-700 md:px-7 md:py-3"
      >
        Contact
      </a>
    </nav>
  );
}

export default Navbar;
