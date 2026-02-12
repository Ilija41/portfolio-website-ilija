import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'sr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<string, Record<Language, string>> = {
  // Header
  'nav.home': { en: 'Home', sr: 'Početna' },
  'nav.about': { en: 'About', sr: 'O meni' },
  'nav.projects': { en: 'Projects', sr: 'Projekti' },
  'nav.contact': { en: 'Contact', sr: 'Kontakt' },
  
  // Landing Page
  'landing.greeting': { en: 'Hi, I\'m', sr: 'Zdravo, ja sam' },
  'landing.title': { en: 'Junior Full-Stack Developer', sr: 'Junior Full-Stack Developer' },
  'landing.description': {
    en: '',
    sr: ''
  },
  'landing.cta': { en: 'View My Work', sr: 'Pogledaj moj rad' },
  'landing.contact': { en: 'Get In Touch', sr: 'Kontaktiraj me' },
  
  // About Page
  'about.title': { en: 'About Me', sr: 'O meni' },
  'about.intro': { 
    en: 'I\'m a Junior Full-Stack Developer with a passion for web development and game development. I enjoy solving problems and building interactive applications.',
    sr: 'Ja sam Junior Full-Stack Developer sa strašću za web i game development. Uživam u rešavanju problema i pravljenju interaktivnih aplikacija.'
  },
  'about.experience.title': { en: 'Professional Experience', sr: 'Radno iskustvo' },
  'about.experience.mainloop': { en: 'Full-Stack Developer at Mainloop', sr: 'Full-Stack Developer u Mainloop' },
  'about.experience.mainloop.desc1': { en: 'Full-stack development', sr: 'Full-stack development' },
  'about.experience.mainloop.desc2': { en: 'Working on multiple client projects', sr: 'Rad na više klijentskih projekata' },
  'about.experience.internship': { en: 'Internship', sr: 'Praksa' },
  'about.experience.internship.desc1': { en: 'Learned professional development practices', sr: 'Učenje profesionalnih praksi u razvoju' },
  'about.experience.internship.desc2': { en: 'Worked on real-world projects', sr: 'Rad na stvarnim projektima' },
  'about.experience.started': { en: 'My professional journey started in January 2025.', sr: 'Moja profesionalna karijera je počela u januaru 2025.' },
  
  'about.education.title': { en: 'Education', sr: 'Obrazovanje' },
  'about.education.mef': { en: 'Faculty of Economics and Finance (MEF)', sr: 'Fakultet za ekonomiju i finansije (MEF)' },
  'about.education.mef.status': { en: '4th year student', sr: 'Student 4. godine' },
  'about.education.pmc': { en: 'PMC Faculty', sr: 'PMC Fakultet' },
  'about.education.pmc.status': { en: 'Completed', sr: 'Završeno' },
  'about.education.masters': { en: 'Planning Master\'s degree at FON next year', sr: 'Planiram Master na FON-u sledeće godine' },
  
  'about.skills.title': { en: 'Technical Skills', sr: 'Tehničke veštine' },
  'about.skills.level': { en: 'Junior Level', sr: 'Junior Level' },
  
  'about.languages.title': { en: 'Languages', sr: 'Jezici' },
  'about.languages.serbian': { en: 'Serbian - Native', sr: 'Srpski - Maternji' },
  'about.languages.english': { en: 'English - Fluent', sr: 'Engleski - Tečno' },
  'about.languages.german': { en: 'German - Currently learning', sr: 'Nemački - Trenutno učim' },
  
  'about.licenses.title': { en: 'Driver\'s License', sr: 'Vozačka dozvola' },
  'about.licenses.categories': { en: 'Category A & B', sr: 'A i B kategorija' },
  
  'about.hobbies.title': { en: 'Hobbies & Interests', sr: 'Hobiji i interesovanja' },
  'about.hobbies.motorcycle': { en: 'Motorcycle riding', sr: 'Vožnja motora' },
  'about.hobbies.fishing': { en: 'Fishing', sr: 'Pecanje' },
  'about.hobbies.gaming': { en: 'Video gaming', sr: 'Igranje video igrica' },
  'about.hobbies.gamedev': { en: 'Game development', sr: 'Game development' },
  
  // Projects Page
  'projects.title': { en: 'My Projects', sr: 'Moji projekti' },
  'projects.subtitle': { 
    en: 'A collection of projects I\'ve worked on during my professional experience',
    sr: 'Kolekcija projekata na kojima sam radio tokom svog profesionalnog iskustva'
  },
  'projects.readMore': { en: 'Read More', sr: 'Detaljnije' },
  
  // Project names and descriptions
  'project.vlatacom.name': { en: 'Vlatacom.de', sr: 'Vlatacom.de' },
  'project.vlatacom.short': { 
    en: 'E-commerce platform for telecommunications',
    sr: 'E-commerce platforma za telekomunikacije'
  },
  
  'project.loralabs.name': { en: 'Lora Labs', sr: 'Lora Labs' },
  'project.loralabs.short': { 
    en: 'Digital solutions and technology services',
    sr: 'Digitalna rešenja i tehnološke usluge'
  },
  
  'project.deloradigital.name': { en: 'Delora Digital', sr: 'Delora Digital' },
  'project.deloradigital.short': { 
    en: 'Digital marketing and web solutions',
    sr: 'Digitalni marketing i web rešenja'
  },
  
  'project.devhub.name': { en: 'DevHub.rs', sr: 'DevHub.rs' },
  'project.devhub.short': { 
    en: 'Developer community platform',
    sr: 'Platforma za developer zajednicu'
  },
  
  'project.upecajpovoljno.name': { en: 'Upecaj Povoljno', sr: 'Upecaj Povoljno' },
  'project.upecajpovoljno.short': { 
    en: 'Online fishing equipment store',
    sr: 'Online prodavnica ribarske opreme'
  },
  
  // Contact Page
  'contact.title': { en: 'Get In Touch', sr: 'Kontaktirajte me' },
  'contact.subtitle': { 
    en: 'Feel free to reach out for opportunities!',
    sr: 'Slobodno me kontaktirajte za prilike!'
  },
  'contact.form.name': { en: 'Name', sr: 'Ime' },
  'contact.form.company': { en: 'Company Name', sr: 'Naziv kompanije' },
  'contact.form.email': { en: 'Email', sr: 'E-mail' },
  'contact.form.message': { en: 'Message', sr: 'Poruka' },
  'contact.form.submit': { en: 'Send Message', sr: 'Pošalji poruku' },
  'contact.info.title': { en: 'Contact Information', sr: 'Kontakt informacije' },
  'contact.info.email': { en: 'Email', sr: 'E-mail' },
  'contact.info.phone': { en: 'Phone', sr: 'Telefon' },
  'contact.info.location': { en: 'Location', sr: 'Lokacija' },
  
  // Footer
  'footer.rights': { en: 'All rights reserved.', sr: 'Sva prava zadržana.' },
  'footer.built': { en: 'Built with React & Tailwind CSS', sr: 'Napravljeno sa React & Tailwind CSS' },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
