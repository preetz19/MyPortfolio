export const SITE_META = {
  brand: 'Preethi V',
  shortMark: 'PV',
  location: 'Puducherry',
  copyright: 'Preethi V',
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export const HERO_DATA = {
  eyebrow: 'Puducherry // Full Stack Developer',
  name: 'Preethi V',
  title: 'Full Stack Developer · MBA Banking Technology Student',
  intro:
    'B.Tech Computer Science and Engineering graduate and current MBA Banking Technology student at Pondicherry University, combining full stack software development experience with technology-driven problem solving.',
}

export const ABOUT_DATA = {
  eyebrow: '01 / About',
  title: 'Background & profile',
  subtitle:
    'Bridging software engineering fundamentals with banking technology.',
  paragraphs: [
    'I am Preethi V, a B.Tech Computer Science and Engineering graduate from Puducherry currently pursuing an MBA in Banking Technology at Pondicherry University.',
    'With hands-on software development experience across frontend and backend stacks, I focus on building structured, reliable web applications while expanding my domain knowledge in modern banking and financial technology systems.',
  ],
  quickFacts: [
    { label: 'Name', value: 'Preethi V' },
    { label: 'Location', value: 'Puducherry' },
    { label: 'Role', value: 'Full Stack Developer' },
    { label: 'Current Study', value: 'MBA Banking Technology' },
  ],
  highlights: [
    {
      label: 'Engineering',
      value: 'B.Tech in Computer Science & Engineering',
    },
    {
      label: 'Postgraduate',
      value: 'MBA Banking Technology at Pondicherry University',
    },
    {
      label: 'Development',
      value: 'Full stack coding, debugging & implementation',
    },
  ],
}

export const EXPERIENCE_DATA = {
  eyebrow: '02 / Experience',
  title: 'Professional experience',
  subtitle: 'Software development roles across completed industry engagements.',
  items: [
    {
      id: 'digicherry',
      company: 'Digicherry',
      designation: 'Software Developer',
      location: 'Pondicherry',
      duration: 'March 2026 – July 2026',
      status: 'Completed',
      description:
        'Worked as a Software Developer at Digicherry, gaining practical experience in software development, coding, debugging and real-time project implementation.',
    },
    {
      id: 'greens-technologies',
      company: 'Greens Technologies',
      designation: 'Java Full Stack Developer',
      location: 'Tambaram, Chennai',
      duration: '2025 – 2026',
      status: 'Completed',
      description:
        'Gained experience in Java Full Stack Development, working with frontend and backend development technologies.',
    },
  ],
}

export const SKILLS_DATA = {
  eyebrow: '03 / Skills',
  title: 'Technical skills',
  subtitle: 'Core technologies organized across frontend, backend, and database layers.',
  categories: [
    {
      id: 'frontend',
      title: 'Frontend Development',
      items: [
        { name: 'HTML', icon: 'FileCode2' },
        { name: 'CSS', icon: 'Palette' },
        { name: 'JavaScript', icon: 'Braces' },
        { name: 'React.js', icon: 'Atom' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend Development',
      items: [
        { name: 'Java', icon: 'Coffee' },
        { name: '.NET', icon: 'Boxes' },
        { name: 'ASP.NET', icon: 'Server' },
        { name: 'ASP.NET Core', icon: 'Cpu' },
        { name: 'Entity Framework', icon: 'Layers' },
      ],
    },
    {
      id: 'database',
      title: 'Database',
      items: [
        { name: 'MySQL', icon: 'Database' },
        { name: 'Oracle', icon: 'HardDrive' },
      ],
    },
  ],
}

export const PROJECTS_DATA = {
  eyebrow: '04 / Projects',
  title: 'Selected projects',
  subtitle: 'Academic and industry projects built across web and mobile stacks.',
  items: [
    {
      id: 'leave-management-crm',
      title: 'Leave Management CRM',
      meta: 'Digicherry, Pondicherry · 2026',
      description:
        'Developed a Leave Management CRM application to streamline employee leave requests, approvals and attendance management.',
      features: [
        'Role-based login',
        'Leave tracking',
        'Dashboard management',
        'Secure database integration',
      ],
      imageKey: 'projectOne',
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
        'React.js',
        'ASP.NET Core',
        'Entity Framework',
        'SQL Server',
      ],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'smart-attendance',
      title: 'Smart Attendance Management System',
      meta: '2024 – 2025',
      description:
        'Developed an AR/VR-integrated mobile student attendance system for real-time, secure and automated attendance tracking.',
      features: [],
      imageKey: 'projectTwo',
      technologies: ['Unity', 'Firebase', 'OpenCV'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'weather-application',
      title: 'Weather Application',
      meta: '2024 – 2025',
      description: 'Developed a weather application website.',
      features: [],
      imageKey: 'projectThree',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'storybuddy',
      title: 'StoryBuddy',
      category: 'AI / EdTech',
      event: 'PromptWars – Build with AI Hackathon',
      venue: 'Pondicherry University',
      duration: '8-hour hackathon',
      badge: 'Top 50 / 150 Participants',
      recognition:
        'Top 50 among 150 participants — PromptWars – Build with AI Hackathon, Pondicherry University (8-hour hackathon)',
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
      imageKey: 'storyBuddy',
      technologies: [],
      githubLabel: 'GitHub Repository',
      githubUrl: 'https://github.com/preety1911/TaleForge-',
      liveUrl: 'https://keen-gumdrop-1e638d.netlify.app/',
    },
  ],
}

export const EDUCATION_DATA = {
  eyebrow: '05 / Education',
  title: 'Education',
  subtitle: 'Academic milestones in banking technology, computer science, and schooling.',
  items: [
    {
      id: 'mba-banking-tech',
      degree: 'MBA Banking Technology',
      institution: 'Pondicherry University',
      duration: 'July 2026 – Present',
      score: '',
    },
    {
      id: 'btech-cse',
      degree: 'B.Tech Computer Science and Engineering',
      institution: 'Sri Manakula Vinayagar Engineering College',
      duration: '2021 – 2025',
      score: '',
    },
    {
      id: 'hsc',
      degree: 'HSC',
      institution: 'St. Patrick Matric Hr. Sec. School',
      duration: '2020 – 2021',
      score: '91%',
    },
    {
      id: 'sslc',
      degree: 'SSLC',
      institution: 'St. Patrick Matric Hr. Sec. School',
      duration: '2019 – 2020',
      score: '91%',
    },
  ],
}

export const CERTIFICATIONS_DATA = {
  eyebrow: '06 / Certifications',
  title: 'Certifications',
  subtitle: 'Verified coursework and language proficiency certifications.',
  items: [
    {
      id: 'cert-iot',
      title: 'Introduction to Internet of Things',
      issuer: 'NPTEL Swayam',
    },
    {
      id: 'cert-python-ds',
      title: 'Python for Data Science',
      issuer: 'NPTEL Swayam',
    },
    {
      id: 'cert-delf-a1',
      title: 'DELF A1 French',
      issuer: 'Certified',
    },
  ],
}

export const ACHIEVEMENTS_DATA = {
  eyebrow: '07 / Achievements',
  title: 'Achievements',
  subtitle: 'Teaching selection and national hackathon participation.',
  items: [
    {
      id: 'kv-jipmer',
      title: 'Contractual Teacher – KV JIPMER Campus',
      meta: 'March 2026 · Pondicherry',
      description: 'Selected as a Computer Instructor.',
    },
    {
      id: 'sih',
      title: 'Smart India Hackathon',
      meta: '2023 – 2024',
      description: 'Participated as a Nominee.',
    },
  ],
}

export const LANGUAGES_DATA = {
  eyebrow: '08 / Languages',
  title: 'Languages',
  subtitle: 'Spoken and written language proficiency.',
  items: [
    { language: 'Tamil', proficiency: 'Native' },
    { language: 'English', proficiency: 'Intermediate' },
    { language: 'French', proficiency: 'Intermediate (DELF A1 certified)' },
    { language: 'Japanese', proficiency: 'Beginner' },
  ],
}

/**
 * Add any future sections here and they will automatically render
 * on the portfolio website and appear in the generated PDF resume.
 *
 * Example item shape:
 * {
 *   id: 'publications',
 *   eyebrow: '09 / Publications',
 *   title: 'Publications',
 *   subtitle: 'Research articles and papers.',
 *   items: [{ title: 'Paper Title', meta: '2026', description: 'Short summary', bullets: [], tags: [] }],
 * }
 */
export const EXTRA_SECTIONS = []

export const CONTACT_DATA = {
  eyebrow: '09 / Contact',
  title: 'Contact',
  subtitle: 'Connect with me via LinkedIn, GitHub, or Email.',
  channels: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      display: 'in/preethi-venoucobal-10694b258',
      icon: 'Linkedin',
      url: 'https://www.linkedin.com/in/preethi-venoucobal-10694b258/',
    },
    {
      id: 'github',
      label: 'GitHub',
      display: 'github.com/preetz19',
      icon: 'Github',
      url: 'https://github.com/preetz19',
    },
    {
      id: 'email',
      label: 'Email',
      display: 'preethivenouwork@gmail.com',
      icon: 'Mail',
      url: 'preethivenouwork@gmail.com',
    },
  ],
}

export const PORTFOLIO_DATA = {
  siteMeta: SITE_META,
  hero: HERO_DATA,
  about: ABOUT_DATA,
  experience: EXPERIENCE_DATA,
  skills: SKILLS_DATA,
  projects: PROJECTS_DATA,
  education: EDUCATION_DATA,
  certifications: CERTIFICATIONS_DATA,
  achievements: ACHIEVEMENTS_DATA,
  languages: LANGUAGES_DATA,
  extraSections: EXTRA_SECTIONS,
}
