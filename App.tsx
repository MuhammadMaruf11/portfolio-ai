import React, { useState, useEffect } from "react";
import {
  Briefcase,
  Rocket,
  Code2,
  Zap,
  ChevronRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Award,
  User,
  Menu,
  X,
} from "lucide-react";
import {
  STATS,
  PROJECTS,
  TECH_ARSENAL,
  WORK_EXPERIENCE,
  BIO,
  EDUCATION,
  SOFT_SKILLS,
} from "./constants";

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Offset for fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setIsMobileMenuOpen(false);
  };

  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/file/Muhammad_Maruf_resume.pdf"; 
    link.download = "Muhammad_Maruf_resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen selection:bg-blue-500 selection:text-white overflow-x-hidden">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || isMobileMenuOpen ? "glass py-3 md:py-4 shadow-lg" : "bg-transparent py-5 md:py-6"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tighter flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-mono">
              M
            </div>
            <span className="font-bold">Maruf</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-400">
            <button
              onClick={() => scrollTo("hero")}
              className="hover:text-blue-400 transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollTo("about")}
              className="hover:text-blue-400 transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollTo("projects")}
              className="hover:text-blue-400 transition-colors"
            >
              Projects
            </button>
            <button
              onClick={() => scrollTo("tech")}
              className="hover:text-blue-400 transition-colors"
            >
              Stack
            </button>
            <button
              onClick={() => scrollTo("experience")}
              className="hover:text-blue-400 transition-colors"
            >
              Experience
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-600/20"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-gray-400 hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div
          className={`md:hidden absolute top-full left-0 w-full glass border-t border-white/5 transition-all duration-300 ${isMobileMenuOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-4 invisible"}`}
        >
          <div className="flex flex-col p-6 space-y-4">
            <button
              onClick={() => scrollTo("home")}
              className="text-lg text-left text-gray-300 hover:text-white py-2"
            >
              Home
            </button>
            <button
              onClick={() => scrollTo("about")}
              className="text-lg text-left text-gray-300 hover:text-white py-2"
            >
              About
            </button>
            <button
              onClick={() => scrollTo("projects")}
              className="text-lg text-left text-gray-300 hover:text-white py-2"
            >
              Projects
            </button>
            <button
              onClick={() => scrollTo("tech")}
              className="text-lg text-left text-gray-300 hover:text-white py-2"
            >
              Stack
            </button>
            <button
              onClick={() => scrollTo("experience")}
              className="text-lg text-left text-gray-300 hover:text-white py-2"
            >
              Experience
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20"
            >
              Hire Me
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* Section 1: Hero */}
        <section
          id="hero"
          className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden px-4 sm:px-6 pt-20"
        >
          <div className="absolute top-1/4 -left-20 w-64 md:w-96 h-64 md:h-96 bg-blue-600/20 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-1/4 -right-20 w-64 md:w-96 h-64 md:h-96 bg-purple-600/20 blur-[120px] rounded-full"></div>

          <div className="max-w-4xl text-center space-y-6 md:space-y-8 relative z-10">
            <div className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full text-blue-400 text-xs md:text-sm font-mono animate-bounce">
              <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
              <span>Senior Frontend Developer</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.1] md:leading-tight">
              I build Frontend interfaces that{" "}
              <span className="text-gradient">actually work</span>
            </h1>

            <p className="text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed px-4">
              Hi, I’m{" "}
              <span className="text-white font-semibold">Muhammad Maruf</span>.
              A Senior Frontend Developer with 3+ years experience building
              scalable web apps.{" "}
              <span className="italic">No fluff, just clean code.</span>
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 pt-6">
              <button
                onClick={() => scrollTo("projects")}
                className="w-full sm:w-auto bg-white text-black font-bold px-8 py-4 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-all group shadow-xl"
              >
                View My Projects
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={handleDownloadCV}
                className="w-full sm:w-auto glass text-white font-medium px-8 py-4 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all"
              >
                <FileText className="mr-2 w-5 h-5" />
                Download CV
              </button>
            </div>
          </div>

          <button
            onClick={() => scrollTo("stats")}
            className="hidden sm:block absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 hover:text-white transition-colors animate-bounce"
          >
            <ChevronDown size={32} />
          </button>
        </section>

        {/* Section 2: Stats */}
        <section
          id="stats"
          className="py-16 md:py-24 px-4 sm:px-6 bg-[#050b1a]"
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {STATS.map((stat, idx) => (
                <div
                  key={idx}
                  className="glass p-5 md:p-8 rounded-2xl md:rounded-3xl hover:border-blue-500/50 transition-all group"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600/10 rounded-lg md:rounded-xl flex items-center justify-center text-blue-400 mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                    {stat.icon === "Briefcase" && <Briefcase size={20} />}
                    {stat.icon === "Rocket" && <Rocket size={20} />}
                    {stat.icon === "Code2" && <Code2 size={20} />}
                    {stat.icon === "Zap" && <Zap size={20} />}
                  </div>
                  <div className="text-2xl md:text-4xl font-bold mb-1">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 font-medium text-xs md:text-base">
                    {stat.label}
                  </div>
                  <div className="text-gray-500 text-[10px] md:text-xs mt-2 uppercase tracking-widest">
                    {stat.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: About Me */}
        <section
          id="about"
          className="py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-10 md:gap-16">
              <div className="w-full lg:w-2/5 flex justify-center order-2 lg:order-1">
                <div className="relative group w-full max-w-sm">
                  <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-[2rem] blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                  <div className="relative glass p-2 rounded-[2rem] overflow-hidden">
                    <img
                      src="/img/about.jpg"
                      alt="Muhammad Maruf"
                      className="w-full h-auto aspect-[4/5] object-cover rounded-[1.8rem]"
                    />
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-3/5 space-y-6 md:space-y-8 order-1 lg:order-2">
                <div className="space-y-4">
                  <div className="inline-flex items-center space-x-2 text-blue-400 font-mono text-xs md:text-sm tracking-widest uppercase">
                    <User size={16} />
                    <span>Background</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold">About Me</h2>
                  <p className="text-gray-400 text-base md:text-lg leading-relaxed font-light italic border-l-2 border-blue-500 pl-4 md:pl-6">
                    "{BIO}"
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  <div className="space-y-6">
                    <h3 className="text-lg md:text-xl font-bold flex items-center space-x-2">
                      <GraduationCap className="text-blue-400" size={20} />
                      <span>Education & Certs</span>
                    </h3>
                    <div className="space-y-3">
                      {EDUCATION.map((edu, idx) => (
                        <div
                          key={idx}
                          className="glass p-3 md:p-4 rounded-xl border border-white/5"
                        >
                          <div className="text-white font-medium text-xs md:text-sm">
                            {edu.title}
                          </div>
                          <div className="text-gray-500 text-[10px] md:text-xs mt-1">
                            {edu.institution} • {edu.date}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-lg md:text-xl font-bold flex items-center space-x-2">
                      <Award className="text-purple-400" size={20} />
                      <span>Soft Skills</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {SOFT_SKILLS.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2 md:px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] md:text-xs text-gray-400"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="glass p-4 rounded-xl border border-white/5 space-y-2">
                      <div className="text-xs md:text-sm font-semibold text-blue-400">
                        Focus
                      </div>
                      <p className="text-[10px] md:text-xs text-gray-500 leading-relaxed">
                        Refining production architectures for Next.js 15 and
                        deep-diving into high-performance API integrations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Case Studies */}
        <section
          id="projects"
          className="py-16 md:py-24 px-4 sm:px-6 bg-[#050b1a]"
        >
          <div className="max-w-7xl mx-auto">
            <div className="mb-12 md:mb-16 text-center lg:text-left">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Project Case Studies
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto lg:mx-0">
                Turning requirements into measurable business impact through
                technical excellence.
              </p>
            </div>

            <div className="space-y-16 md:space-y-24">
              {PROJECTS.map((project, idx) => (
                <div
                  key={project.id}
                  className={`flex flex-col ${idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 md:gap-12 items-center`}
                >
                  <div className="flex-1 w-full relative group">
                    <div className="absolute inset-0 bg-blue-600/20 blur-[40px] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <img
                      src={project.image}
                      alt={project.name}
                      className="rounded-2xl md:rounded-3xl border border-white/10 shadow-2xl relative z-10 w-full object-cover aspect-video"
                    />
                  </div>
                  <div className="flex-1 space-y-6 md:space-y-8">
                    <div>
                      <div className="text-blue-400 font-mono text-[10px] md:text-xs mb-2 uppercase tracking-widest">
                        {project.tagline}
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold">
                        {project.name}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:gap-6">
                      <div className="space-y-2">
                        <div className="text-red-400/80 text-sm font-semibold flex items-center">
                          <span className="w-1.5 h-1.5 bg-red-400 rounded-full mr-2"></span>
                          The Problem
                        </div>
                        <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light">
                          {project.problem}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="text-green-400/80 text-sm font-semibold flex items-center">
                          <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2"></span>
                          The Solution
                        </div>
                        <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] md:text-xs text-gray-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="glass p-4 rounded-2xl border-l-4 border-l-blue-500">
                      <div className="text-[10px] text-gray-500 uppercase tracking-tighter mb-1 font-mono">
                        Impact
                      </div>
                      <div className="text-white text-sm md:text-base font-medium flex items-center">
                        <CheckCircle2 className="w-4 h-4 mr-2 text-blue-400 flex-shrink-0" />
                        {project.achievement}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Technical Arsenal */}
        <section id="tech" className="py-16 md:py-24 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Technical Arsenal
              </h2>
              <p className="text-gray-400">
                Deep expertise in modern frontend engineering & scalability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
              {TECH_ARSENAL.map((cat, idx) => (
                <div
                  key={idx}
                  className="glass p-6 md:p-8 rounded-2xl md:rounded-3xl hover:bg-white/[0.03] transition-colors border border-white/5"
                >
                  <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6 text-blue-400">
                    {cat.title}
                  </h3>
                  <div className="space-y-4 md:space-y-6">
                    {cat.items.map((tool, tIdx) => (
                      <div key={tIdx} className="group">
                        <div className="text-white font-semibold text-sm md:text-base mb-1 group-hover:text-blue-300 transition-colors">
                          {tool.name}
                        </div>
                        <div className="text-[10px] md:text-sm text-gray-500 font-light leading-relaxed">
                          {tool.reason}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Experience */}
        <section
          id="experience"
          className="py-16 md:py-24 px-4 sm:px-6 bg-[#050b1a]"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-10 md:mb-16 text-center">
              Work History
            </h2>

            <div className="space-y-10 md:space-y-12 px-2">
              {WORK_EXPERIENCE.map((exp, idx) => (
                <div
                  key={idx}
                  className="relative pl-6 md:pl-8 border-l-2 border-blue-600/30"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.6)]"></div>

                  <div className="space-y-3 md:space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <h3 className="text-xl md:text-2xl font-bold">
                        {exp.role}
                      </h3>
                      <span className="text-[10px] md:text-sm font-mono text-blue-400 bg-blue-400/10 px-3 py-1 rounded-full w-fit">
                        {exp.period}
                      </span>
                    </div>
                    <div className="text-gray-400 font-medium text-sm md:text-base">
                      {exp.company}
                    </div>

                    <ul className="space-y-3">
                      {exp.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start text-gray-300 text-xs md:text-base font-light"
                        >
                          <ChevronRight className="w-4 h-4 md:w-5 md:h-5 mr-2 text-blue-500 shrink-0 mt-0.5" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: Footer / Contact */}
        <footer
          id="contact"
          className="py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 md:w-[600px] h-64 md:h-[600px] bg-blue-600/10 blur-[150px] rounded-full"></div>

          <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8 md:space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-extrabold px-2 leading-tight">
                Ready to build something{" "}
                <span className="text-gradient">solid</span>?
              </h2>
              <p className="text-base md:text-xl text-gray-400 px-6">
                "তিতা কথা শুনতে পছন্দ করলে আর ভালো কোড চাইলে নক দিন।"
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 px-4">
              <a
                href="mailto:muhammad11maruf@gmail.com"
                className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-white text-black px-6 md:px-8 py-3 md:py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all shadow-xl"
              >
                <Mail size={18} />
                <span className="text-sm md:text-base">Get in touch</span>
              </a>
              <div className="flex space-x-3 md:space-x-4">
                <a
                  href="https://github.com/MuhammadMaruf11"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 md:w-14 md:h-14 glass flex items-center justify-center rounded-2xl hover:text-blue-400 hover:border-blue-500/30 transition-all"
                >
                  <Github size={22} />
                </a>
                <a
                  href="https://www.linkedin.com/in/muhammadmaruf11/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 md:w-14 md:h-14 glass flex items-center justify-center rounded-2xl hover:text-blue-400 hover:border-blue-500/30 transition-all"
                >
                  <Linkedin size={22} />
                </a>
              </div>
            </div>

            <div className="pt-16 md:pt-24 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] md:text-sm text-gray-500">
              <div className="text-center md:text-left">
                © {new Date().getFullYear()} Muhammad Maruf. No Fluff, Just
                Clean Code.
              </div>
              <div className="flex space-x-6">
                <span className="text-gray-600">Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* Floating CTA for Mobile - only visible when scrolled down a bit and menu closed */}
      <div
        className={`fixed bottom-6 right-6 z-40 sm:hidden transition-all duration-300 ${scrolled && !isMobileMenuOpen ? "opacity-100 scale-100" : "opacity-0 scale-50 pointer-events-none"}`}
      >
        <button
          onClick={() => scrollTo("contact")}
          className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-blue-600/40 active:scale-90 transition-transform"
        >
          <Mail size={24} />
        </button>
      </div>
    </div>
  );
};

export default App;
