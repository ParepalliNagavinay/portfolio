import FeaturedProject from "./components/FeaturedProject";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#f0abfc_0,#7c3aed_28%,#1e1b4b_62%,#020617_100%)] px-3 py-6 text-slate-950 md:px-6 md:py-10">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30"></div>
      <div className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-[2rem] border border-white/25 bg-white shadow-[0_30px_100px_rgba(15,23,42,0.35)] md:rounded-[2.5rem]">
        <Navbar />
<Hero />
<About />
<FeaturedProject />
<Projects />
<Skills />
<Contact />
<Footer />
        <Chatbot />
      </div>
    </div>
  );
}

export default App;
