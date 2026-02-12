export interface Project {
  id: string;
  name: string;
  url: string;
  shortDescription: {
    en: string;
    sr: string;
  };
  fullDescription: {
    en: string;
    sr: string;
  };
  technologies: string[];
  role: {
    en: string;
    sr: string;
  };
  highlights: {
    en: string[];
    sr: string[];
  };
}

export const projects: Project[] = [
  {
    id: 'vlatacom',
    name: 'Vlatacom payload',
    url: 'https://vlatacom.deloralabs.com',
    shortDescription: {
      en: 'E-commerce platform for telecommunications products and services',
      sr: 'E-commerce platforma za telekomunikacione proizvode i usluge'
    },
    fullDescription: {
      en: 'A comprehensive e-commerce solution for telecommunications products. Built with modern web technologies to provide a seamless shopping experience for customers looking for telecom equipment and services.',
      sr: 'Sveobuhvatno e-commerce rešenje za telekomunikacione proizvode. Napravljeno sa modernim web tehnologijama kako bi se pružilo besprekorno iskustvo kupovine za klijente koji traže telekomunikacionu opremu i usluge.'
    },
    technologies: ['React.js', 'Node.js', 'Next.js'],
    role: {
      en: 'Full-Stack Developer',
      sr: 'Full-Stack Developer'
    },
    highlights: {
      en: [
        'Implemented responsive design for mobile and desktop',
        'Developed shopping cart and checkout functionality',
        'Integrated payment gateway',
        'Optimized performance for fast loading times'
      ],
      sr: [
        'Implementiran responsive dizajn za mobilne i desktop uređaje',
        'Razvijen shopping cart i checkout funkcionalnost',
        'Integrisani payment gateway',
        'Optimizovane performanse za brzo učitavanje'
      ]
    }
  },
  {
    id: 'loralabs',
    name: 'IZP',
    url: 'https://izp.ai',
    shortDescription: {
      en: 'Digital solutions and technology services platform',
      sr: 'Platforma za digitalna rešenja i tehnološke usluge'
    },
    fullDescription: {
      en: 'A modern platform showcasing digital solutions and technology services. Features include service portfolios, client testimonials, and interactive contact forms. Built to highlight the company\'s expertise in various tech domains.',
      sr: 'Moderna platforma koja prikazuje digitalna rešenja i tehnološke usluge. Uključuje portfolio usluga, klijentske reference i interaktivne kontakt forme. Napravljena da istakne stručnost kompanije u različitim tech domenima.'
    },
    technologies: ['React.js', 'Next.js', 'HTML/CSS/JS'],
    role: {
      en: 'Frontend Developer',
      sr: 'Frontend Developer'
    },
    highlights: {
      en: [
        'Created modern and clean UI/UX design',
        'Implemented smooth animations and transitions',
        'Developed responsive layouts',
        'Integrated content management features'
      ],
      sr: [
        'Kreiran moderan i čist UI/UX dizajn',
        'Implementirane glatke animacije i tranzicije',
        'Razvijeni responsive layouti',
        'Integrisane content management funkcionalnosti'
      ]
    }
  },
  {
    id: 'deloradigital',
    name: 'Delora Digital',
    url: 'https://deloradigital.com',
    shortDescription: {
      en: 'Digital marketing and web solutions agency website',
      sr: 'Website agencije za digitalni marketing i web rešenja'
    },
    fullDescription: {
      en: 'A professional website for a digital marketing agency. Showcases their services, portfolio, and case studies. Features include service pages, blog integration, and lead generation forms.',
      sr: 'Profesionalni website za agenciju digitalnog marketinga. Prikazuje njihove usluge, portfolio i case studies. Uključuje stranice usluga, blog integraciju i forme za generisanje potencijalnih klijenata.'
    },
    technologies: ['React.js', 'Node.js', 'Next.js'],
    role: {
      en: 'Full-Stack Developer',
      sr: 'Full-Stack Developer'
    },
    highlights: {
      en: [
        'Built dynamic content management system',
        'Implemented SEO optimization',
        'Created portfolio showcase section',
        'Developed contact and inquiry forms'
      ],
      sr: [
        'Napravljen dinamični content management sistem',
        'Implementirana SEO optimizacija',
        'Kreirana portfolio showcase sekcija',
        'Razvijene kontakt i upitne forme'
      ]
    }
  },
  {
    id: 'devhub',
    name: 'DevHub',
    url: 'https://devhub.rs',
    shortDescription: {
      en: 'Developer community platform for Serbian developers',
      sr: 'Platforma developer zajednice za srpske developere'
    },
    fullDescription: {
      en: 'A community platform connecting Serbian developers. Features include forums, resource sharing, job board, and networking opportunities. Built to foster collaboration and knowledge sharing among developers.',
      sr: 'Platforma zajednice koja povezuje srpske developere. Uključuje forume, deljenje resursa, oglase za poslove i mogućnosti umrežavanja. Napravljena da podstakne saradnju i razmenu znanja među developerima.'
    },
    technologies: ['React.js', 'Node.js', 'PHP'],
    role: {
      en: 'Full-Stack Developer',
      sr: 'Full-Stack Developer'
    },
    highlights: {
      en: [
        'Developed user authentication system',
        'Created forum and discussion features',
        'Implemented job board functionality',
        'Built user profile and networking features'
      ],
      sr: [
        'Razvijen sistem autentifikacije korisnika',
        'Kreirane forum i diskusione funkcionalnosti',
        'Implementirana job board funkcionalnost',
        'Napravljene korisničke profile i networking funkcije'
      ]
    }
  },
  {
    id: 'upecajpovoljno',
    name: 'Upecaj Povoljno',
    url: 'https://upecajpovoljno.com',
    shortDescription: {
      en: 'Online fishing equipment and supplies store',
      sr: 'Online prodavnica ribarske opreme i pribora'
    },
    fullDescription: {
      en: 'An e-commerce platform specialized in fishing equipment. Features product catalog, shopping cart, order management, and customer reviews. Designed to make fishing gear shopping easy and convenient.',
      sr: 'E-commerce platforma specijalizovana za ribarsku opremu. Uključuje katalog proizvoda, shopping cart, upravljanje porudžbinama i korisničke recenzije. Dizajnirana da učini kupovinu ribarske opreme lakom i zgodnom.'
    },
    technologies: ['React.js', 'Node.js', 'Next.js', 'PHP'],
    role: {
      en: 'Full-Stack Developer',
      sr: 'Full-Stack Developer'
    },
    highlights: {
      en: [
        'Built complete e-commerce functionality',
        'Implemented product filtering and search',
        'Created order management system',
        'Developed customer review and rating features'
      ],
      sr: [
        'Napravljena kompletna e-commerce funkcionalnost',
        'Implementirano filtriranje i pretraga proizvoda',
        'Kreiran sistem za upravljanje porudžbinama',
        'Razvijene funkcije korisničkih recenzija i ocena'
      ]
    }
  }
];
