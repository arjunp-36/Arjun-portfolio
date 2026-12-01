// ============================================================
//  data.js  –  All portfolio content lives here.
//  Edit this file to update your portfolio without touching UI.
// ============================================================

const DATA = {
  personal: {
    name: 'Arjun P',
    firstName: 'Arjun',
    title: 'Computer Science Engineer',
    tagline: "Building tomorrow's web, one line at a time.",
    bio: "I'm a Computer Science and Engineering student at PES Institute of Technology and Management, Shivamogga, passionate about building meaningful digital experiences. I love blending clean code with creative design to create things that make an impact.",
    bioExtended: "Currently pursuing my B.E. in Computer Science & Engineering under Visvesvaraya Technological University (VTU), I enjoy working on web development projects and exploring emerging technologies. When I'm not coding, I'm learning new tools and working on community-focused projects.",
    location: 'Shivamogga, Karnataka, India',
    email: 'arjunsrb36@gmail.com',
    github: 'https://github.com/arjunp-36',
    linkedin: '',        // add your LinkedIn URL if you have one

    // Google Drive resume — File ID: 1uVJ_NwvVGQ68RL58gcwIJuez775vFQ8s
    resumeViewUrl:     'https://drive.google.com/file/d/1uVJ_NwvVGQ68RL58gcwIJuez775vFQ8s/preview',
    resumeDownloadUrl: 'https://drive.google.com/uc?export=download&id=1uVJ_NwvVGQ68RL58gcwIJuez775vFQ8s',
    resumeFilename:    'Arjun_P_Resume.pdf',
    available: true,
  },

  skills: [
    {
      category: 'Programming',
      gradient: 'linear-gradient(135deg,#8B5CF6,#3B82F6)',
      color: '#8B5CF6',
      items: [
        { name: 'C',      icon: '⚙️', level: 75 },
        { name: 'Python', icon: '🐍', level: 70 },
      ],
    },
    {
      category: 'Web Development',
      gradient: 'linear-gradient(135deg,#3B82F6,#22D3EE)',
      color: '#22D3EE',
      items: [
        { name: 'HTML', icon: '🌐', level: 85 },
        { name: 'CSS',  icon: '🎨', level: 80 },
      ],
    },
    {
      category: 'Tools',
      gradient: 'linear-gradient(135deg,#34D399,#22D3EE)',
      color: '#34D399',
      items: [
        { name: 'VS Code', icon: '💻', level: 90 },
        { name: 'GitHub',  icon: '🐙', level: 72 },
      ],
    },
  ],

  projects: [
    {
      id: 1,
      title: 'NGO Community Portal',
      type: 'Web Application',
      description: 'A team-developed NGO website designed to support community activities and donation management. Built to help the organisation reach more people and streamline volunteer coordination.',
      technologies: ['HTML', 'CSS', 'Python'],
      liveUrl: 'https://ngoportal.pythonanywhere.com',
      githubUrl: null,
      gradient: 'linear-gradient(135deg,#8B5CF6 0%,#3B82F6 100%)',
      accent: '#8B5CF6',
    },
    {
      id: 2,
      title: 'Automatic Street Light Using Solar Panel',
      type: 'Embedded System',
      description: 'An automatic street lighting system that switches lights ON and OFF according to surrounding light conditions using an LDR sensor, eliminating manual intervention and saving energy.',
      technologies: ['Arduino', 'LDR Sensor', 'Solar Panel'],
      liveUrl: null,
      githubUrl: null,
      gradient: 'linear-gradient(135deg,#FACC15 0%,#FF9F43 100%)',
      accent: '#FF9F43',
    },
  ],

  education: [
    {
      degree: 'Bachelor of Engineering — Computer Science and Engineering',
      institution: 'PES Institute of Technology and Management',
      location: 'Shivamogga, Karnataka',
      university: 'Visvesvaraya Technological University (VTU)',
      cgpa: '8.3 / 10',
      cgpaPct: 83,
      startYear: 2025,
      endYear: 2029,
      status: 'Ongoing',
      highlights: ['Core CS curriculum', 'VTU affiliated', 'Software development focus'],
      gradient: 'linear-gradient(135deg,#8B5CF6,#3B82F6)',
    },
  ],

  certifications: [
    {
      title: 'Introduction to AI and Applications',
      issuer: 'Simplilearn',
      date: '2024',
      icon: '🤖',
      skills: ['Artificial Intelligence', 'Machine Learning Basics', 'AI Applications'],
      gradient: 'linear-gradient(135deg,#22D3EE,#8B5CF6)',
      accent: '#22D3EE',
      credentialUrl: null,
    },
  ],
};
