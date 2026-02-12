import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { t, language } = useLanguage();
  
  return (
    <footer className="relative z-10 bg-[#0a0e14] border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Left Column - Tagline */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="rounded-lg flex items-center justify-center">
                <img src="assets/tamaravolilogo-removebg-preview.png" alt="Logo" width={80} height={80}/>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              {language === 'en' 
                ? 'Junior Full-Stack Developer passionate about web and game development.' 
                : 'Junior Full-Stack Developer sa strašću za web i game development.'}
            </p>
          </div>

          {/* Center Column - Quick Links */}
          <div className="md:text-center">
            <h3 className="text-white mb-4">
              {language === 'en' ? 'Quick Links' : 'Brzi linkovi'}
            </h3>
            <nav className="space-y-2">
              <Link to="/" className="block text-gray-400 hover:text-blue-400 text-sm transition-colors">
                {t('nav.home')}
              </Link>
              <Link to="/about" className="block text-gray-400 hover:text-blue-400 text-sm transition-colors">
                {t('nav.about')}
              </Link>
              <Link to="/projects" className="block text-gray-400 hover:text-blue-400 text-sm transition-colors">
                {t('nav.projects')}
              </Link>
              <Link to="/contact" className="block text-gray-400 hover:text-blue-400 text-sm transition-colors">
                {t('nav.contact')}
              </Link>
            </nav>
          </div>

          {/* Right Column - Social Links */}
          <div className="md:text-right">
            <h3 className="text-white mb-4">
              {language === 'en' ? 'Connect' : 'Povežite se'}
            </h3>
            <div className="flex md:justify-end space-x-4">
              <a
                href="https://github.com/Ilija41"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all hover:scale-110 hover:shadow-lg hover:shadow-blue-500/20"
              >
                <Github size={20} className="text-gray-400 hover:text-blue-400" />
              </a>
              <a
                href="https://www.linkedin.com/in/ilija-ugrinovic-54b7a025b/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all hover:scale-110 hover:shadow-lg hover:shadow-blue-500/20"
              >
                <Linkedin size={20} className="text-gray-400 hover:text-blue-400" />
              </a>
              <a
                href="mailto:iugrinovic4@gmail.com"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all hover:scale-110 hover:shadow-lg hover:shadow-blue-500/20"
              >
                <Mail size={20} className="text-gray-400 hover:text-blue-400" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}