export const t = {
  /* ── Navbar & Footer nav ── */
  nav: {
    es: ['Inicio', 'Sobre mí', 'Habilidades', 'Experiencia', 'Proyectos', 'Educación', 'Contacto'],
    en: ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'],
  },
  downloadCV: { es: 'Descargar CV', en: 'Download CV' },

  /* ── Hero ── */
  hero: {
    title:       { es: 'Bioingeniero & Desarrollador de Software', en: 'Bioengineer & Software Developer' },
    description: {
      es: 'Combino conocimiento en salud con ingeniería de software moderna para construir soluciones digitales con impacto. Apasionado por el código limpio, las interfaces intuitivas y la tecnología que mejora vidas.',
      en: 'Combining healthcare knowledge with modern software engineering to build meaningful digital solutions. Passionate about clean code, intuitive interfaces, and technology that improves lives.',
    },
    cta:        { es: 'Ver proyectos', en: 'View projects' },
    ctaContact: { es: 'Contáctame',   en: 'Contact me' },
  },

  /* ── About ── */
  about: {
    title: { es: 'Sobre Mí', en: 'About Me' },
    p1: {
      es: 'Soy <strong>Bioingeniero</strong>, con formación técnica en procesamiento de pruebas de software <strong>QA</strong> y <strong>Desarrollo de Software</strong>.',
      en: 'I am a <strong>Bioengineer</strong> with technical training in software testing <strong>QA</strong> and <strong>Software Development</strong>.',
    },
    p2: {
      es: 'Cuento con experiencia práctica desarrollando aplicaciones web <strong>full stack</strong> con <strong>React</strong>, <strong>SpringBoot</strong>, <strong>Javascript</strong> y <strong>Java</strong>, gestión de bases de datos relacionales y no relacionales, e integración de sistemas <strong>IoT</strong>. He trabajado con <strong>Sumimedical SAS</strong> desarrollando software médico a medida.',
      en: 'I have hands-on experience building <strong>full stack</strong> web applications with <strong>React</strong>, <strong>Spring Boot</strong>, <strong>Javascript</strong> and <strong>Java</strong>, managing relational and non-relational databases, and integrating <strong>IoT</strong> systems. I worked with <strong>Sumimedical SAS</strong> developing custom medical software.',
    },
    p3: {
      es: 'Me apasiona aprender nuevas tecnologías y aplicarlas para resolver problemas reales. Manejo el inglés a nivel <strong>B2</strong>, lo que me permite colaborar en entornos internacionales y acceder a documentación técnica actualizada.',
      en: 'I enjoy learning new technologies and applying them to real-world problems. My English level is <strong>B2</strong>, which allows me to collaborate in international environments and access up-to-date technical documentation.',
    },
  },

  /* ── Skills ── */
  skills: {
    title: { es: 'Habilidades', en: 'Skills' },
  },

  /* ── Experience ── */
  experience: {
    title:    { es: 'Experiencia',          en: 'Experience' },
    subtitle: { es: 'Mi trayectoria profesional', en: 'My professional journey' },
    entries: {
      es: [
        {
          company: 'IPS Sumimedical SAS',
          role: 'Aprendiz bioingeniería',
          period: '7 meses',
          activities: [
            'Desarrollé Habisalud, un software orientado al apoyo de procesos de gestión de tecnología, acreditación y habilitación de servicios de salud.',
            'Realicé rondas de alistamiento de quirófanos, verifiqué y preparé los equipos biomédicos en los quirófanos para garantizar su disponibilidad y funcionalidad.',
            'Realicé actividades de mantenimiento correctivo y preventivo de equipos biomédicos, con enfoque en diagnóstico y reparación.',
            'Realicé actividades de tecnovigilancia, se monitoreó y evaluó los equipos biomédicos para garantizar su seguridad y eficiencia.',
            'Gestioné y documenté inventarios de equipos biomédicos de diferentes sedes de la IPS.',
            'Capacité personal asistencial en el uso adecuado de equipos biomédicos.',
          ],
        },
      ],
      en: [
        {
          company: 'IPS Sumimedical SAS',
          role: 'Bioengineering Intern',
          period: '7 months',
          activities: [
            'I developed Habisalud, a software application designed to support technology management processes, as well as the accreditation and licensing of healthcare services.',
            'I conducted operating room readiness checks, verifying and preparing the biomedical equipment within the operating rooms to ensure its availability and functionality.',
            'I performed corrective and preventive maintenance on biomedical equipment, focusing on diagnostics and repairs.',
            'I carried out technovigilance activities, monitoring and evaluating biomedical equipment to ensure its safety and efficiency.',
            'I managed and documented inventories of biomedical equipment across various facilities of the healthcare provider (IPS).',
            'I trained clinical staff on the proper use of biomedical equipment.',
          ],
        },
      ],
    },
  },

  /* ── Projects ── */
  projects: {
    title:    { es: 'Proyectos',                                     en: 'Projects' },
    subtitle: { es: 'Proyectos que demuestran mis habilidades técnicas', en: 'Projects that showcase my technical skills' },
    items: {
      es: [
        {
          id: 'medsoftia',
          name: 'TuCitaYa',
          description: 'Plataforma web de gestión de citas médicas especializadas. Permite a consultorios de salud registrar, agendar citas sin cruzamientos y con notificaciones.',
          features: [
            'Dashboard interactivo para el agendamiento de citas médicas.',
            'Notificaciones vía correo para estados de la citas.',
            'Pruebas automatizadas con Selenium para la calidad de software.',
          ],
        },
        {
          id: 'habisalud',
          name: 'Habisalud',
          description: 'Aplicación web para el seguimiento de habilitación de servicios de salud. Permite a profesionales de salud monitorear remotamente el progreso mediante alertas y reportes personalizados.',
          features: [
            'Registro y seguimiento diario de habilitación del servicio de salud: progreso, alertas y estados.',
            'Panel para profesionales de salud con visualización de tendencias y alertas.',
          ],
        },
        {
          id: 'iot-biomedical',
          name: 'Sistema IoT',
          description: 'Sistema embebido de monitoreo para sensores basado en Esp32, con transmisión de datos en tiempo real a un dashboard web. Desarrollado como proyecto de investigación en bioingeniería.',
          features: [
            'Adquisición en tiempo real de señales de diferentes sensores.',
            'Transmisión de datos mediante protocolo UART para sensor de material particulado.',
            'Transmisión de datos mediante protocolo SPI para sensor termocupla.',
            'Transmisión de datos mediante protocolo I2C para sensor acelerómetro.',
          ],
        },
      ],
      en: [
        {
          id: 'medsoftia',
          name: 'TuCitaYa',
          description: 'Web platform for managing specialized medical appointments. Allows health clinics to register and schedule appointments without conflicts, with built-in notifications.',
          features: [
            'Interactive dashboard for scheduling medical appointments.',
            'Email notifications for appointment status updates.',
            'Automated tests with Selenium for software quality assurance.',
          ],
        },
        {
          id: 'habisalud',
          name: 'Habisalud',
          description: 'Web application for tracking healthcare service enablement. Allows health professionals to remotely monitor progress through custom alerts and reports.',
          features: [
            'Daily registration and tracking of healthcare service enablement: progress, alerts, and status.',
            'Dashboard for health professionals with trend visualization and alerts.',
          ],
        },
        {
          id: 'iot-biomedical',
          name: 'IoT System',
          description: 'Embedded sensor monitoring system based on ESP32, with real-time data transmission to a web dashboard. Developed as a bioengineering research project.',
          features: [
            'Real-time signal acquisition from multiple sensors.',
            'Data transmission via UART protocol for particulate matter sensor.',
            'Data transmission via SPI protocol for thermocouple sensor.',
            'Data transmission via I2C protocol for accelerometer sensor.',
          ],
        },
      ],
    },
  },

  /* ── Education ── */
  education: {
    title:    { es: 'Educación',                             en: 'Education' },
    subtitle: { es: 'Formación académica y certificaciones', en: 'Academic background and certifications' },
    entries: {
      es: [
        { institution: 'Servicio Nacional de Aprendizaje', degree: 'Técnico procesamiento de pruebas de software', year: '2026' },
        { institution: 'Universidad de Antioquia',         degree: 'Bioingeniero',                                 year: '2025' },
        { institution: 'Institución Educativa PIO XII',    degree: 'Bachiller',                                    year: '2011' },
      ],
      en: [
        { institution: 'National Learning Service', degree: 'Software Testing Technician',  year: '2026' },
        { institution: 'University of Antioquia',         degree: 'Bioengineer',                   year: '2025' },
        { institution: 'PIO XII Educational Institution',    degree: 'High School Diploma',           year: '2011' },
      ],
    },
    certifications: {
      es: [
        { institution: 'Institución Universitaria ESUMER',              degree: 'IA Aplicada y Automatización de Procesos con IA Generativa',      year: '2026' },
        { institution: 'Facultad de Ingeniería UdeA & Ubicua Technology', degree: 'Lenguaje de Programación Javascript Componente completo',       year: '2026' },
      ],
      en: [
        { institution: 'ESUMER University Institution',                             degree: 'Applied AI and Process Automation with Generative AI',             year: '2026' },
        { institution: 'UdeA Engineering Faculty & Ubicua Technology',  degree: 'JavaScript Programming Language – Full Component',                year: '2026' },
      ],
    },
  },

  /* ── Contact ── */
  contact: {
    title:       { es: 'Contáctame',                          en: 'Contact Me' },
    subtitle:    { es: '¿Tienes un proyecto en mente? Hablemos.', en: 'Have a project in mind? Let\'s talk.' },
    heading:     { es: '¿Hablamos?',                          en: 'Let\'s talk?' },
    body:        { es: 'Estoy abierto a nuevas oportunidades, colaboraciones y proyectos interesantes. Si tienes una idea o quieres ponerte en contacto, no dudes en escribirme.', en: 'I\'m open to new opportunities, collaborations, and interesting projects. If you have an idea or just want to get in touch, feel free to reach out.' },
    location:    { es: 'Ubicación',                           en: 'Location' },
    locationVal: { es: 'Medellín, Colombia',                  en: 'Medellín, Colombia' },
    form: {
      name:        { es: 'Nombre',              en: 'Name' },
      email:       { es: 'Correo electrónico',  en: 'Email address' },
      message:     { es: 'Mensaje',             en: 'Message' },
      submit:      { es: 'Enviar mensaje',      en: 'Send message' },
      sending:     { es: 'Enviando…',           en: 'Sending…' },
      successTitle:{ es: '¡Mensaje enviado!',   en: 'Message sent!' },
      successText: { es: 'Gracias por ponerte en contacto. Te responderé a la brevedad.', en: 'Thanks for reaching out. I\'ll get back to you soon.' },
      errName:     { es: 'El nombre es obligatorio.',                en: 'Name is required.' },
      errEmail:    { es: 'El correo electrónico es obligatorio.',    en: 'Email address is required.' },
      errEmailFmt: { es: 'Ingresa un correo electrónico válido.',    en: 'Enter a valid email address.' },
      errMessage:  { es: 'El mensaje es obligatorio.',               en: 'Message is required.' },
      errSubmit:   { es: 'Hubo un error al enviar el mensaje. Por favor, intenta de nuevo.', en: 'There was an error sending the message. Please try again.' },
    },
  },

  /* ── Footer ── */
  footer: {
    subtitle:   { es: 'Bioingeniero & Desarrollador de Software', en: 'Bioengineer & Software Developer' },
    copyright:  { es: 'Todos los derechos reservados.',           en: 'All rights reserved.' },
  },
};
