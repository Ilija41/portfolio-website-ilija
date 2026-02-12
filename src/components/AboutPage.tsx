import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Briefcase, GraduationCap, Code2, Languages, Car, Heart } from 'lucide-react';

export default function AboutPage() {
  const { t, language } = useLanguage();

  const skills = [
    { category: 'Frontend', items: ['React.js', 'Next.js', 'HTML/CSS/JS'] },
    { category: 'Backend', items: ['Node.js', 'PHP'] },
    { category: 'Other', items: ['Python (Pygame)', 'Java'] }
  ];

  const hobbies = [
    { icon: '🏍️', name: language === 'en' ? 'Motorcycle Riding' : 'Vožnja motora' },
    { icon: '🎣', name: language === 'en' ? 'Fishing' : 'Pecanje' },
    { icon: '🎮', name: language === 'en' ? 'Video Gaming' : 'Video igrice' },
    { icon: '🎯', name: 'Game Development' }
  ];

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            {t('about.title')}
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {t('about.intro')}
          </p>
        </div>

        {/* Profile Image & Intro */}
        <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-4 border-blue-500/30 shadow-2xl shadow-blue-500/20">
            <img 
              src="https://images.unsplash.com/photo-1737575655055-e3967cbefd03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njg1NDQ0MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="flex items-center space-x-3 mb-6">
                <Languages className="text-blue-400" size={24} />
                <h2 className="text-2xl">{t('about.languages.title')}</h2>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                  <span>{t('about.languages.serbian')}</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                  <span>{t('about.languages.english')}</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                  <span>{t('about.languages.german')}</span>
                </li>
              </ul>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center space-x-3 mb-3">
                  <Car className="text-cyan-400" size={24} />
                  <h3 className="text-xl">{t('about.licenses.title')}</h3>
                </div>
                <p className="text-gray-300">{t('about.licenses.categories')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Professional Experience */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <div className="flex items-center space-x-3 mb-6">
              <Briefcase className="text-blue-400" size={24} />
              <h2 className="text-2xl">{t('about.experience.title')}</h2>
            </div>
            
            <div className="space-y-6">
              <div className="border-l-2 border-blue-500 pl-6">
                <h3 className="text-xl mb-2">{t('about.experience.mainloop')}</h3>
                <ul className="text-gray-300 space-y-1">
                  <li>• {t('about.experience.mainloop.desc1')}</li>
                  <li>• {t('about.experience.mainloop.desc2')}</li>
                </ul>
              </div>

              <div className="border-l-2 border-cyan-500 pl-6">
                <h3 className="text-xl mb-2">{t('about.experience.internship')}</h3>
                <ul className="text-gray-300 space-y-1">
                  <li>• {t('about.experience.internship.desc1')}</li>
                  <li>• {t('about.experience.internship.desc2')}</li>
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-gray-300">{t('about.experience.started')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <div className="flex items-center space-x-3 mb-6">
              <GraduationCap className="text-purple-400" size={24} />
              <h2 className="text-2xl">{t('about.education.title')}</h2>
            </div>
            
            <div className="space-y-6">
              <div className="border-l-2 border-purple-500 pl-6">
                <h3 className="text-xl mb-2">{t('about.education.mef')}</h3>
                <p className="text-gray-400">{t('about.education.mef.status')}</p>
              </div>
              
              <div className="border-l-2 border-blue-500 pl-6">
                <h3 className="text-xl mb-2">{t('about.education.pmc')}</h3>
                <p className="text-gray-400">{t('about.education.pmc.status')}</p>
              </div>
              
              <div className="pt-4 border-t border-white/10">
                <p className="text-gray-300">🎓 {t('about.education.masters')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Skills */}
        <div className="mb-16">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <div className="flex items-center space-x-3 mb-6">
              <Code2 className="text-cyan-400" size={24} />
              <h2 className="text-2xl">{t('about.skills.title')}</h2>
            </div>
            
            <div className="mb-4">
              <span className="inline-block px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-lg border border-yellow-500/30">
                {t('about.skills.level')}
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              {skills.map((skillGroup) => (
                <div key={skillGroup.category}>
                  <h3 className="text-lg mb-3 text-blue-300">{skillGroup.category}</h3>
                  <div className="space-y-2">
                    {skillGroup.items.map((skill) => (
                      <div key={skill} className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                        <span className="text-gray-300">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hobbies & Interests */}
        <div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <div className="flex items-center space-x-3 mb-6">
              <Heart className="text-pink-400" size={24} />
              <h2 className="text-2xl">{t('about.hobbies.title')}</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {hobbies.map((hobby) => (
                <div 
                  key={hobby.name}
                  className="bg-white/5 rounded-xl p-6 text-center border border-white/10 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/20 transition-all hover:-translate-y-1"
                >
                  <div className="text-4xl mb-3">{hobby.icon}</div>
                  <p className="text-sm text-gray-300">{hobby.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
