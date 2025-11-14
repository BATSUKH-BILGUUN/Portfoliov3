import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import Lightbox from './Lightbox';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  demo?: string;
  details: string;
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Construction company homepage',
      description: 'Simple yet effective Construction company homepage',
      image: 'https://abs-construction-three.vercel.app/assets/1.jpg',
      tags: ['React, Vite'],
      github: 'https://github.com/BATSUKH-BILGUUN/ABS-construction',
      demo: 'https://abs-construction-three.vercel.app/',
      details: 'Company homepage simple and effective',
    },
    {
      id: 2,
      title: 'Movie quiz app',
      description: 'Futuristic/cyberpunk movie quiz app',
      image: 'https://m.media-amazon.com/images/I/81UxVLRfwdL._h1_.png',
      tags: [ 'Javascript'],
      github: 'https://github.com/BATSUKH-BILGUUN/movie-quiz',
      demo: 'https://movie-quiz-self.vercel.app/.com',
      details: 'Futuristic movie quiz webapp with contact,screenshot and share buttons.',
    },
    {
      id: 3,
      title: 'Registration Form',
      description: 'Clean and easy Registration Form',
      image: 'https://sungjin122517.github.io/assets/images/posts_img/web/build-registration-form-1.png',
      tags: ['HTML', 'CSS'],
      github: 'https://github.com/BATSUKH-BILGUUN/registration-form',
      demo: 'https://registratform.netlify.app/',
      details: 'Simple and clean registration form',
    },
    {
      id: 4,
      title: 'Very first Portfolio me',
      description: '',
      image: 'https://images.pexels.com/photos/261662/pexels-photo-261662.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Javascript'],
      github: 'https://github.com/BATSUKH-BILGUUN/Portfolio.darkmode.adminpanel',
      demo: 'https://portfoliooweek3.netlify.app/',
      details: 'Not so good but it works fine :).',
    },
  ];

  return (
    <>
      <section id="projects" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-12 text-center">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-white border-2 border-slate-200 rounded-xl overflow-hidden hover:border-slate-900 transition-all duration-300 hover:shadow-xl cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2 group-hover:text-slate-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-slate-100 text-slate-700 rounded-md text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors text-sm"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <Github size={16} />
                        Code
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors text-sm"
                        aria-label={`View ${project.title} demo`}
                      >
                        <ExternalLink size={16} />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedProject && (
        <Lightbox
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
