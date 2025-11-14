import { Github, Mail, ChevronDown } from 'lucide-react';
import img1 from "../assets/images/1.jpg";

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="mb-8">
          <div className="mb-8 flex justify-center">
            <img
              src={img1}
              alt="Bilguun Profile"
              className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-slate-900 shadow-lg animate-fade-in"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-4 animate-fade-in">
            Bilguun
          </h1>
          <p className="text-2xl md:text-3xl text-slate-600 font-light mb-8">
            FullStack Developer
          </p>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Building elegant, scalable web applications with modern technologies.
            Passionate about clean code and exceptional user experiences.
          </p>
        </div>

        <div className="flex items-center justify-center gap-6 mb-12">
          <a
            href="mailto:bebe.itgelt@gmail.com"
            className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Email"
          >
            <Mail size={20} />
            <span>Get in touch</span>
          </a>
          <a
            href="https://github.com/BATSUKH-BILGUUN"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border-2 border-slate-300 rounded-lg hover:border-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          
        </div>
      </div>

      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-slate-600 hover:text-slate-900 transition-colors"
        aria-label="Scroll to about section"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
