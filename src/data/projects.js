export const projects = [
  {
    id: 'medsoftia',
    name: 'TuCitaYa',
    description:
      'Plataforma web de gestión de citas médicas especializadas. Permite a consultorios de salud registrar, agendar citas sin cruzamientos y con notificaciones del estado de la cita',
    tech: ['React', 'Springbot', 'Rest API', 'MySQL', 'Docker', 'Selenium'],
    features: [
      'Dashboard interactivo para el agendamiento de citas médicas.',
      'Notificaciones vía correo para estados de la citas.',
      'Pruebas automatizadas con selenium para la calidad de software.'

    ],
    image: null,
    repoUrl: null,
  },
  {
    id: 'habisalud',
    name: 'Habisalud',
    description:
      'Aplicación web para el seguimiento de habilitación de servicios de salud. Permite a profesionales de salud monitorear remotamente el progreso de la habilitación del servicio de salud mediante alertas y reportes personalizados.',
    tech: ['React', 'Node.js', 'Express', 'Firebase', 'HTML5', 'CSS3'],
    features: [
      'Registro y seguimiento diario de habilitación de servicio de salud: progreso, alertas y estados.',
      'Panel para profesionales de salud con visualización de tendencias y alertas.',
    ],
    image: null,
    repoUrl: null,
  },
  {
    id: 'iot-biomedical',
    name: 'Sistema IoT',
    description:
      'Sistema embebido de monitoreo para sensores basado en Esp32, con transmisión de datos en tiempo real a un dashboard web. Desarrollado como proyecto de investigación en bioingeniería.',
    tech: ['Micropython', 'Esp32', 'UART', 'SPI', 'I2C', 'Ubidots'],
    features: [
      'Adquisición en tiempo real de señales de diferentes sensores.',
      'Transmisión de datos mediante protocolo UART para sensor material particulado.',
      'Transmisión de datos mediante protocolo SPI para sensor termocupla.',
      'Transmisión de datos mediante protocolo I2C para sensor acelerometro.',
      'Dashboard web con visualización en plataforma Ubidots.',
    ],
    image: null,
    repoUrl: null,
  },
];
