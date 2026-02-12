import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Code2, Gamepad2, Terminal } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function LandingPage() {
  const { t } = useLanguage();
  
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl text-center">
          <div className="mb-8 animate-fade-in">
            <h2 className="text-2xl md:text-3xl mb-4 text-gray-300">
              {t('landing.greeting')}
            </h2>
            <h1 className="text-4xl sm:text-5xl md:text-7xl mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent leading-tight pb-2">
              Ilija Ugrinović
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4">
              {t('landing.title')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              to="/projects"
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all hover:scale-105 flex items-center space-x-2 group"
            >
              <span>{t('landing.cta')}</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 hover:bg-white/10 transition-all hover:scale-105"
            >
              {t('landing.contact')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}