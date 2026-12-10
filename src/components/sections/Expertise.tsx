import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

type TechItem = { name: string; icon?: string; invert?: boolean; mono?: string };
type Category = { key: string; labelKey: string; items: TechItem[] };

const devicon = (name: string, variant = 'original') =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;

const CATEGORIES: Category[] = [
  {
    key: 'languages',
    labelKey: 'expertise.categories.languages',
    items: [
      { name: 'Java', icon: devicon('java') },
      { name: 'Python', icon: devicon('python') },
      { name: 'TypeScript', icon: devicon('typescript') },
      { name: 'JavaScript', icon: devicon('javascript') },
      { name: 'PHP', icon: devicon('php') },
      { name: 'C', icon: devicon('c') },
      { name: 'C++', icon: devicon('cplusplus') },
      { name: 'SQL', icon: devicon('azuresqldatabase') },
      { name: 'HTML5', icon: devicon('html5') },
      { name: 'CSS3', icon: devicon('css3') },
    ],
  },
  {
    key: 'backend',
    labelKey: 'expertise.categories.backend',
    items: [
      { name: 'Spring Boot', icon: devicon('spring') },
      { name: 'Spring Cloud', icon: devicon('spring') },
      { name: 'Spring Security', icon: devicon('spring') },
      { name: 'Node.js', icon: devicon('nodejs') },
      { name: 'Express.js', icon: devicon('express'), invert: true },
      { name: 'Flask', icon: devicon('flask'), invert: true },
      { name: 'Symfony', icon: devicon('symfony'), invert: true },
      { name: 'REST APIs', mono: '{ }' },
    ],
  },
  {
    key: 'frontend',
    labelKey: 'expertise.categories.frontend',
    items: [
      { name: 'Angular', icon: devicon('angular') },
      { name: 'React', icon: devicon('react') },
      { name: 'JavaFX', icon: devicon('java') },
      { name: 'Qt', icon: devicon('qt') },
    ],
  },
  {
    key: 'databases',
    labelKey: 'expertise.categories.databases',
    items: [
      { name: 'PostgreSQL', icon: devicon('postgresql') },
      { name: 'MongoDB', icon: devicon('mongodb') },
      { name: 'MySQL', icon: devicon('mysql') },
    ],
  },
  {
    key: 'devops',
    labelKey: 'expertise.categories.devops',
    items: [
      { name: 'Docker', icon: devicon('docker') },
      { name: 'Jenkins', icon: devicon('jenkins') },
      { name: 'CI/CD', mono: '∞' },
      { name: 'Git', icon: devicon('git') },
      { name: 'GitHub', icon: devicon('github'), invert: true },
    ],
  },
  {
    key: 'engineering',
    labelKey: 'expertise.categories.engineering',
    items: [
      { name: 'Microservices', mono: '⬡' },
      { name: 'Monolithic', mono: '▣' },
      { name: 'Distributed Systems', mono: '◈' },
      { name: 'WebSocket', mono: '⇄' },
      { name: 'Kafka', icon: devicon('apachekafka'), invert: true },
      { name: 'RabbitMQ', icon: devicon('rabbitmq') },
      { name: 'Authentication', mono: '🔒' },
      { name: 'Keycloak / OAuth2', mono: '🔐' },
    ],
  },
  {
    key: 'ai',
    labelKey: 'expertise.categories.ai',
    items: [
      { name: 'Machine Learning', mono: 'ML' },
      { name: 'Computer Vision', mono: 'CV' },
      { name: 'OpenCV', icon: devicon('opencv') },
      { name: 'Face Recognition', mono: 'ID' },
      { name: 'LLM', mono: 'LLM' },
      { name: 'RAG', mono: 'RAG' },
    ],
  },
];

function TechBadge({ item }: { item: TechItem }) {
  return (
    <span className="inline-flex items-center gap-2.5 px-3.5 py-2.5 text-[13px] text-[#DCE1EC] bg-white/[0.04] border border-white/10 rounded-[3px] font-mono tracking-tight cursor-default transition-[transform,background-color,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[rgba(139,157,255,0.12)] hover:border-[rgba(139,157,255,0.35)] hover:shadow-[0_8px_24px_-10px_rgba(139,157,255,0.45)]">
      {item.icon ? (
        <img
          src={item.icon}
          alt=""
          aria-hidden="true"
          width={22}
          height={22}
          loading="lazy"
          decoding="async"
          className={`w-[22px] h-[22px] object-contain flex-shrink-0 ${item.invert ? 'brightness-0 invert opacity-85' : ''}`}
        />
      ) : (
        <span
          aria-hidden="true"
          className="w-[22px] h-[22px] flex items-center justify-center text-[10px] text-[#8B9DFF] bg-[#8B9DFF]/10 rounded-[2px] flex-shrink-0 leading-none"
        >
          {item.mono}
        </span>
      )}
      <span>{item.name}</span>
    </span>
  );
}

export function Expertise() {
  const { t } = useTranslation();
  const ease = [0.22, 1, 0.36, 1] as const;

  const card = {
    hidden: { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease, staggerChildren: 0.1, delayChildren: 0.04 },
    },
  };
  const head = {
    hidden: { opacity: 0, x: -14 },
    show: { opacity: 1, x: 0, transition: { duration: 0.55, ease } },
  };
  const line = {
    hidden: { scaleX: 0, opacity: 0.4 },
    show: { scaleX: 1, opacity: 1, transition: { duration: 0.6, ease } },
  };
  const list = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
  };
  const badge = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.38, ease } },
  };

  return (
    <section id="expertise" className="section-pad bg-[#101114] text-[#F4F3EF]">
      <div className="container-shell">
        <SectionHeading
          label={t('expertise.label')}
          title={t('expertise.title')}
          intro={t('expertise.intro')}
          dark
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-0 border-t border-white/10">
          {CATEGORIES.map((cat) => (
            <motion.div
              key={cat.key}
              className="border-b border-white/10 py-8 md:py-10"
              variants={card}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.div className="flex items-baseline gap-4 mb-2" variants={head}>
                <span className="font-mono text-[11px] text-[#8B9DFF] tabular-nums">
                  {String(CATEGORIES.indexOf(cat) + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-[20px] md:text-[22px] font-medium tracking-tight text-[#F4F3EF]">
                  {t(cat.labelKey)}
                </h3>
              </motion.div>

              <motion.div
                className="h-px w-full bg-gradient-to-r from-[#8B9DFF]/70 via-[#8B9DFF]/20 to-transparent mb-6 origin-left"
                variants={line}
              />

              <motion.div className="flex flex-wrap gap-2" variants={list}>
                {cat.items.map((item) => (
                  <motion.div key={item.name} variants={badge}>
                    <TechBadge item={item} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}

          <Reveal delay={0.1} y={24} className="border-b border-white/10 py-8 md:py-10 flex flex-col justify-end">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6B7285] mb-4">Approach</p>
            <p className="text-[16px] leading-relaxed text-[#AEB4C2] max-w-sm">
              {t('expertise.aiNote') === 'AI integration & intelligent software solutions'
                ? 'I pick tools based on the problem — favoring clarity, reliability, and long-term maintainability.'
                : "Je choisis les outils selon le problème — en privilégiant la clarté, la fiabilité et la maintenabilité."}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
