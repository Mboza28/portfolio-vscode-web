/**
 * Datos del portfolio.
 *
 * Cada integrante comparte la misma forma. Todos los campos de perfil son
 * opcionales: si uno falta o está vacío, la plantilla cada views/<miembro>/bio_<miembro>.handlebars
 * no pinta esa sección.
 *
 *   headline   Subtítulo bajo el nombre (si no hay, se usa role)
 *   intro      Párrafo de presentación
 *   about      [párrafos]                                   → "Sobre mí"
 *   education  [{ title, center, period, description }]     → "Formación"
 *   experience [{ position, company, period, description }] → "Experiencia"
 *   skills     [tecnologías]                                → "Stack técnico"
 *   learning   [{ label, done }]                            → "En progreso"
 *   projects   [{ name, description, stack: [], repo }]     → "Proyectos"
 *   links      [{ label, url }]                             → enlaces externos extra
 */

const sharedAbout = [
  "Persona responsable con gran capacidad de resiliencia y superación. " +
  "Disfruto resolviendo problemas complejos y creando aplicaciones sólidas y escalables."
];

const sharedEducation = [
  { description: "Desarrollador Web full-stack en centro de formacion profesional Nebrija" }
];

const sharedExperienceDescription =
  "Desarrollo de aplicaciones en java, React y JS. Así como un uso fluido de BBDD " +
  "relacional con SQL y creación y consumo de APIS";

