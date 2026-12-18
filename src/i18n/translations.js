import {
  ABOUT_DATA,
  ACHIEVEMENTS_DATA,
  CERTIFICATIONS_DATA,
  CONTACT_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  EXTRA_SECTIONS,
  HERO_DATA,
  LANGUAGES_DATA,
  NAV_LINKS,
  PROJECTS_DATA,
  SITE_META,
  SKILLS_DATA,
} from '../data/portfolioData.js'

export const LANGUAGE_OPTIONS = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', short: 'EN' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳', short: 'TA' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', short: 'FR' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', short: 'JA' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', short: 'DE' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳', short: 'ZH' },
]

export const TRANSLATIONS = {
  en: {
    ui: {
      resume: 'Resume',
      viewProjects: 'View Projects',
      openNewTab: 'Open in New Tab',
      openShort: 'Open',
      download: 'Download',
      resumePdfTitle: 'Resume PDF',
      generatingResume: 'Generating latest resume preview...',
      closeResumeViewer: 'Close resume PDF viewer',
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      selectLanguage: 'Select language',
      githubPending: 'Link pending',
      emailPending: 'Email pending',
      liveDemo: 'Live Demo',
      githubDefault: 'GitHub',
      githubRepo: 'GitHub Repository',
      copyrightSuffix: 'Preethi V',
    },
    nav: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
    },
    hero: {
      eyebrow: HERO_DATA.eyebrow,
      title: HERO_DATA.title,
      intro: HERO_DATA.intro,
    },
    about: {
      eyebrow: ABOUT_DATA.eyebrow,
      title: ABOUT_DATA.title,
      subtitle: ABOUT_DATA.subtitle,
      paragraphs: ABOUT_DATA.paragraphs,
      quickFacts: ABOUT_DATA.quickFacts,
      highlights: ABOUT_DATA.highlights,
    },
    experience: {
      eyebrow: EXPERIENCE_DATA.eyebrow,
      title: EXPERIENCE_DATA.title,
      subtitle: EXPERIENCE_DATA.subtitle,
      items: {
        digicherry: {
          designation: 'Software Developer',
          location: 'Pondicherry',
          duration: 'March 2026 – July 2026',
          status: 'Completed',
          description:
            'Worked as a Software Developer at Digicherry, gaining practical experience in software development, coding, debugging and real-time project implementation.',
        },
        'greens-technologies': {
          designation: 'Java Full Stack Developer',
          location: 'Tambaram, Chennai',
          duration: '2025 – 2026',
          status: 'Completed',
          description:
            'Gained experience in Java Full Stack Development, working with frontend and backend development technologies.',
        },
      },
    },
    projects: {
      eyebrow: PROJECTS_DATA.eyebrow,
      title: PROJECTS_DATA.title,
      subtitle: PROJECTS_DATA.subtitle,
      items: {
        'leave-management-crm': {
          meta: 'Digicherry, Pondicherry · 2026',
          description:
            'Developed a Leave Management CRM application to streamline employee leave requests, approvals and attendance management.',
          features: [
            'Role-based login',
            'Leave tracking',
            'Dashboard management',
            'Secure database integration',
          ],
        },
        'smart-attendance': {
          meta: '2024 – 2025',
          description:
            'Developed an AR/VR-integrated mobile student attendance system for real-time, secure and automated attendance tracking.',
          features: [],
        },
        'weather-application': {
          meta: '2024 – 2025',
          description: 'Developed a weather application website.',
          features: [],
        },
        storybuddy: {
          category: 'AI / EdTech',
          duration: '8-hour hackathon',
          venue: 'Pondicherry University',
          badge: 'Top 50 / 150 Participants',
          meta: 'PromptWars – Build with AI Hackathon · Pondicherry University',
          description:
            "Developed StoryBuddy, an AI-powered educational platform that transforms school concepts into interactive comic stories, flashcards, and quizzes. It identifies students' learning gaps and provides personalized re-teaching experiences to improve understanding.",
          features: [
            'Interactive AI-powered comic stories',
            'Concept-based learning',
            'Flashcards for important concepts',
            'Interactive quizzes',
            'Learning gap identification',
            'Personalized re-teaching',
            'Learning progress analysis',
          ],
        },
      },
    },
    skills: {
      eyebrow: SKILLS_DATA.eyebrow,
      title: SKILLS_DATA.title,
      subtitle: SKILLS_DATA.subtitle,
      categories: {
        frontend: 'Frontend Development',
        backend: 'Backend Development',
        database: 'Database',
      },
    },
    education: {
      eyebrow: EDUCATION_DATA.eyebrow,
      title: EDUCATION_DATA.title,
      subtitle: EDUCATION_DATA.subtitle,
      durations: {
        'mba-banking-tech': 'July 2026 – Present',
        'btech-cse': '2021 – 2025',
        hsc: '2020 – 2021',
        sslc: '2019 – 2020',
      },
    },
    certifications: {
      eyebrow: CERTIFICATIONS_DATA.eyebrow,
      title: CERTIFICATIONS_DATA.title,
      subtitle: CERTIFICATIONS_DATA.subtitle,
      items: {
        'cert-iot': {
          title: 'Introduction to Internet of Things',
          issuer: 'NPTEL Swayam',
        },
        'cert-python-ds': {
          title: 'Python for Data Science',
          issuer: 'NPTEL Swayam',
        },
        'cert-delf-a1': {
          title: 'DELF A1 French',
          issuer: 'Certified',
        },
      },
    },
    achievements: {
      eyebrow: ACHIEVEMENTS_DATA.eyebrow,
      title: ACHIEVEMENTS_DATA.title,
      subtitle: ACHIEVEMENTS_DATA.subtitle,
      items: {
        'kv-jipmer': {
          title: 'Contractual Teacher – KV JIPMER Campus',
          meta: 'March 2026 · Pondicherry',
          description: 'Selected as a Computer Instructor.',
        },
        sih: {
          title: 'Smart India Hackathon',
          meta: '2023 – 2024',
          description: 'Participated as a Nominee.',
        },
      },
    },
    languages: {
      eyebrow: LANGUAGES_DATA.eyebrow,
      title: LANGUAGES_DATA.title,
      subtitle: LANGUAGES_DATA.subtitle,
      items: [
        { language: 'Tamil', proficiency: 'Native' },
        { language: 'English', proficiency: 'Intermediate' },
        { language: 'French', proficiency: 'Intermediate (DELF A1 certified)' },
        { language: 'Japanese', proficiency: 'Beginner' },
      ],
    },
    contact: {
      eyebrow: CONTACT_DATA.eyebrow,
      title: CONTACT_DATA.title,
      subtitle: CONTACT_DATA.subtitle,
      labels: {
        linkedin: 'LinkedIn',
        github: 'GitHub',
        email: 'Email',
      },
    },
  },

  ta: {
    ui: {
      resume: 'சுயவிவரம்',
      viewProjects: 'திட்டங்களைப் பார்க்க',
      openNewTab: 'புதிய தாவலில் திற',
      openShort: 'திற',
      download: 'பதிவிறக்கு',
      resumePdfTitle: 'சுயவிவர PDF',
      generatingResume: 'சமீபத்திய சுயவிவர முன்னோட்டம் உருவாக்கப்படுகிறது...',
      closeResumeViewer: 'சுயவிவர PDF பார்வையாளரை மூடு',
      switchToLight: 'ஒளி தீமுக்கு மாற்று',
      switchToDark: 'இருள் தீமுக்கு மாற்று',
      openMenu: 'வழிசெலுத்தல் மெனுவைத் திற',
      closeMenu: 'வழிசெலுத்தல் மெனுவை மூடு',
      selectLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
      githubPending: 'இணைப்பு விரைவில்',
      emailPending: 'மின்னஞ்சல் விரைவில்',
      liveDemo: 'நேரடி செயல்விளக்கம்',
      githubDefault: 'GitHub',
      githubRepo: 'GitHub களஞ்சியம்',
      copyrightSuffix: 'Preethi V',
    },
    nav: {
      home: 'முகப்பு',
      about: 'என்னைப் பற்றி',
      experience: 'அனுபவம்',
      skills: 'திறன்கள்',
      projects: 'திட்டங்கள்',
      contact: 'தொடர்பு',
    },
    hero: {
      eyebrow: 'புதுச்சேரி // Full Stack Developer',
      title: 'Full Stack Developer · MBA Banking Technology மாணவி',
      intro:
        'B.Tech Computer Science and Engineering பட்டதாரியும், Pondicherry University-இல் MBA Banking Technology பயிலும் மாணவியும் ஆவேன். Full stack மென்பொருள் மேம்பாட்டு அனுபவத்தை தொழில்நுட்பத் தீர்வுகளுடன் இணைத்துப் பணியாற்றுகிறேன்.',
    },
    about: {
      eyebrow: '01 / என்னைப் பற்றி',
      title: 'பின்னணி மற்றும் சுயவிவரம்',
      subtitle: 'மென்பொருள் பொறியியல் அடிப்படைகளையும் வங்கித் தொழில்நுட்பத்தையும் இணைத்தல்.',
      paragraphs: [
        'நான் புதுச்சேரியைச் சேர்ந்த Preethi V. B.Tech Computer Science and Engineering பட்டதாரியான நான், தற்போது Pondicherry University-இல் MBA Banking Technology பயின்று வருகிறேன்.',
        'Frontend மற்றும் Backend தொழில்நுட்பங்களில் நேரடி மென்பொருள் மேம்பாட்டு அனுபவத்துடன், நம்பகமான இணைய செயலிகளை உருவாக்குவதிலும் நவீன வங்கி மற்றும் நிதித் தொழில்நுட்பத் திறன்களை வளர்ப்பதிலும் கவனம் செலுத்துகிறேன்.',
      ],
      quickFacts: [
        { label: 'பெயர்', value: 'Preethi V' },
        { label: 'இடம்', value: 'புதுச்சேரி' },
        { label: 'பங்கு', value: 'Full Stack Developer' },
        { label: 'தற்போதைய கல்வி', value: 'MBA Banking Technology' },
      ],
      highlights: [
        { label: 'பொறியியல்', value: 'B.Tech Computer Science & Engineering' },
        { label: 'முதுநிலை', value: 'Pondicherry University-இல் MBA Banking Technology' },
        { label: 'மேம்பாடு', value: 'Full stack குறியீடாக்கம், பிழைத்திருத்தம் மற்றும் செயலாக்கம்' },
      ],
    },
    experience: {
      eyebrow: '02 / அனுபவம்',
      title: 'தொழில் அனுபவம்',
      subtitle: 'நிறைவுற்ற நிறுவனப் பணிகளில் பெற்ற மென்பொருள் மேம்பாட்டு அனுபவம்.',
      items: {
        digicherry: {
          designation: 'Software Developer',
          location: 'புதுச்சேரி',
          duration: 'மார்ச் 2026 – ஜூலை 2026',
          status: 'நிறைவடைந்தது',
          description:
            'Digicherry நிறுவனத்தில் Software Developer-ஆகப் பணியாற்றி, மென்பொருள் மேம்பாடு, குறியீடாக்கம், பிழைத்திருத்தம் மற்றும் நேரடித் திட்ட செயலாக்கத்தில் நடைமுறை அனுபவம் பெற்றேன்.',
        },
        'greens-technologies': {
          designation: 'Java Full Stack Developer',
          location: 'தாம்பரம், சென்னை',
          duration: '2025 – 2026',
          status: 'நிறைவடைந்தது',
          description:
            'Java Full Stack Development துறையில் Frontend மற்றும் Backend மேம்பாட்டுத் தொழில்நுட்பங்களுடன் பணியாற்றி அனுபவம் பெற்றேன்.',
        },
      },
    },
    projects: {
      eyebrow: '04 / திட்டங்கள்',
      title: 'முக்கிய திட்டங்கள்',
      subtitle: 'இணைய மற்றும் மொபைல் தொழில்நுட்பங்களில் உருவாக்கப்பட்ட கல்வி மற்றும் நிறுவனத் திட்டங்கள்.',
      items: {
        'leave-management-crm': {
          meta: 'Digicherry, புதுச்சேரி · 2026',
          description:
            'ஊழியர்களின் விடுப்பு விண்ணப்பங்கள், ஒப்புதல்கள் மற்றும் வருகைப் பதிவை எளிமைப்படுத்த Leave Management CRM செயலியை உருவாக்கினேன்.',
          features: [
            'பங்கு அடிப்படையிலான உள்நுழைவு',
            'விடுப்பு கண்காணிப்பு',
            'டாஷ்போர்டு மேலாண்மை',
            'பாதுகாப்பான தரவுத்தள ஒருங்கிணைப்பு',
          ],
        },
        'smart-attendance': {
          meta: '2024 – 2025',
          description:
            'நிகழ்நேர, பாதுகாப்பான மற்றும் தானியங்கி மாணவர் வருகைப் பதிவுக்காக AR/VR ஒருங்கிணைந்த மொபைல் செயலியை உருவாக்கினேன்.',
          features: [],
        },
        'weather-application': {
          meta: '2024 – 2025',
          description: 'வானிலை தகவல்களை வழங்கும் இணையதள செயலியை உருவாக்கினேன்.',
          features: [],
        },
        storybuddy: {
          category: 'AI / EdTech',
          duration: '8 மணி நேர ஹேக்கத்தான்',
          venue: 'Pondicherry University',
          badge: 'சிறந்த 50 / 150 பங்கேற்பாளர்கள்',
          meta: 'PromptWars – Build with AI Hackathon · Pondicherry University',
          description:
            'பள்ளிப் பாடக் கருத்துகளை ஊடாடும் காமிக் கதைகள், ஃப்ளாஷ்கார்டுகள் மற்றும் வினாடி-வினாக்களாக மாற்றும் AI-ஆதார கல்வித் தளமான StoryBuddy-ஐ உருவாக்கினேன். மாணவர்களின் கற்றல் இடைவெளிகளைக் கண்டறிந்து தனிப்பயனாக்கப்பட்ட மறுகற்பித்தலை வழங்குகிறது.',
          features: [
            'ஊடாடும் AI காமிக் கதைகள்',
            'கருத்து அடிப்படையிலான கற்றல்',
            'முக்கிய கருத்துகளுக்கான ஃப்ளாஷ்கார்டுகள்',
            'ஊடாடும் வினாடி-வினாக்கள்',
            'கற்றல் இடைவெளி கண்டறிதல்',
            'தனிப்பயனாக்கப்பட்ட மறுகற்பித்தல்',
            'கற்றல் முன்னேற்றப் பகுப்பாய்வு',
          ],
        },
      },
    },
    skills: {
      eyebrow: '03 / திறன்கள்',
      title: 'தொழில்நுட்பத் திறன்கள்',
      subtitle: 'Frontend, Backend மற்றும் Database பிரிவுகளில் அமைக்கப்பட்ட முக்கியத் தொழில்நுட்பங்கள்.',
      categories: {
        frontend: 'Frontend மேம்பாடு',
        backend: 'Backend மேம்பாடு',
        database: 'தரவுத்தளம் (Database)',
      },
    },
    education: {
      eyebrow: '05 / கல்வி',
      title: 'கல்வித் தகுதி',
      subtitle: 'வங்கித் தொழில்நுட்பம், கணினி அறிவியல் மற்றும் பள்ளிப் படிப்பு மைல்கற்கள்.',
      durations: {
        'mba-banking-tech': 'ஜூலை 2026 – தற்போது',
        'btech-cse': '2021 – 2025',
        hsc: '2020 – 2021',
        sslc: '2019 – 2020',
      },
    },
    certifications: {
      eyebrow: '06 / சான்றிதழ்கள்',
      title: 'சான்றிதழ்கள்',
      subtitle: 'பயிற்சி மற்றும் மொழித் திறன் சான்றிதழ்கள்.',
      items: {
        'cert-iot': {
          title: 'Introduction to Internet of Things',
          issuer: 'NPTEL Swayam',
        },
        'cert-python-ds': {
          title: 'Python for Data Science',
          issuer: 'NPTEL Swayam',
        },
        'cert-delf-a1': {
          title: 'DELF A1 பிரெஞ்சு',
          issuer: 'சான்றிதழ் பெற்றது',
        },
      },
    },
    achievements: {
      eyebrow: '07 / சாதனைகள்',
      title: 'சாதனைகள்',
      subtitle: 'கற்பித்தல் தேர்வு மற்றும் தேசிய ஹேக்கத்தான் பங்கேற்பு.',
      items: {
        'kv-jipmer': {
          title: 'ஒப்பந்த ஆசிரியர் – KV JIPMER Campus',
          meta: 'மார்ச் 2026 · புதுச்சேரி',
          description: 'கணினிப் பயிற்றுநராகத் தேர்ந்தெடுக்கப்பட்டேன்.',
        },
        sih: {
          title: 'Smart India Hackathon',
          meta: '2023 – 2024',
          description: 'பரிந்துரைக்கப்பட்ட பங்கேற்பாளராகக் கலந்து கொண்டேன்.',
        },
      },
    },
    languages: {
      eyebrow: '08 / மொழிகள்',
      title: 'மொழித் திறன்',
      subtitle: 'பேசும் மற்றும் எழுதும் மொழித் திறன்கள்.',
      items: [
        { language: 'தமிழ்', proficiency: 'தாய்மொழி' },
        { language: 'ஆங்கிலம்', proficiency: 'நடுத்தர நிலை' },
        { language: 'பிரெஞ்சு', proficiency: 'நடுத்தர நிலை (DELF A1 சான்றிதழ்)' },
        { language: 'ஜப்பானிய மொழி', proficiency: 'ஆரம்ப நிலை' },
      ],
    },
    contact: {
      eyebrow: '09 / தொடர்பு',
      title: 'தொடர்பு கொள்ள',
      subtitle: 'LinkedIn, GitHub அல்லது மின்னஞ்சல் மூலம் என்னைத் தொடர்பு கொள்ளலாம்.',
      labels: {
        linkedin: 'LinkedIn',
        github: 'GitHub',
        email: 'மின்னஞ்சல்',
      },
    },
  },

  fr: {
    ui: {
      resume: 'CV',
      viewProjects: 'Voir les projets',
      openNewTab: 'Ouvrir dans un nouvel onglet',
      openShort: 'Ouvrir',
      download: 'Télécharger',
      resumePdfTitle: 'CV PDF',
      generatingResume: 'Génération de l’aperçu du CV...',
      closeResumeViewer: 'Fermer la visionneuse de CV',
      switchToLight: 'Passer au thème clair',
      switchToDark: 'Passer au thème sombre',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
      selectLanguage: 'Choisir la langue',
      githubPending: 'Lien à venir',
      emailPending: 'E-mail à venir',
      liveDemo: 'Démo en ligne',
      githubDefault: 'GitHub',
      githubRepo: 'Dépôt GitHub',
      copyrightSuffix: 'Preethi V',
    },
    nav: {
      home: 'Accueil',
      about: 'À propos',
      experience: 'Expérience',
      skills: 'Compétences',
      projects: 'Projets',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Puducherry // Full Stack Developer',
      title: 'Full Stack Developer · Étudiante en MBA Banking Technology',
      intro:
        'Diplômée d’un B.Tech Computer Science and Engineering et actuellement étudiante en MBA Banking Technology à Pondicherry University, j’allie expérience en développement full stack et résolution de problèmes technologiques.',
    },
    about: {
      eyebrow: '01 / À propos',
      title: 'Parcours et profil',
      subtitle: 'Relier les fondamentaux du génie logiciel aux technologies bancaires.',
      paragraphs: [
        'Je suis Preethi V, diplômée en B.Tech Computer Science and Engineering originaire de Puducherry, et je poursuis actuellement un MBA Banking Technology à Pondicherry University.',
        'Forte d’une expérience pratique en développement frontend et backend, je conçois des applications web structurées et fiables tout en approfondissant mes connaissances des systèmes bancaires et financiers modernes.',
      ],
      quickFacts: [
        { label: 'Nom', value: 'Preethi V' },
        { label: 'Localisation', value: 'Puducherry' },
        { label: 'Rôle', value: 'Full Stack Developer' },
        { label: 'Formation actuelle', value: 'MBA Banking Technology' },
      ],
      highlights: [
        { label: 'Ingénierie', value: 'B.Tech Computer Science & Engineering' },
        { label: 'Master', value: 'MBA Banking Technology à Pondicherry University' },
        { label: 'Développement', value: 'Codage full stack, débogage et mise en œuvre' },
      ],
    },
    experience: {
      eyebrow: '02 / Expérience',
      title: 'Expérience professionnelle',
      subtitle: 'Missions réalisées en développement logiciel en entreprise.',
      items: {
        digicherry: {
          designation: 'Software Developer',
          location: 'Pondicherry',
          duration: 'Mars 2026 – Juillet 2026',
          status: 'Terminé',
          description:
            'Expérience en tant que Software Developer chez Digicherry, acquérant une pratique concrète du développement logiciel, du codage, du débogage et de l’implémentation de projets en temps réel.',
        },
        'greens-technologies': {
          designation: 'Java Full Stack Developer',
          location: 'Tambaram, Chennai',
          duration: '2025 – 2026',
          status: 'Terminé',
          description:
            'Expérience en Java Full Stack Development avec des technologies de développement frontend et backend.',
        },
      },
    },
    projects: {
      eyebrow: '04 / Projets',
      title: 'Projets sélectionnés',
      subtitle: 'Projets académiques et industriels développés sur des environnements web et mobiles.',
      items: {
        'leave-management-crm': {
          meta: 'Digicherry, Pondicherry · 2026',
          description:
            'Développement d’une application Leave Management CRM pour rationaliser les demandes de congés, les approbations et le suivi de présence des employés.',
          features: [
            'Connexion basée sur les rôles',
            'Suivi des congés',
            'Gestion par tableau de bord',
            'Intégration sécurisée de base de données',
          ],
        },
        'smart-attendance': {
          meta: '2024 – 2025',
          description:
            'Développement d’un système mobile de présence étudiante intégrant AR/VR pour un suivi automatisé, sécurisé et en temps réel.',
          features: [],
        },
        'weather-application': {
          meta: '2024 – 2025',
          description: 'Développement d’un site web d’application météorologique.',
          features: [],
        },
        storybuddy: {
          category: 'AI / EdTech',
          duration: 'Hackathon de 8 heures',
          venue: 'Pondicherry University',
          badge: 'Top 50 / 150 Participants',
          meta: 'PromptWars – Build with AI Hackathon · Pondicherry University',
          description:
            'Développement de StoryBuddy, une plateforme éducative propulsée par l’IA qui transforme les notions scolaires en bandes dessinées interactives, fiches de révision et quiz. Elle identifie les lacunes des élèves et propose un réapprentissage personnalisé.',
          features: [
            'Histoires en BD interactives par IA',
            'Apprentissage par concepts',
            'Fiches mémo pour les notions clés',
            'Quiz interactifs',
            'Détection des lacunes d’apprentissage',
            'Réapprentissage personnalisé',
            'Analyse des progrès d’apprentissage',
          ],
        },
      },
    },
    skills: {
      eyebrow: '03 / Compétences',
      title: 'Compétences techniques',
      subtitle: 'Technologies clés organisées en couches frontend, backend et bases de données.',
      categories: {
        frontend: 'Développement Frontend',
        backend: 'Développement Backend',
        database: 'Bases de données',
      },
    },
    education: {
      eyebrow: '05 / Formation',
      title: 'Parcours académique',
      subtitle: 'Diplômes en technologie bancaire, informatique et parcours scolaire.',
      durations: {
        'mba-banking-tech': 'Juillet 2026 – Présent',
        'btech-cse': '2021 – 2025',
        hsc: '2020 – 2021',
        sslc: '2019 – 2020',
      },
    },
    certifications: {
      eyebrow: '06 / Certifications',
      title: 'Certifications',
      subtitle: 'Formations certifiées et certifications linguistiques.',
      items: {
        'cert-iot': {
          title: 'Introduction to Internet of Things',
          issuer: 'NPTEL Swayam',
        },
        'cert-python-ds': {
          title: 'Python for Data Science',
          issuer: 'NPTEL Swayam',
        },
        'cert-delf-a1': {
          title: 'DELF A1 Français',
          issuer: 'Certifiée',
        },
      },
    },
    achievements: {
      eyebrow: '07 / Réalisations',
      title: 'Réalisations',
      subtitle: 'Sélection d’enseignement et participation à un hackathon national.',
      items: {
        'kv-jipmer': {
          title: 'Enseignante contractuelle – KV JIPMER Campus',
          meta: 'Mars 2026 · Pondicherry',
          description: 'Sélectionnée comme instructrice en informatique.',
        },
        sih: {
          title: 'Smart India Hackathon',
          meta: '2023 – 2024',
          description: 'Participation en tant que candidate sélectionnée.',
        },
      },
    },
    languages: {
      eyebrow: '08 / Langues',
      title: 'Langues',
      subtitle: 'Maîtrise orale et écrite des langues.',
      items: [
        { language: 'Tamoul', proficiency: 'Langue maternelle' },
        { language: 'Anglais', proficiency: 'Intermédiaire' },
        { language: 'Français', proficiency: 'Intermédiaire (certifié DELF A1)' },
        { language: 'Japonais', proficiency: 'Débutant' },
      ],
    },
    contact: {
      eyebrow: '09 / Contact',
      title: 'Me contacter',
      subtitle: 'Échangez avec moi via LinkedIn, GitHub ou par e-mail.',
      labels: {
        linkedin: 'LinkedIn',
        github: 'GitHub',
        email: 'E-mail',
      },
    },
  },

  ja: {
    ui: {
      resume: '履歴書',
      viewProjects: 'プロジェクトを見る',
      openNewTab: '新しいタブで開く',
      openShort: '開く',
      download: 'ダウンロード',
      resumePdfTitle: '履歴書 PDF',
      generatingResume: '最新の履歴書プレビューを生成中...',
      closeResumeViewer: '履歴書PDFビューアーを閉じる',
      switchToLight: 'ライトテーマに切り替え',
      switchToDark: 'ダークテーマに切り替え',
      openMenu: 'ナビゲーションメニューを開く',
      closeMenu: 'ナビゲーションメニューを閉じる',
      selectLanguage: '言語を選択',
      githubPending: 'リンク準備中',
      emailPending: 'メール準備中',
      liveDemo: 'ライブデモ',
      githubDefault: 'GitHub',
      githubRepo: 'GitHub リポジトリ',
      copyrightSuffix: 'Preethi V',
    },
    nav: {
      home: 'ホーム',
      about: '自己紹介',
      experience: '職務経歴',
      skills: 'スキル',
      projects: 'プロジェクト',
      contact: 'お問い合わせ',
    },
    hero: {
      eyebrow: 'Puducherry // Full Stack Developer',
      title: 'Full Stack Developer · MBA Banking Technology 学生',
      intro:
        'B.Tech Computer Science and Engineering を卒業し、現在 Pondicherry University で MBA Banking Technology を専攻しています。フルスタック開発の実務経験を活かし、テクノロジー主導の課題解決に取り組んでいます。',
    },
    about: {
      eyebrow: '01 / 自己紹介',
      title: '経歴とプロフィール',
      subtitle: 'ソフトウェア工学の基礎とバンキングテクノロジーの架け橋に。',
      paragraphs: [
        'Puducherry 出身の Preethi V です。B.Tech Computer Science and Engineering を修了し、現在は Pondicherry University で MBA Banking Technology を学んでいます。',
        'フロントエンドとバックエンド双方の実務開発経験を持ち、構造化された信頼性の高い Web アプリケーションの構築と、最新の金融・バンキングシステム分野の専門知識の深化に注力しています。',
      ],
      quickFacts: [
        { label: '氏名', value: 'Preethi V' },
        { label: '所在地', value: 'Puducherry' },
        { label: '職種', value: 'Full Stack Developer' },
        { label: '現在の専攻', value: 'MBA Banking Technology' },
      ],
      highlights: [
        { label: '工学学位', value: 'B.Tech Computer Science & Engineering' },
        { label: '大学院', value: 'Pondicherry University MBA Banking Technology' },
        { label: '開発経験', value: 'フルスタック実装・デバッグ・開発運用' },
      ],
    },
    experience: {
      eyebrow: '02 / 職務経歴',
      title: '実務経験',
      subtitle: '完了した企業プロジェクトにおけるソフトウェア開発の経歴。',
      items: {
        digicherry: {
          designation: 'Software Developer',
          location: 'Pondicherry',
          duration: '2026年3月 – 2026年7月',
          status: '完了',
          description:
            'Digicherry にて Software Developer として勤務し、ソフトウェア開発、コーディング、デバッグ、リアルタイムプロジェクトの実装に関する実践的経験を積みました。',
        },
        'greens-technologies': {
          designation: 'Java Full Stack Developer',
          location: 'Tambaram, Chennai',
          duration: '2025年 – 2026年',
          status: '完了',
          description:
            'Java Full Stack Development 分野で、フロントエンドおよびバックエンド開発技術を用いた開発経験を積みました。',
        },
      },
    },
    projects: {
      eyebrow: '04 / プロジェクト',
      title: '主なプロジェクト',
      subtitle: 'Web およびモバイル技術で構築した学術・実務プロジェクト。',
      items: {
        'leave-management-crm': {
          meta: 'Digicherry, Pondicherry · 2026',
          description:
            '従業員の休暇申請、承認フロー、勤怠管理を効率化するための Leave Management CRM アプリケーションを開発しました。',
          features: [
            'ロールベースログイン',
            '休暇トラッキング',
            'ダッシュボード管理',
            '安全なデータベース連携',
          ],
        },
        'smart-attendance': {
          meta: '2024 – 2025',
          description:
            'リアルタイムで安全かつ自動化された出席管理を実現する、AR/VR 統合型のモバイル学生出席管理システムを開発しました。',
          features: [],
        },
        'weather-application': {
          meta: '2024 – 2025',
          description: '天気情報を確認できる Web アプリケーションを開発しました。',
          features: [],
        },
        storybuddy: {
          category: 'AI / EdTech',
          duration: '8時間ハッカソン',
          venue: 'Pondicherry University',
          badge: '上位50名 / 150名中',
          meta: 'PromptWars – Build with AI Hackathon · Pondicherry University',
          description:
            '学校の学習内容を対話型のコミックストーリー、フラッシュカード、クイズへ変換する AI 教育プラットフォーム StoryBuddy を開発しました。生徒の学習のつまずきを特定し、理解を深めるための個別再学習を提供します。',
          features: [
            'AIによる対話型コミックストーリー',
            '概念ベースの学習',
            '重要概念のフラッシュカード',
            'インタラクティブなクイズ',
            '学習ギャップの特定',
            '個別最適化された再学習',
            '学習進捗の分析',
          ],
        },
      },
    },
    skills: {
      eyebrow: '03 / スキル',
      title: '技術スキル',
      subtitle: 'フロントエンド・バックエンド・データベースの3領域に整理した主要技術。',
      categories: {
        frontend: 'フロントエンド開発',
        backend: 'バックエンド開発',
        database: 'データベース',
      },
    },
    education: {
      eyebrow: '05 / 学歴',
      title: '学歴',
      subtitle: 'バンキングテクノロジー、コンピュータサイエンスおよび基礎教育の歩み。',
      durations: {
        'mba-banking-tech': '2026年7月 – 現在',
        'btech-cse': '2021年 – 2025年',
        hsc: '2020年 – 2021年',
        sslc: '2019年 – 2020年',
      },
    },
    certifications: {
      eyebrow: '06 / 資格・認定',
      title: '資格・認定',
      subtitle: '修了した技術コースおよび語学認定。',
      items: {
        'cert-iot': {
          title: 'Introduction to Internet of Things',
          issuer: 'NPTEL Swayam',
        },
        'cert-python-ds': {
          title: 'Python for Data Science',
          issuer: 'NPTEL Swayam',
        },
        'cert-delf-a1': {
          title: 'DELF A1 フランス語',
          issuer: '認定取得',
        },
      },
    },
    achievements: {
      eyebrow: '07 / 実績',
      title: '実績・受賞',
      subtitle: '教育分野での選抜および全国ハッカソンへの参加実績。',
      items: {
        'kv-jipmer': {
          title: '契約講師 – KV JIPMER Campus',
          meta: '2026年3月 · Pondicherry',
          description: 'コンピュータ指導員として選抜されました。',
        },
        sih: {
          title: 'Smart India Hackathon',
          meta: '2023 – 2024',
          description: '推薦代表として参加しました。',
        },
      },
    },
    languages: {
      eyebrow: '08 / 言語',
      title: '対応言語',
      subtitle: '会話および読み書きの語学スキル。',
      items: [
        { language: 'タミル語', proficiency: 'ネイティブ' },
        { language: '英語', proficiency: '中級' },
        { language: 'フランス語', proficiency: '中級（DELF A1 認定）' },
        { language: '日本語', proficiency: '初級' },
      ],
    },
    contact: {
      eyebrow: '09 / お問い合わせ',
      title: 'お問い合わせ',
      subtitle: 'LinkedIn、GitHub、またはメールにてお気軽にご連絡ください。',
      labels: {
        linkedin: 'LinkedIn',
        github: 'GitHub',
        email: 'メール',
      },
    },
  },

  de: {
    ui: {
      resume: 'Lebenslauf',
      viewProjects: 'Projekte ansehen',
      openNewTab: 'In neuem Tab öffnen',
      openShort: 'Öffnen',
      download: 'Herunterladen',
      resumePdfTitle: 'Lebenslauf PDF',
      generatingResume: 'Aktuelle Lebenslauf-Vorschau wird erstellt...',
      closeResumeViewer: 'PDF-Ansicht schließen',
      switchToLight: 'Zum hellen Design wechseln',
      switchToDark: 'Zum dunklen Design wechseln',
      openMenu: 'Navigationsmenü öffnen',
      closeMenu: 'Navigationsmenü schließen',
      selectLanguage: 'Sprache auswählen',
      githubPending: 'Link folgt',
      emailPending: 'E-Mail folgt',
      liveDemo: 'Live-Demo',
      githubDefault: 'GitHub',
      githubRepo: 'GitHub-Repository',
      copyrightSuffix: 'Preethi V',
    },
    nav: {
      home: 'Startseite',
      about: 'Über mich',
      experience: 'Erfahrung',
      skills: 'Fähigkeiten',
      projects: 'Projekte',
      contact: 'Kontakt',
    },
    hero: {
      eyebrow: 'Puducherry // Full Stack Developer',
      title: 'Full Stack Developer · MBA Banking Technology Studentin',
      intro:
        'Absolventin im Fach B.Tech Computer Science and Engineering und derzeit Studentin im Studiengang MBA Banking Technology an der Pondicherry University. Ich verbinde Full-Stack-Softwareentwicklung mit technologiegestützter Problemlösung.',
    },
    about: {
      eyebrow: '01 / Über mich',
      title: 'Hintergrund & Profil',
      subtitle: 'Software-Engineering-Grundlagen mit Banktechnologie verbinden.',
      paragraphs: [
        'Ich bin Preethi V, Absolventin in B.Tech Computer Science and Engineering aus Puducherry, und absolviere derzeit ein Studium in MBA Banking Technology an der Pondicherry University.',
        'Mit praktischer Erfahrung in der Frontend- und Backend-Entwicklung erstelle ich strukturierte, zuverlässige Webanwendungen und erweitere gezielt meine Expertise im Bereich moderner Bank- und Finanztechnologiesysteme.',
      ],
      quickFacts: [
        { label: 'Name', value: 'Preethi V' },
        { label: 'Standort', value: 'Puducherry' },
        { label: 'Rolle', value: 'Full Stack Developer' },
        { label: 'Aktuelles Studium', value: 'MBA Banking Technology' },
      ],
      highlights: [
        { label: 'Ingenieurwesen', value: 'B.Tech Computer Science & Engineering' },
        { label: 'Aufbaustudium', value: 'MBA Banking Technology an der Pondicherry University' },
        { label: 'Entwicklung', value: 'Full-Stack-Programmierung, Debugging & Umsetzung' },
      ],
    },
    experience: {
      eyebrow: '02 / Erfahrung',
      title: 'Berufserfahrung',
      subtitle: 'Abgeschlossene Stationen in der Softwareentwicklung.',
      items: {
        digicherry: {
          designation: 'Software Developer',
          location: 'Pondicherry',
          duration: 'März 2026 – Juli 2026',
          status: 'Abgeschlossen',
          description:
            'Tätigkeit als Software Developer bei Digicherry mit praktischer Erfahrung in Softwareentwicklung, Programmierung, Debugging und Echtzeit-Projektumsetzung.',
        },
        'greens-technologies': {
          designation: 'Java Full Stack Developer',
          location: 'Tambaram, Chennai',
          duration: '2025 – 2026',
          status: 'Abgeschlossen',
          description:
            'Praxiserfahrung im Java Full Stack Development mit Frontend- und Backend-Entwicklungstechnologien.',
        },
      },
    },
    projects: {
      eyebrow: '04 / Projekte',
      title: 'Ausgewählte Projekte',
      subtitle: 'Akademische und praxisnahe Projekte aus dem Web- und Mobilbereich.',
      items: {
        'leave-management-crm': {
          meta: 'Digicherry, Pondicherry · 2026',
          description:
            'Entwicklung einer Leave Management CRM Anwendung zur Optimierung von Urlaubsanträgen, Genehmigungen und Anwesenheitsverwaltung.',
          features: [
            'Rollenbasierte Anmeldung',
            'Urlaubsverfolgung',
            'Dashboard-Verwaltung',
            'Sichere Datenbankintegration',
          ],
        },
        'smart-attendance': {
          meta: '2024 – 2025',
          description:
            'Entwicklung eines AR/VR-integrierten mobilen Anwesenheitssystems für Studierende zur sicheren, automatisierten Erfassung in Echtzeit.',
          features: [],
        },
        'weather-application': {
          meta: '2024 – 2025',
          description: 'Entwicklung einer Webanwendung zur Wettervorhersage.',
          features: [],
        },
        storybuddy: {
          category: 'AI / EdTech',
          duration: '8-Stunden-Hackathon',
          venue: 'Pondicherry University',
          badge: 'Top 50 / 150 Teilnehmende',
          meta: 'PromptWars – Build with AI Hackathon · Pondicherry University',
          description:
            'Entwicklung von StoryBuddy, einer KI-gestützten Lernplattform, die Schulthemen in interaktive Comicgeschichten, Lernkarten und Quizze verwandelt. Sie erkennt Lernlücken und bietet personalisiertes Wiederholen für besseres Verständnis.',
          features: [
            'Interaktive KI-Comicgeschichten',
            'Konzeptbasiertes Lernen',
            'Lernkarten für wichtige Themen',
            'Interaktive Quizze',
            'Erkennung von Lernlücken',
            'Personalisiertes Wiederholen',
            'Analyse des Lernfortschritts',
          ],
        },
      },
    },
    skills: {
      eyebrow: '03 / Fähigkeiten',
      title: 'Technische Fähigkeiten',
      subtitle: 'Kerntechnologien gegliedert nach Frontend, Backend und Datenbanken.',
      categories: {
        frontend: 'Frontend-Entwicklung',
        backend: 'Backend-Entwicklung',
        database: 'Datenbanken',
      },
    },
    education: {
      eyebrow: '05 / Ausbildung',
      title: 'Ausbildung',
      subtitle: 'Akademische Meilensteine in Banktechnologie, Informatik und Schule.',
      durations: {
        'mba-banking-tech': 'Juli 2026 – Heute',
        'btech-cse': '2021 – 2025',
        hsc: '2020 – 2021',
        sslc: '2019 – 2020',
      },
    },
    certifications: {
      eyebrow: '06 / Zertifikate',
      title: 'Zertifizierungen',
      subtitle: 'Abgeschlossene Fachkurse und Sprachzertifikate.',
      items: {
        'cert-iot': {
          title: 'Introduction to Internet of Things',
          issuer: 'NPTEL Swayam',
        },
        'cert-python-ds': {
          title: 'Python for Data Science',
          issuer: 'NPTEL Swayam',
        },
        'cert-delf-a1': {
          title: 'DELF A1 Französisch',
          issuer: 'Zertifiziert',
        },
      },
    },
    achievements: {
      eyebrow: '07 / Erfolge',
      title: 'Erfolge',
      subtitle: 'Lehrbeauftragung und Teilnahme am nationalen Hackathon.',
      items: {
        'kv-jipmer': {
          title: 'Vertragslehrkraft – KV JIPMER Campus',
          meta: 'März 2026 · Pondicherry',
          description: 'Ausgewählt als Computer-Instruktorin.',
        },
        sih: {
          title: 'Smart India Hackathon',
          meta: '2023 – 2024',
          description: 'Teilnahme als nominierte Teilnehmerin.',
        },
      },
    },
    languages: {
      eyebrow: '08 / Sprachen',
      title: 'Sprachkenntnisse',
      subtitle: 'Mündliche und schriftliche Sprachkompetenzen.',
      items: [
        { language: 'Tamil', proficiency: 'Muttersprache' },
        { language: 'Englisch', proficiency: 'Mittelstufe' },
        { language: 'Französisch', proficiency: 'Mittelstufe (DELF A1 zertifiziert)' },
        { language: 'Japanisch', proficiency: 'Grundkenntnisse' },
      ],
    },
    contact: {
      eyebrow: '09 / Kontakt',
      title: 'Kontakt',
      subtitle: 'Vernetzen Sie sich mit mir über LinkedIn, GitHub oder E-Mail.',
      labels: {
        linkedin: 'LinkedIn',
        github: 'GitHub',
        email: 'E-Mail',
      },
    },
  },

  zh: {
    ui: {
      resume: '简历',
      viewProjects: '查看项目',
      openNewTab: '在新标签页中打开',
      openShort: '打开',
      download: '下载',
      resumePdfTitle: '简历 PDF',
      generatingResume: '正在生成最新简历预览...',
      closeResumeViewer: '关闭简历 PDF 预览',
      switchToLight: '切换至浅色主题',
      switchToDark: '切换至深色主题',
      openMenu: '打开导航菜单',
      closeMenu: '关闭导航菜单',
      selectLanguage: '选择语言',
      githubPending: '链接待补充',
      emailPending: '邮箱待补充',
      liveDemo: '在线演示',
      githubDefault: 'GitHub',
      githubRepo: 'GitHub 仓库',
      copyrightSuffix: 'Preethi V',
    },
    nav: {
      home: '首页',
      about: '关于我',
      experience: '工作经历',
      skills: '技能',
      projects: '项目',
      contact: '联系我',
    },
    hero: {
      eyebrow: 'Puducherry // Full Stack Developer',
      title: 'Full Stack Developer · MBA Banking Technology 在读学生',
      intro:
        '毕业于 B.Tech Computer Science and Engineering，目前就读于 Pondicherry University 的 MBA Banking Technology 专业，将全栈软件开发经验与以技术为驱动的解决问题能力相结合。',
    },
    about: {
      eyebrow: '01 / 关于我',
      title: '背景与简介',
      subtitle: '将软件工程基础与银行科技领域相结合。',
      paragraphs: [
        '我是来自 Puducherry 的 Preethi V，拥有 B.Tech Computer Science and Engineering 学士学位，目前在 Pondicherry University 攻读 MBA Banking Technology。',
        '凭借前端与后端的软件开发实践经验，我专注于构建结构清晰、稳定可靠的 Web 应用，并持续拓展在现代银行与金融科技系统领域的专业知识。',
      ],
      quickFacts: [
        { label: '姓名', value: 'Preethi V' },
        { label: '所在地', value: 'Puducherry' },
        { label: '职位方向', value: 'Full Stack Developer' },
        { label: '当前就读', value: 'MBA Banking Technology' },
      ],
      highlights: [
        { label: '工程背景', value: 'B.Tech Computer Science & Engineering' },
        { label: '研究生阶段', value: 'Pondicherry University MBA Banking Technology' },
        { label: '开发能力', value: '全栈编码、调试与项目实施' },
      ],
    },
    experience: {
      eyebrow: '02 / 工作经历',
      title: '专业经历',
      subtitle: '在已完成项目和企业岗位中积累的软件开发经验。',
      items: {
        digicherry: {
          designation: 'Software Developer',
          location: 'Pondicherry',
          duration: '2026年3月 – 2026年7月',
          status: '已完成',
          description:
            '在 Digicherry 担任 Software Developer，积累了软件开发、编码、调试以及实时项目实施方面的实践经验。',
        },
        'greens-technologies': {
          designation: 'Java Full Stack Developer',
          location: 'Tambaram, Chennai',
          duration: '2025年 – 2026年',
          status: '已完成',
          description:
            '参与 Java Full Stack Development 实践，熟练运用前端与后端开发技术进行系统开发。',
        },
      },
    },
    projects: {
      eyebrow: '04 / 项目',
      title: '精选项目',
      subtitle: '跨 Web 与移动端技术栈构建的学术与行业项目。',
      items: {
        'leave-management-crm': {
          meta: 'Digicherry, Pondicherry · 2026',
          description:
            '开发了 Leave Management CRM 应用，用于简化员工请假申请、审批流程与考勤管理。',
          features: [
            '基于角色的登录验证',
            '请假记录追踪',
            '仪表盘管理',
            '安全数据库集成',
          ],
        },
        'smart-attendance': {
          meta: '2024 – 2025',
          description:
            '开发了融合 AR/VR 的移动端学生考勤系统，实现实时、安全且自动化的考勤追踪。',
          features: [],
        },
        'weather-application': {
          meta: '2024 – 2025',
          description: '开发了一款实时天气查询 Web 应用。',
          features: [],
        },
        storybuddy: {
          category: 'AI / EdTech',
          duration: '8小时黑客马拉松',
          venue: 'Pondicherry University',
          badge: '前50名 / 150名参赛者',
          meta: 'PromptWars – Build with AI Hackathon · Pondicherry University',
          description:
            '开发了 AI 驱动的教育平台 StoryBuddy，将学校知识点转化为交互式漫画故事、闪卡与测验。系统能够识别学生的学习薄弱点并提供个性化的重新讲解体验，以提升理解效果。',
          features: [
            'AI 交互式漫画故事',
            '基于概念的学习',
            '重点知识闪卡',
            '互动式测验',
            '学习薄弱点识别',
            '个性化重新讲解',
            '学习进度分析',
          ],
        },
      },
    },
    skills: {
      eyebrow: '03 / 技能',
      title: '技术技能',
      subtitle: '按前端开发、后端开发与数据库三个层面划分的核心技术栈。',
      categories: {
        frontend: '前端开发',
        backend: '后端开发',
        database: '数据库',
      },
    },
    education: {
      eyebrow: '05 / 教育背景',
      title: '教育经历',
      subtitle: '银行科技、计算机科学与基础教育阶段的学术历程。',
      durations: {
        'mba-banking-tech': '2026年7月 – 至今',
        'btech-cse': '2021年 – 2025年',
        hsc: '2020年 – 2021年',
        sslc: '2019年 – 2020年',
      },
    },
    certifications: {
      eyebrow: '06 / 证书资质',
      title: '证书与认证',
      subtitle: '已获得的专业课程与语言能力认证。',
      items: {
        'cert-iot': {
          title: 'Introduction to Internet of Things',
          issuer: 'NPTEL Swayam',
        },
        'cert-python-ds': {
          title: 'Python for Data Science',
          issuer: 'NPTEL Swayam',
        },
        'cert-delf-a1': {
          title: 'DELF A1 法语',
          issuer: '已获认证',
        },
      },
    },
    achievements: {
      eyebrow: '07 / 荣誉成就',
      title: '成就与荣誉',
      subtitle: '教学选拔与全国黑客马拉松参赛经历。',
      items: {
        'kv-jipmer': {
          title: '合同制教师 – KV JIPMER Campus',
          meta: '2026年3月 · Pondicherry',
          description: '入选担任计算机指导教师。',
        },
        sih: {
          title: 'Smart India Hackathon',
          meta: '2023 – 2024',
          description: '作为提名代表参与竞赛。',
        },
      },
    },
    languages: {
      eyebrow: '08 / 语言能力',
      title: '语言能力',
      subtitle: '口语与书面语言掌握情况。',
      items: [
        { language: '泰米尔语', proficiency: '母语' },
        { language: '英语', proficiency: '中级' },
        { language: '法语', proficiency: '中级（DELF A1 认证）' },
        { language: '日语', proficiency: '初级' },
      ],
    },
    contact: {
      eyebrow: '09 / 联系我',
      title: '联系方式',
      subtitle: '欢迎通过 LinkedIn、GitHub 或电子邮件与我联系。',
      labels: {
        linkedin: 'LinkedIn',
        github: 'GitHub',
        email: '电子邮箱',
      },
    },
  },
}

