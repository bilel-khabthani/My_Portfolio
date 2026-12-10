export type Project = {
  id: string;
  name: string;
  context: string;
  description: {
    en: string;
    fr: string;
  };
  contribution: {
    en: string;
    fr: string;
  };
  problem: {
    en: string;
    fr: string;
  };
  highlights: {
    en: string[];
    fr: string[];
  };
  technologies: string[];
  links: {
    github?: string;
    demo?: string;
  };
  confidential?: boolean;
};

export const projects: Project[] = [
  {
    id: 'sagemcom-track-trace',
    name: 'Sagemcom Track & Trace',
    context: 'Industrial / Internship Project',
    description: {
      en: 'An industrial real-time tracking and monitoring solution designed to improve visibility over assets and operational events within a production environment.',
      fr: "Une solution industrielle de suivi et de monitoring en temps réel conçue pour améliorer la visibilité sur les actifs et les événements opérationnels en environnement de production.",
    },
    contribution: {
      en: 'Contributed to backend services, real-time communication flows, tracking features, anomaly detection logic, and frontend integration.',
      fr: "Contribution aux services backend, aux flux de communication temps réel, aux fonctionnalités de suivi, à la logique de détection d'anomalies et à l'intégration frontend.",
    },
    problem: {
      en: 'Helped teams monitor movements and detect irregular situations faster through a unified, real-time view of operations.',
      fr: "Aider les équipes à suivre les mouvements et à détecter plus rapidement les situations anormales grâce à une vue opérationnelle unifiée en temps réel.",
    },
    highlights: {
      en: [
        'Microservices-oriented backend with Spring Boot / Spring Cloud',
        'Real-time updates over WebSocket/STOMP',
        'Live map visualization with Angular and Leaflet',
        'UWB-based positioning data integrated into tracking workflows',
      ],
      fr: [
        'Backend orienté microservices avec Spring Boot / Spring Cloud',
        'Mises à jour temps réel via WebSocket/STOMP',
        'Visualisation cartographique en direct avec Angular et Leaflet',
        "Données de positionnement UWB intégrées aux flux de suivi",
      ],
    },
    technologies: ['Java', 'Spring Boot', 'Spring Cloud', 'PostgreSQL', 'WebSocket/STOMP', 'Angular', 'Leaflet', 'UWB'],
    links: {},
    confidential: true,
  },
  {
    id: 'kidneyland',
    name: 'KidneyLand',
    context: 'Academic / Team Project',
    description: {
      en: 'A pediatric nephrology management platform built to support clinical workflows around patient follow-up and hospitalization.',
      fr: "Une plateforme de gestion en néphrologie pédiatrique conçue pour soutenir les workflows cliniques liés au suivi des patients et à l'hospitalisation.",
    },
    contribution: {
      en: 'Owned the hospitalization management and clinical monitoring functionality, from backend logic to user-facing workflows.',
      fr: "Responsable de la fonctionnalité de gestion des hospitalisations et du suivi clinique, de la logique backend aux parcours utilisateurs.",
    },
    problem: {
      en: 'Centralized hospitalization and monitoring information to make clinical follow-up more structured and reliable.',
      fr: "Centralisation des informations d'hospitalisation et de suivi pour rendre le suivi clinique plus structuré et fiable.",
    },
    highlights: {
      en: [
        'RESTful backend with Spring Boot',
        'Angular front office for clinical workflows',
        'MongoDB data modeling for flexible medical records',
        'Containerized development environment with Docker',
      ],
      fr: [
        'Backend RESTful avec Spring Boot',
        'Front office Angular pour les workflows cliniques',
        'Modélisation des données MongoDB pour des dossiers médicaux flexibles',
        'Environnement de développement conteneurisé avec Docker',
      ],
    },
    technologies: ['Spring Boot', 'Angular', 'MongoDB', 'Docker', 'REST APIs'],
    links: {},
  },
  {
    id: 'memo',
    name: 'MEMO',
    context: 'Intership / Full-Stack Project',
    description: {
      en: 'A full-stack e-commerce web application built to practice end-to-end product development, from user interface to data persistence.',
      fr: "Une application web e-commerce full-stack développée pour pratiquer le développement produit de bout en bout, de l'interface utilisateur à la persistance des données.",
    },
    contribution: {
      en: 'Built core full-stack features across the React frontend and Node.js/Express backend with MongoDB persistence.',
      fr: "Développement de fonctionnalités full-stack clés sur le frontend React et le backend Node.js/Express avec persistance MongoDB.",
    },
    problem: {
      en: 'Delivered a cohesive shopping experience with product browsing and application flows backed by a dedicated API and database.',
      fr: "Mise en place d'une expérience d'achat cohérente avec navigation produits et parcours applicatifs appuyés par une API et une base de données dédiées.",
    },
    highlights: {
      en: [
        'React-based user interface',
        'Node.js / Express REST API',
        'MongoDB data persistence',
        'End-to-end feature implementation across the stack',
      ],
      fr: [
        'Interface utilisateur basée sur React',
        'API REST Node.js / Express',
        'Persistance des données avec MongoDB',
        'Implémentation de fonctionnalités de bout en bout sur toute la stack',
      ],
    },
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: {},
  },
];
