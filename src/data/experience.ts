export type Experience = {
  id: string;
  role: { en: string; fr: string };
  company: string;
  period: string;
  description: { en: string; fr: string };
};

export const experiences: Experience[] = [
  {
    id: 'sagemcom',
    role: { en: 'Software Engineering Intern', fr: 'Stagiaire Ingénierie Logicielle' },
    company: 'Sagemcom Ezzahra',
    period: 'Jul – Aug 2026',
    description: {
      en: 'Worked on an industrial Track & Trace solution, contributing to backend services, real-time features, and application integration.',
      fr: "Participation à une solution industrielle Track & Trace, avec contribution aux services backend, aux fonctionnalités temps réel et à l'intégration applicative.",
    },
  },
  {
    id: 'salambo',
    role: { en: 'Full-Stack Development Intern', fr: 'Stagiaire Développement Full-Stack' },
    company: 'Salambo-Proserv',
    period: 'Jun – Jul 2025',
    description: {
      en: 'Contributed to full-stack web development tasks, building features across frontend and backend layers.',
      fr: "Contribution au développement web full-stack, avec réalisation de fonctionnalités sur les couches frontend et backend.",
    },
  },
  {
    id: 'smart-technology',
    role: { en: 'Intern', fr: 'Stagiaire' },
    company: 'Smart Technology',
    period: 'Jul 2023',
    description: {
      en: 'Early internship experience discovering professional software development practices and team workflows.',
      fr: "Première expérience de stage découvrant les pratiques professionnelles de développement logiciel et le travail en équipe.",
    },
  },
];

export type Education = {
  id: string;
  degree: { en: string; fr: string };
  school: string;
  period: string;
  note?: { en: string; fr: string };
};

export const education: Education[] = [
  {
    id: 'esprit',
    degree: { en: 'Software Engineering Degree', fr: "Diplôme d'Ingénieur en Génie Logiciel" },
    school: 'ESPRIT',
    period: '2022 – 2027',
    note: {
      en: 'Final-year software engineering student.',
      fr: 'Étudiant en dernière année de génie logiciel.',
    },
  },
];

export type Certification = {
  id: string;
  name: string;
  issuer: string;
};

export const certifications: Certification[] = [
  {
    id: 'aws-cloud-foundations',
    name: 'AWS Academy Graduate — Cloud Foundations',
    issuer: 'AWS Academy',
  },
  {
    id: 'hedera-foundation',
    name: 'Hedera Certified Foundation',
    issuer: 'Hedera',
  },
];