module.exports = {
  // Textos de interfaz de las páginas de perfil
  ui: {
    profile: {
      photoAlt: "Foto de",
      about: "Sobre mí",
      education: "Formación",
      experience: "Experiencia",
      skills: "Stack técnico",
      learning: "En progreso",
      projects: "Proyectos",
      links: "Más información",
      repo: "Ver repositorio",
      cv: "Currículum",
      allProjects: "Ver proyectos",
      contact: "Contacto"
    }
  },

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
        description: "Portfolio de equipo desarrollado con HTML5, CSS y Handelbars.",
        repo: "https://github.com/nebridevs/proyecto-1"
      },
      {
        title: "NebriPop",
        stack: ["HTML5", "CSS3", "JavaScript"],
        description: "Aplicación de compra / venta de artículos de segunda mano. Proyecto completo con Back y front, " +
        "donde hemos creado una base de datos con Sequalized, la cual está integrada con con el backend a través de Node y "+
        "conectada al front, el cual está creado con React.",
        repo: "https://github.com/nebridevs/proyecto-2"
      }
    ]
  },

  members: [
    {
      slug: "Moises-Pacheco",
      folderName: "01-Moises-Pacheco",
      name: "Moises Pacheco",
      role: "DevOps & Database",
      headline: "Desarrollador Web Junior en formación",
      bio: "Descripción personal, formación y objetivos profesionales de Miguel.",
      photo: "/imgs/Moises.jpg",
      cvUrl: "/docs/cv-moises.pdf",
      intro:
        "Soy Miguel, desarrollador web junior con ganas de aprender y de contribuir en proyectos reales. " +
        "Me interesa construir interfaces claras, accesibles y bien estructuradas, y estoy acostumbrado " +
        "a trabajar en equipo con Git y revisiones de código.",
      about: [
        "Empecé con HTML y CSS y poco a poco me he ido metiendo en JavaScript y el lado del servidor. " +
        "Ahora mismo estoy en esa etapa de \"sé lo suficiente para empezar y quiero saber por qué funciona\": " +
        "prefiero entender el código que escribo antes que copiar soluciones."
      ],
      education: [
        {
          title: "Desarrollo web (DAW)",
          description: "Aprendizaje continuo con documentación, tutoriales y pequeños proyectos propios."
        }
      ],
      experience: [
        { period: "2024 - Actualidad", position: "Administrador de Sistemas y BD" }
      ],
      skills: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub", "Node.js (básico)", "React (en curso)", "Figma (básico)"],
      projects: [
        {
          name: "Landing page responsive",
          description: "Página de presentación maquetada desde cero, con menú adaptable y buenas prácticas de accesibilidad.",
          stack: ["HTML5", "CSS3"]
        },
        {
          name: "Lista de tareas",
          description: "Aplicación sencilla para practicar eventos, DOM y persistencia en el navegador.",
          stack: ["JavaScript", "localStorage"]
        }
      ]
    },
    {
      slug: "Miguel-Bolonio",
      folderName: "04-Miguel-Bolonio",
      name: "Miguel Bolonio",
      role: "DevOps & Database",
      headline: "Desarrollador Web Junior en formación",
      bio: "Descripción personal, formación y objetivos profesionales de Miguel.",
      photo: "/imgs/Bolonio.jpg",
      cvUrl: "/docs/cv-bolonio.pdf",
      intro:
        "Soy Miguel, desarrollador web junior con ganas de aprender y de contribuir en proyectos reales. " +
        "Me interesa construir interfaces claras, accesibles y bien estructuradas, y estoy acostumbrado " +
        "a trabajar en equipo con Git y revisiones de código.",
      about: [
        "Empecé con HTML y CSS y poco a poco me he ido metiendo en JavaScript y el lado del servidor. " +
        "Ahora mismo estoy en esa etapa de \"sé lo suficiente para empezar y quiero saber por qué funciona\": " +
        "prefiero entender el código que escribo antes que copiar soluciones."
      ],
      education: [
        {
          title: "Desarrollo web (DAW)",
          description: "Aprendizaje continuo con documentación, tutoriales y pequeños proyectos propios."
        }
      ],
      experience: [
        { period: "2024 - Actualidad", position: "Administrador de Sistemas y BD" }
      ],
      skills: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub", "Node.js (básico)", "React (en curso)", "Figma (básico)"],
      projects: [
        {
          name: "Landing page responsive",
          description: "Página de presentación maquetada desde cero, con menú adaptable y buenas prácticas de accesibilidad.",
          stack: ["HTML5", "CSS3"]
        },
        {
          name: "Lista de tareas",
          description: "Aplicación sencilla para practicar eventos, DOM y persistencia en el navegador.",
          stack: ["JavaScript", "localStorage"]
        }
      ]
    },
    {
      slug: "Aitor-Barros",
      folderName: "02-Aitor-Barros",
      name: "Aitor Barros",
      role: "DevOps & Database",
      headline: "Desarrollador Web Junior en formación",
      bio: "Descripción personal, formación y objetivos profesionales de Miguel.",
      photo: "/imgs/Aitor.jpg",
      cvUrl: "/docs/cv-aitor.pdf",
      intro:
        "Soy Miguel, desarrollador web junior con ganas de aprender y de contribuir en proyectos reales. " +
        "Me interesa construir interfaces claras, accesibles y bien estructuradas, y estoy acostumbrado " +
        "a trabajar en equipo con Git y revisiones de código.",
      about: [
        "Empecé con HTML y CSS y poco a poco me he ido metiendo en JavaScript y el lado del servidor. " +
        "Ahora mismo estoy en esa etapa de \"sé lo suficiente para empezar y quiero saber por qué funciona\": " +
        "prefiero entender el código que escribo antes que copiar soluciones."
      ],
      education: [
        {
          title: "Desarrollo web (DAW)",
          description: "Aprendizaje continuo con documentación, tutoriales y pequeños proyectos propios."
        }
      ],
      experience: [
        { period: "2024 - Actualidad", position: "Administrador de Sistemas y BD" }
      ],
      skills: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub", "Node.js (básico)", "React (en curso)", "Figma (básico)"],
      projects: [
        {
          name: "Pictograma",
          description: "Aplicación web interactiva de retos con emojis, la cual consume un archivo JSON" +
          "como base de datos para cargar dinámicamente retos, pistas y respuestas." +
          "Incluye diseño responsive, validación de respuestas en tiempo real mediante" +
          "manejo de eventos y sistema de puntuación basado en temporizador.",
          stack: ["HTML5", "CSS3"]
        },
        {
          name: "Juego RPG",
          description:
            "Motor de combate aplicando los principios de la Programación Orientada a Objetos (POO): " +
            "encapsulamiento, herencia y polimorfismo. Gestiona estados de personajes, cálculo de daño " +
            "y turnos entre jugador y enemigos, con control de flujo mediante bucles y estructuras de " +
            "datos para administrar el inventario y las habilidades.",
          stack: ["Java"]
        }
      ]
    }
    ,
    {
      slug: "Hugo-Valdegrama",
      folderName: "03-Hugo-Valdegrama",
      name: "Hugo Valdegrama",
      role: "Full-stack",
      headline: "Desarrollador Web Junior en formación",
      bio: "Descripción personal, formación y objetivos profesionales de Hugo.",
      photo: "/imgs/Hugo.jpg",
      cvUrl: "/docs/cv-hugo.pdf",
      intro:
        "Desarrollador de Aplicaciones Web Full-Stack con conocimientos para realizar" +
        "todo el ciclo de vida del software (React), con predilección por el Backend (Java," +
        "Java Script, Node.js), pero con conocimientos sólidos para el diseño web (HTML5," +
        "CSS3)."
,
      about: [
        "Entré en este mundo para dar un cambio a mi vida y cuando me quise dar cuenta estaba dentro de una vorágine de bucles" +
        "y funciones que la cual me encanta a la vez que me desespera. Pero este nueve camino creo que es el indicado para mí," +
        "después de mucho sufrir ya no imagino una vida sin código."
      ],
      education: [
        {
          title: "Desarrollo de aplicaciones web (DAW)",
          description: "Aprendizaje continuo con documentación, tutoriales y pequeños proyectos propios."
        }
      ],
      experience: [
        { period: "2025 - Actualidad", position: "Estudiante y contrato de prácticas con Deloitte" }
      ],
      skills: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub", "Node.js (básico)", "React (en curso)", "Figma (básico)"],
      
      projects: [
        {
          name: "Pictograma",
          description: "Aplicación web interactiva de retos con emojis, la cual consume un archivo JSON" +
          "como base de datos para cargar dinámicamente retos, pistas y respuestas." +
          "Incluye diseño responsive, validación de respuestas en tiempo real mediante" +
          "manejo de eventos y sistema de puntuación basado en temporizador.",
          stack: ["HTML5", "CSS3"]
        },
        {
          name: "Juego RPG",
          description:
            "Motor de combate aplicando los principios de la Programación Orientada a Objetos (POO): " +
            "encapsulamiento, herencia y polimorfismo. Gestiona estados de personajes, cálculo de daño " +
            "y turnos entre jugador y enemigos, con control de flujo mediante bucles y estructuras de " +
            "datos para administrar el inventario y las habilidades.",
          stack: ["Java"]
        }
      ]
    }
  ]
};