export function getTranslatedPortfolio(langCode = 'en') {
  const t = TRANSLATIONS[langCode] || TRANSLATIONS.en

  return {
    ui: t.ui,
    siteMeta: SITE_META,
    navLinks: NAV_LINKS.map((link) => ({
      ...link,
      label: t.nav[link.id] || link.label,
    })),
    hero: {
      ...HERO_DATA,
      ...t.hero,
    },
    about: {
      ...ABOUT_DATA,
      ...t.about,
    },
    experience: {
      ...EXPERIENCE_DATA,
      eyebrow: t.experience.eyebrow,
      title: t.experience.title,
      subtitle: t.experience.subtitle,
      items: EXPERIENCE_DATA.items.map((item) => ({
        ...item,
        ...(t.experience.items[item.id] || {}),
      })),
    },
    projects: {
      ...PROJECTS_DATA,
      eyebrow: t.projects.eyebrow,
      title: t.projects.title,
      subtitle: t.projects.subtitle,
      items: PROJECTS_DATA.items.map((item) => ({
        ...item,
        ...(t.projects.items[item.id] || {}),
      })),
    },
    skills: {
      ...SKILLS_DATA,
      eyebrow: t.skills.eyebrow,
      title: t.skills.title,
      subtitle: t.skills.subtitle,
      categories: SKILLS_DATA.categories.map((cat) => ({
        ...cat,
        title: t.skills.categories[cat.id] || cat.title,
      })),
    },
    education: {
      ...EDUCATION_DATA,
      eyebrow: t.education.eyebrow,
      title: t.education.title,
      subtitle: t.education.subtitle,
      items: EDUCATION_DATA.items.map((item) => ({
        ...item,
        duration: t.education.durations[item.id] || item.duration,
      })),
    },
    certifications: {
      ...CERTIFICATIONS_DATA,
      eyebrow: t.certifications.eyebrow,
      title: t.certifications.title,
      subtitle: t.certifications.subtitle,
      items: CERTIFICATIONS_DATA.items.map((item) => ({
        ...item,
        ...(t.certifications.items[item.id] || {}),
      })),
    },
    achievements: {
      ...ACHIEVEMENTS_DATA,
      eyebrow: t.achievements.eyebrow,
      title: t.achievements.title,
      subtitle: t.achievements.subtitle,
      items: ACHIEVEMENTS_DATA.items.map((item) => ({
        ...item,
        ...(t.achievements.items[item.id] || {}),
      })),
    },
    languages: {
      ...LANGUAGES_DATA,
      eyebrow: t.languages.eyebrow,
      title: t.languages.title,
      subtitle: t.languages.subtitle,
      items: t.languages.items,
    },
    extraSections: EXTRA_SECTIONS,
    contact: {
      ...CONTACT_DATA,
      eyebrow: t.contact.eyebrow,
      title: t.contact.title,
      subtitle: t.contact.subtitle,
      channels: CONTACT_DATA.channels.map((ch) => ({
        ...ch,
        label: t.contact.labels[ch.id] || ch.label,
      })),
    },
  }
}
