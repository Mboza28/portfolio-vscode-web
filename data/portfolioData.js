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
    name: "M2AH",
    tagline: "Equipo de Desarrollo Web Full-Stack",
    description: "Somos 4 desarrolladores creando aplicaciones web modernas y escalables.",
    email: "equipo@nebridev.dev",
    github: "https://github.com/nebridevs",
    sharedProjects: [
      {
        title: "VS Code Portfolio",
        stack: ["Node.js", "Express", "Handlebars", "MySQL"],
        description: "Portfolio de equipo desarrollado con HTML5, CSS y Handelbars.",
        repo: "https://github.com/Mboza28/portfolio-vscode-web"
      },
      {
        title: "NebriPop",
        stack: ["Node.js", "Express", "MySQL", "Sequelize", "React"],
        description: "Aplicación de compra / venta de artículos de segunda mano. Proyecto completo con Back y front, " +
        "donde hemos creado una base de datos con Sequalized, la cual está integrada con con el backend a través de Node y "+
        "conectada al front, el cual está creado con React.",
        repo: "https://github.com/Mboza28/nebripop"
      }
    ]
  },

  members: [
    {
      slug: "Moises-Pacheco",
      folderName: "01-Moises-Pacheco",
      name: "Moisés Pacheco",
      role: "DevOps & Database",
      headline: "· Desarrollador de Software ·",
      bio: "Descripción personal, formación y objetivos profesionales de Miguel.",
      photo: "/imgs/Moises.jpg",
      cvUrl: "/docs/cv-moises.pdf",
      intro:
        "¡Hola! Soy Moisés desarollador de software con un fuerte interés en la programación gráfica 3D. " +
        "Orientado en la optimización para desarollar software de alto rendimiento.",
      about: [
        "Actualmente profundizando en C, C++ y hardware para desarrollar software de alto rendimiento. " +
        "Gracias al 3D he aprendido a pensar en el flujo completo de un proyecto, y optimizar el consumo de memoria."
      ],
      education: [
        {
          title: "Desarrollo web (DAW)",
          description: "Instituo Nebrija de Formación Profesional | Madrid | Septiembre 2025 - Junio 2027"
        }
    ],
      skills: ["HTML5", "CSS3", "JavaScript", "Typescript", "GitHub", "Node.js", "React", "Affinity", "C++", "C", "Three.js", "OpenGl", "GLSL", "Blender"],
      projects: [
        {
          name: "Previsualizador de autos 3D",
          description: "Aplicación web pensada para que las empresas puedan previsualizar y modificar modelos de autos en 3D.",
          stack: ["HTML5", "CSS3", "Typescript", "JSON", "Threejs", "GLSL", "Blender"],
          repo: "https://github.com/moises-pacheco/previsualizador-de-autos-3D"
        },
        {
          name: "Sistema solar",
          description: "Aplicación 3D que muestra los planetas del sistema solar orbitando en tiempo real, cada uno con su nombre y color.",
          stack: ["Three.js", "Typescript", "HTML5", "CSS3"],
          repo: "https://github.com/moises-pacheco/sistema-solar"
        },
         {
          name: "Casa embrujada",
          description: "Entorno 3D construido únicamente con las geometrías de Three.js. Trabajé el posicionamiento de las geometrías, el uso de shaders y colores.",
          stack: ["Three.js", "Typescript", "HTML5", "CSS3"],
          repo: "https://github.com/moises-pacheco/casa-embrujada"
         }, 
         {
          name: "Never Stop",
          description: "Minijuego inspirado en el 'Laberinto del exorcista'.",
          stack: ["Typescript", "HTML5", "CSS3"],
          repo: "https://github.com/moises-pacheco/Never-Stop"
         }
      ]
    },
    {
      slug: "Miguel-Bolonio",
      folderName: "04-Miguel-Bolonio",
      name: "Miguel Bolonio",
      role: "DevOps, Backend Developer, Data Analyst",
      headline: "Desarrollador Web Junior en formación",
      bio: "Descripción personal, formación y objetivos profesionales de Miguel.",
      photo: "/imgs/Bolonio.jpg",
      cvUrl: "/docs/cv-bolonio.pdf",
      intro:
        "Soy Miguel, desarrollador de aplicaciones web junior con ganas de aprender y de contribuir en proyectos reales. " +
        "Con vocación hacia el desarrollo backend, bases de datos y arquitectura. Atesoro más de cinco años de experiencia " +
        "previa en el sector electrónico y estoy acostumbrado a trabajar con control de versiones en Git, estructurar " +
        "aplicaciones de forma modular y colaborar en equipo.",
      about: [
        "Me oriento especialmente hacia el desarrollo backend, las bases de datos, el manejo de los mismos mediante las " + 
        "consultas y el análisis, aunque también me desenvuelvo en frontend y cuento con base en React y Vue. " + 
        "Me gusta entender cómo funciona cada pieza desde los fundamentos antes de dar un problema por resuelto, " + 
        "aplicando un enfoque metódico de diagnóstico y depuración heredado de mi etapa en electrónica."
      ],
      education: [
        {
          title: "Grado Superior en Desarrollo de Aplicaciones Web (DAW)",
          description: "Desarrollo de aplicaciones web full-stack, arquitectura backend, acceso a datos, APIs y " + 
          "frameworks frontend modernos, complementado con proyectos propios y práctica continua."
        },
        {
          title: "Técnico Superior en Electrónica",
          description: "Cuento con más de 5 años de trayectoria en el sector. " + 
          "Diagnóstico y reparación de hardware y equipos electrónicos, soporte técnico especializado, gestión operativa " + 
          "y resolución sistemática de incidencias bajo presión."
        }
      ],
      experience: [
        { 
          period: "2022 - 2025", 
          description: "Soporte técnico avanzado (Nivel 3) ofreciendo asistencia a red de distribuidores, talleres y usuarios" + 
            " finales, resolviendo incidencias complejas de equipos de radiofrecuencia. Gestión integral de logística y control" + 
            " de bases de datos de stock a través de software Factusol. Desarrollo, diagnóstico, reparación electrónica " + 
            "y ensamblaje de módulos integrados.", 
          company:"Adartia Servicios SL", 
          position: "Técnico de Operaciones y Soporte Especializado" 
        },
        { 
          period: "2021 - 2022", 
          description: "Reparación a nivel de componentes (soldadura SMD), supervisión y control de calidad de equipos de " + 
          "telecomunicaciones críticos de cuerpos de seguridad del Estado. Montaje y puesta en marcha de equipos bajo altos " + 
          "estándares industriales.", 
          company:"Airbus", 
          position: "Técnico Industrial en Electrónica"
        },
        { 
          period: "2018 - 2020", 
          description: "Reparación, puesta a punto y montaje de equipos de radiofrecuencia, telecomunicaciones y telefonía IP (Cisco, Ericsson, Aastra)", 
          company:"Denelec (Cliente Telefónica)", 
          position: "Técnico Industrial en Electrónica"
        },
        { 
          period: "2018 - 2018", 
          description: "Instalación, reparación (niveles 2 y 3) y testeo de control de calidad final en equipos móviles.", 
          company:"Zelenza", 
          position: "Técnico Industrial en Electrónica"
        }
      ],
      skills: ["Node.js","Express","Spring Boot","Java","Fastify","React","Vue","JavaScript","BootStrap","Git","Docker","HTML5", "CSS3"],
      projects: [
        {
          name: "Turrotel",
          description: " Desarrollo full-stack de una aplicación para la reserva de habitaciones de hotel. " + 
          "Implementación de lógica de backend para la búsqueda de disponibilidad, agrupación de habitaciones " + 
          "y persistencia en bases de datos relacionales.",
          stack: ["Java","Spring Boot","JPA","MySQL","JavaScript"],
          repo: "https://github.com/Mboza28/Proyecto-reservas-hotel"
        },
        {
          name: "Gestor de Tareas (To-Do List)",
          description: "Plataforma de gestión con arquitectura cliente-servidor. Implementación de creación de tareas, " + 
          "asignación de fechas límite y manipulación avanzada del DOM en el lado del cliente.",
          stack: ["JavaScript","Spring Boot","MySQL"],
          repo: "https://github.com/Mboza28/bolo-do-app"
        },
        {
          name: "Trivial Web Game",
          description: "Desarrollo de una aplicación web responsiva que consume datos de forma asíncrona desde una API " + 
          "externa para el renderizado dinámico de información.",
          stack: ["JavaScript","API REST"],
          repo: "https://github.com/Gondogan/Trivial_Halloween"
        },
        {
          name: "Universo Naruto",
          description: "Creación de un juego de preguntas interactivo con peticiones asíncronas a una API externa, " + 
          "renderizado aleatorio de opciones de respuesta y gestión de temporizadores.",
          stack: ["HTML","CSS","JavaScript","API REST"],
          repo: "https://github.com/Mboza28/Proyecto-web-naruto"
        },
      ],
      links: [{label: "Perfil de LinkedIn", url: "https://www.linkedin.com/in/miguelbolonio/"}]
    },
    {
      slug: "Aitor-Barros",
      folderName: "02-Aitor-Barros",
      name: "Aitor Barros",
      role: "Diseñador & Desarrollador Frontend",
      headline: "Desarrollador Web Junior en formación || Técnico en animaciones 3D, juegos y entornos interactivos || Docente",
      bio: "Tengo muchos caminos, por eso de vez en cuando me desvio. No tengo una sola cosa que me guste. Se de todo y a la vez de nada",
      photo: "/imgs/Aitor.jpg",
      cvUrl: "/docs/cv-aitor.pdf",
      intro:
        "Hola! Soy Aitor Barros. Soy un muchacho curioso que le encanta explorar nuevos campos. Por eso tengo muchos titulos de muchas cosas. No importa donde uno se pueda llegar a encontrar, lo importante es que, estes donde estes trabjando o estudiando, lo hagas lo mejor que puedas, le pongas ilusion, y llegues a dejar algo de huella en este mundo (Lo se, muy bonito todo, ¿no?).",
      about: [
        " Empece diseñando entornos creativos, y ahora estoy aprendiendo varios lenguajes y frameworks." +
        "Junto a la comunicacion pedagogica, me gustaria experimentar con proyectos donde poder aplicar todo lo aprendido. " +
        "Tengo mucho interes en Python, Inteligencia Artificial y el Lenguaje de Procesamiento Natural." +
        "Le he ido cogiendo el gusto al codigo porque es como un puzzle con distintos puntos de vista, puedes abordarlo de muchas formas."

      ],
      education: [
        {
          title: "Desarrollo de Aplicaciones Web (DAW)",
          period: "2025 - actual",
          description: "Aprendizaje continuo con documentación, tutoriales y pequeños proyectos propios."
        },
        {
          title: "HND Creative Media production & TS en Animaciones 3D, juegos y entornos interactivos",
          period: "2019 - 2021",
          description: "Desarrollo de contenido animado y gráfico mediante herramientas de dibujo conceptual, modelado, animado, texturizado y prototipado."
        }
      ],
      experience: [
        { period: "Marzo 2026 - Actualidad", position: "Docente" },
        { period: "Enero 2025 - Febrero 2026", position: "Docente de talleres tecnológicos" },
        { period: "Junio 2025 - Julio 2025", position: "Coordinador de ocio y tiempo libre" },
        { period: "Junio 2024 - Julio 2024", position: "Coordinador de ocio y tiempo libre" },
        { period: "Diciembre 2021 - Mayo 2023", position: "Educador Ambiental" },
        { period: "Abril 2021 - Noviembre 2021", position: "Editor de video y Modelador 3D" },
        

      ],
      skills: ["HTML5", "CSS3", "JavaScript", "Git (básico)", "GitHub(básico)", "Node.js (básico)", "React (básico)", "Figma (básico)", "Python(básico", "Photoshop(experto)", "Premiere Pro(avanzado)", "After Effects(avanzado)", "Microsoft Office (experto)", "Blender(intermedio)", "ZBrush(avanzado)", "3DSMax(avanzado)"],
      projects: [
        {
          name: "Pictograma",
          description: "Aplicación web interactiva de retos con emojis, la cual consume un archivo JSON" +
          "como base de datos para cargar dinámicamente retos, pistas y respuestas." +
          "Incluye diseño responsive, validación de respuestas en tiempo real mediante" +
          "manejo de eventos y sistema de puntuación basado en temporizador.",
          stack: ["HTML5", "CSS3", "JavaScript"],
          repo: "https://github.com/Thorivio/PictogramaHalloween"
        },
        {
          name: "Juego RPG",
          description:
            "Motor de combate aplicando los principios de la Programación Orientada a Objetos (POO): " +
            "encapsulamiento, herencia y polimorfismo. Gestiona estados de personajes, cálculo de daño " +
            "y turnos entre jugador y enemigos, con control de flujo mediante bucles y estructuras de " +
            "datos para administrar el inventario y las habilidades.",
          stack: ["JavaScript", "React"]
        },
         {
          name: "MIL",
          description:
            "Edicion y postproduccion de video corporativo: " +
            "el video introduce al publico el nuevo proyecto del Ayuntamiento de Madrid " +
            "sobre el nuevo centro de Inteligencia Artificial ",
          stack: ["Cinema 4D", "Adobe Premiere Pro", "Adobe After Effects"],
          repo: "https://www.youtube.com/watch?v=3Xfjqg9rMGg"
        },
        {
          name: "NebriPop",
          description:
            "Desarrollo de un aplicacion de compraventa semejante a Wallapop",
          stack: ["React", "Node.js"],
          repo: "https://github.com/Mboza28/nebripop.git"
        }
      ],
      links: [{label: "Perfil de LinkedIn", url: "https://www.linkedin.com/in/aitor-barros-arcos-a8b0a9150/"}]
    }
    ,
    {
      slug: "Hugo-Valdegrama",
      folderName: "03-Hugo-Valdegrama",
      name: "Hugo Valdegrama",
      role: "Full-stack",
      headline: "Desarrollador Web Junior en formación / Cuidador de animales exóticos / Auxiliar técnico veterinario",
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
        "Entré en este mundo para dar un cambio a mi vida y cuando me quise dar cuenta estaba dentro de una vorágine de bucles " +
        "y funciones que la cual me encanta a la vez que me desespera. Pero este nuevo camino creo que es el indicado para mí, " +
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
      skills: ["HTML5", "CSS3", "JavaScript", "Git (básico)", "GitHub(básico)", "Node.js (básico)", "React (básico)", "Figma (básico)", "Python(básico)"],
      
      projects: [
        {
          name: "Pictograma",
          description: "Aplicación web interactiva de retos con emojis, la cual consume un archivo JSON" +
          "como base de datos para cargar dinámicamente retos, pistas y respuestas." +
          "Incluye diseño responsive, validación de respuestas en tiempo real mediante" +
          "manejo de eventos y sistema de puntuación basado en temporizador.",
          stack: ["HTML5", "CSS3"],
          repo: "https://github.com/Thorivio/PictogramaHalloween"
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
