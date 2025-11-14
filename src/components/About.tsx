import { Code2, Rocket, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-12 text-center">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
             I’m a full-stack developer who likes to build things that look good, feel good, and work even better. Learning new tools and leveling up, but I already approach every project like it deserves my full attention and creativity. Whether it’s frontend magic or backend logic, piecing everything together into something people love using.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              I believe in writing clean, maintainable code and staying up-to-date with the latest
              industry trends. My goal is to craft solutions that are not only functional but also
              delightful to use.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="p-6 border-2 border-slate-200 rounded-xl hover:border-slate-900 transition-colors">
              <Code2 className="text-slate-900 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                Clean Code
              </h3>
              <p className="text-slate-600">
                Writing maintainable, scalable, and well-documented code that stands the test of time.
              </p>
            </div>

            <div className="p-6 border-2 border-slate-200 rounded-xl hover:border-slate-900 transition-colors">
              <Rocket className="text-slate-900 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                Performance First
              </h3>
              <p className="text-slate-600">
                Optimizing every aspect for speed, efficiency, and exceptional user experience.
              </p>
            </div>

            <div className="p-6 border-2 border-slate-200 rounded-xl hover:border-slate-900 transition-colors">
              <Users className="text-slate-900 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                Collaboration
              </h3>
              <p className="text-slate-600">
                Working effectively in teams to deliver projects that exceed expectations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
