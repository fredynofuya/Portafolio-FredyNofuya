export const projects = [
  {
    id: 'medsoftia',
    name: 'MedSoftIA',
    description:
      'Plataforma web de gestión para clínicas y centros médicos que integra inteligencia artificial para el análisis predictivo de equipos, optimización de mantenimientos preventivos y generación de reportes automáticos.',
    tech: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'TensorFlow', 'Docker'],
    features: [
      'Dashboard interactivo con métricas en tiempo real de equipos médicos.',
      'Módulo de IA para predicción de fallas y mantenimiento preventivo.',
      'Sistema de reportería automática con exportación a PDF y Excel.',
      'Gestión de inventario y trazabilidad de equipos por código QR.',
    ],
    image: null,
    repoUrl: null,
  },
  {
    id: 'habisalud',
    name: 'Habisalud',
    description:
      'Aplicación móvil y web para el seguimiento de hábitos saludables, con enfoque en pacientes crónicos. Permite a profesionales de salud monitorear remotamente el progreso de sus pacientes mediante alertas y reportes personalizados.',
    tech: ['React Native', 'Node.js', 'Express', 'MongoDB', 'Firebase', 'AWS'],
    features: [
      'Registro y seguimiento diario de hábitos: alimentación, ejercicio, medicación y sueño.',
      'Panel para profesionales de salud con visualización de tendencias y alertas.',
      'Notificaciones push personalizadas y recordatorios de medicación.',
      'Integración con dispositivos wearables vía Bluetooth para datos biométricos.',
    ],
    image: null,
    repoUrl: null,
  },
  {
    id: 'iot-biomedical',
    name: 'Sistema IoT Biomédico',
    description:
      'Sistema embebido de monitoreo de signos vitales basado en Raspberry Pi y Arduino, con transmisión de datos en tiempo real a un dashboard web. Desarrollado como proyecto de investigación en bioingeniería.',
    tech: ['Python', 'Arduino', 'Raspberry Pi', 'MQTT', 'React', 'InfluxDB'],
    features: [
      'Adquisición en tiempo real de ECG, SpO₂ y temperatura corporal.',
      'Transmisión de datos mediante protocolo MQTT a broker en la nube.',
      'Dashboard web con visualización de señales y detección de anomalías.',
      'Almacenamiento en base de datos de series temporales (InfluxDB) para análisis histórico.',
    ],
    image: null,
    repoUrl: null,
  },
];
