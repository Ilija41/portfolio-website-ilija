import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowLeft, ExternalLink, Code2, CheckCircle2 } from 'lucide-react';
import { projects } from '../data/projects';

const projectImages: Record<string, string> = {
  vlatacom: 'https://images.unsplash.com/photo-1763872011479-aa293bf083a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlLWNvbW1lcmNlJTIwd2Vic2l0ZXxlbnwxfHx8fDE3Njg0Nzg1MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  loralabs: 'https://images.unsplash.com/photo-1762340273521-4e7024554131?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc2VydmljZXMlMjBwbGF0Zm9ybXxlbnwxfHx8fDE3Njg1Njg0OTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  deloradigital: 'https://images.unsplash.com/photo-1621857093087-7daa85ab14a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYWdlbmN5JTIwd2Vic2l0ZXxlbnwxfHx8fDE3Njg1Njg0OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  devhub: 'https://images.unsplash.com/photo-1744339699989-550c61f3ecb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjBjb21tdW5pdHl8ZW58MXx8fHwxNzY4NTY4NDk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  upecajpovoljno: 'https://images.unsplash.com/photo-1589680120503-55f49727fd49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoaW5nJTIwZXF1aXBtZW50JTIwc3RvcmV8ZW58MXx8fHwxNzY4NTY4NDk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
};

const codeScreenshot = 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RlJTIwc2NyZWVuJTIwcHJvZ3JhbW1pbmd8ZW58MXx8fHwxNzY4NTY4NTE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral';
const webMockup = 'https://images.unsplash.com/photo-1487338875411-8880f74114a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMG1vY2t1cHxlbnwxfHx8fDE3Njg1MjY5NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { language } = useLanguage();
  
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="pt-32 pb-20 px-6 text-center">
        <h1 className="text-3xl mb-4">Project not found</h1>
        <Link to="/projects" className="text-blue-400 hover:text-blue-300">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <Link
          to="/projects"
          className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span>{language === 'en' ? 'Back to Projects' : 'Nazad na Projekte'}</span>
        </Link>

        {/* Project Header */}
        <div className="mb-12">
          <div className="flex items-start justify-between mb-4">
            <h1 className="text-4xl md:text-5xl bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              {project.name}
            </h1>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500/20 text-blue-300 rounded-lg border border-blue-500/30 hover:bg-blue-500/30 transition-colors"
            >
              <span>{language === 'en' ? 'Visit Site' : 'Poseti sajt'}</span>
              <ExternalLink size={18} />
            </a>
          </div>
          
          <p className="text-xl text-gray-300 mb-6">
            {project.fullDescription[language]}
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-2 text-gray-400">
              <Code2 size={18} className="text-cyan-400" />
              <span>{project.role[language]}</span>
            </div>
          </div>
        </div>

        {/* Main Project Image */}
        <div className="mb-12 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          <img
            src={projectImages[project.id]}
            alt={project.name}
            className="w-full h-auto"
          />
        </div>

        {/* Technologies Used */}
        <div className="mb-12 bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
          <h2 className="text-2xl mb-6 flex items-center space-x-3">
            <Code2 className="text-blue-400" />
            <span>{language === 'en' ? 'Technologies Used' : 'Korišćene tehnologije'}</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-blue-500/20 text-blue-300 rounded-lg border border-blue-500/30"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Highlights */}
        <div className="mb-12 bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
          <h2 className="text-2xl mb-6 flex items-center space-x-3">
            <CheckCircle2 className="text-green-400" />
            <span>{language === 'en' ? 'Key Highlights' : 'Ključne stvari'}</span>
          </h2>
          <ul className="space-y-3">
            {project.highlights[language].map((highlight, index) => (
              <li key={index} className="flex items-start space-x-3">
                <CheckCircle2 size={20} className="text-green-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Screenshots Gallery */}
        <div className="mb-12">
          <h2 className="text-2xl mb-6">
            {language === 'en' ? 'Project Screenshots' : 'Slike projekta'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl overflow-hidden border border-white/10 shadow-lg hover:shadow-2xl transition-shadow">
              <img
                src={webMockup}
                alt="Project screenshot 1"
                className="w-full h-auto"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-white/10 shadow-lg hover:shadow-2xl transition-shadow">
              <img
                src={codeScreenshot}
                alt="Code screenshot"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-2xl p-8 border border-blue-500/20">
          <h3 className="text-2xl mb-4">{language === 'en' ? 'Interested in working together?' : 'Zainteresovani za saradnju?'}</h3>
          <p className="text-gray-400 mb-6">
            {language === 'en' 
              ? 'Feel free to reach out to discuss your project ideas!' 
              : 'Slobodno me kontaktirajte da razgovaramo o vašim idejama za projekat!'}
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all hover:scale-105"
          >
            {language === 'en' ? 'Get In Touch' : 'Kontaktirajte me'}
          </Link>
        </div>
      </div>
    </div>
  );
}
