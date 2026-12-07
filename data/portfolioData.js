module.exports = {
  team: {
    name: "NebriDevs",
    tagline: "Equipo de Desarrollo Web Full-Stack",
    description: "Somos 4 desarrolladores creando aplicaciones web modernas y escalables.",
    email: "equipo@nebridev.dev",
    github: "https://github.com/nebridevs",
    sharedProjects: [
      {
        title: "VS Code Portfolio",
        stack: ["Node.js", "Express", "Handlebars", "MySQL"],
        description: "Descripción del primer proyecto desarrollado por los 4 integrantes.",
        repo: "https://github.com/nebridevs/proyecto-1"
      },
      {
        title: "NebriPop",
        stack: ["HTML5", "CSS3", "JavaScript"],
        description: "Descripción del segundo proyecto colaborativo del equipo.",
        repo: "https://github.com/nebridevs/proyecto-2"
      }
    ]
  },
  members: [
    {
      slug: "Moises-Pacheco",
      folderName: "01-Moises-Pacheco",
      name: "Moises Pacheco",
      role: "Full-Stack Developer",
      bio: "Descripción personal, formación y objetivos profesionales de Moises.",
      photo: "/imgs/Moises.jpg",
      skills: ["Node.js", "Express", "MySQL", "Git"],
      cvUrl: "/docs/cv-1.pdf",
      experience: ["2024 - Actualidad: Desarrollador Web"],
      projects: [
        { name: "API REST Express", tech: "Node + MySQL", desc: "Servicio backend con autenticación." }
      ]
    },
    {
      slug: "Aitor-Barros",
      folderName: "02-Aitor-Barros",
      name: "Aitor Barros",
      role: "Frontend Developer",
      bio: "Descripción personal, formación y objetivos profesionales de Aitor.",
      photo: "/imgs/Aitor.jpg",
      skills: ["HTML5", "CSS3", "React", "UI/UX"],
      cvUrl: "/docs/cv-2.pdf",
      experience: ["2024 - Actualidad: Diseñador y Desarrollador Frontend"],
      projects: [
        { name: "Interfaz Web Responsive", tech: "HTML + CSS", desc: "Maquetación moderna." }
      ]
    },
    {
      slug: "Hugo-Valdegrama",
      folderName: "03-Hugo-Valdegrama",
      name: "Hugo Valdegrama",
      role: "Full-Stack Developer",
      bio: "Descripción personal, formación y objetivos profesionales de Hugo.",
      photo: "/imgs/Hugo.jpg",
      skills: ["Java", "Spring Boot", "JavaScript", "SQL"],
      cvUrl: "/docs/cv-3.pdf",
      experience: ["2024 - Actualidad: Desarrollador Full-Stack"],
      projects: [
        { name: "Gestor de Tareas", tech: "Java + MySQL", desc: "Aplicación web completa." }
      ]
    },
    {
      slug: "Miguel-Bolonio",
      folderName: "04-Miguel-Bolonio",
      name: "Miguel Bolonio",
      role: "DevOps & Database",
      bio: "Descripción personal, formación y objetivos profesionales de Miguel.",
      photo: "/imgs/Bolonio.jpg",
      skills: ["Linux", "Docker", "MySQL", "GitHub"],
      cvUrl: "/docs/cv-4.pdf",
      experience: ["2024 - Actualidad: Administrador de Sistemas y BD"],
      projects: [
        { name: "Despliegue Automatizado", tech: "Linux + Nginx", desc: "Configuración de servidor." }
      ]
    }
  ]
};