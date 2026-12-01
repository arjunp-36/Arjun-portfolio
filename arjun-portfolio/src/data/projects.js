const projects = [
  {
    id: 1,
    title: 'NGO Community Portal',
    description:
      'A team-developed NGO website designed to support community activities and donation management. Built to help the organisation reach more people and streamline volunteer coordination.',
    technologies: ['HTML', 'CSS', 'Python'],
    liveUrl: 'https://ngoportal.pythonanywhere.com',
    githubUrl: null,
    gradient: 'linear-gradient(135deg, #8B5CF6 0%, #3B82F6 100%)',
    accentColor: '#8B5CF6',
    featured: true,
    type: 'Web Application',
  },
  {
    id: 2,
    title: 'Automatic Street Light Using Solar Panel',
    description:
      'An automatic street lighting system that switches lights ON and OFF according to surrounding light conditions using an LDR sensor, eliminating manual intervention and saving energy.',
    technologies: ['Arduino', 'LDR Sensor', 'Solar Panel'],
    liveUrl: null,
    githubUrl: null,
    gradient: 'linear-gradient(135deg, #FACC15 0%, #FF9F43 100%)',
    accentColor: '#FF9F43',
    featured: true,
    type: 'Embedded System',
  },
];

export default projects;
