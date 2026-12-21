/**
 * ============================================
 * PAGE CONTENT DATA
 * ============================================
 * All structured content for pages lives here.
 * Edit these arrays/objects to customize the template content.
 *
 * Replace placeholder images in src/assets/ with your own.
 */

export const site = {
  url: 'https://staydefault.github.io',
  meta: {
    title: 'Jingkun Qian | AI and Computer Science',
    description:
      'Projects by Jingkun Qian, an Artificial Intelligence and Computer Science student at the University of Edinburgh.',
  },
  hero: {
    name: 'Jingkun Qian',
    role: 'AI and Computer Science student',
    tagline: 'I build AI tools for learning, simulate robot manipulation and analyse migration patterns.',
    contact: 'University of Edinburgh · Expected graduation May 2028',
    avatarSrc: '/favicon.svg',
    avatarAlt: 'Portfolio icon',
  },
  about: {
    paragraphs: [
      'I’m studying for a BSc (Hons) in Artificial Intelligence and Computer Science at the University of Edinburgh. My coursework includes linear algebra, object-oriented programming and reasoning with agents.',
      'Before starting at Edinburgh in 2024, I studied at Beijing National Day School, earning A* grades in Mathematics, Further Mathematics and Computer Science at A-level.',
    ],
  },
  experiences: [
    {
      period: 'Jun – Sep 2026',
      title: 'Undergraduate Research Intern',
      company: 'Westlake University, School of Engineering',
      summary: 'I worked on aerial and robotic manipulation, from simulating flexible objects to estimating the force a robot applies.',
      highlights: [
        'Simulated deformable plastic bags and varied scenes to collect training data for vision-language-action models.',
        'Calibrated force estimates from motor currents against force gauge measurements.',
        'Built an RViz tool that lets researchers drag a calibration point to trigger motion replanning in ROS 2.',
      ],
      tech: ['NVIDIA Isaac Sim', 'ROS 2', 'RViz'],
    },
  ],
  featuredProjects: [
    {
      title: 'DysCover',
      period: 'TeachAThon 2026',
      summary: 'Our three-person team built a voice-based tutor for students with dyslexia. As students explain a topic aloud, the tutor checks their explanation and builds a concept map.',
      solution: 'I built most of the backend, including document scanning and voice processing. The tutor only adds a concept if it can cite a passage from the source material.',
      impact: 'DysCover placed third among 18 entries at TeachAThon.',
      image: '' as string,
      imageAlt: '',
      techCategories: [
        { category: 'Backend', items: ['Python', 'FastAPI', 'OpenAI API', 'SQLite'] },
        { category: 'Interface', items: ['React', 'TypeScript'] },
      ],
    },
    {
      title: 'Mapping migration patterns',
      period: '',
      summary: 'I studied how migration varied across birth cohorts, fields of work and gender using records of more than 165,000 notable people from Wikipedia and Wikidata.',
      solution: 'I cleaned the records, mapped movements and fitted logistic regression models that also accounted for notability.',
      impact: 'I reported odds ratios with confidence intervals and tested how sensitive the results were to modelling choices.',
      image: '' as string,
      imageAlt: '',
      techCategories: [
        { category: 'Analysis', items: ['Python', 'Geospatial analysis', 'Logistic regression'] },
      ],
    },
  ],
  projectArchivePage: {
    title: 'All projects',
    description: 'Jingkun Qian’s projects in accessible learning, AI reasoning and migration research.',
    intro: 'Three projects spanning accessible learning, chess analysis and migration research.',
  },
  projectArchive: [
    { date: '2026', project: 'DysCover', role: 'Backend developer', techStack: 'Python, FastAPI, OpenAI API, SQLite' },
    { date: '—', project: 'Chess analysis with Gemini and Stockfish', role: 'System developer', techStack: 'Python, Gemini, Stockfish' },
    { date: '—', project: 'Mapping migration patterns', role: 'Data analyst', techStack: 'Python, logistic regression' },
  ],
  contact: {
    github: 'https://github.com/StayDefault',
    linkedin: 'https://www.linkedin.com/in/jingkun-qian',
  },
} as const;

export type ProjectArchiveRow = (typeof site.projectArchive)[number];
export type FeaturedProject = (typeof site.featuredProjects)[number];
