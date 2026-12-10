import { ArrowUpRight, Lock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { projects } from '../../data/projects';
import { GitHubIcon } from '../ui/icons';

export function Projects() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
  const ease = [0.16, 1, 0.3, 1] as const;

  const block = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
  };
  const techList = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
  };
  const techItem = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
  };
  const highlightList = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  };
  const highlightItem = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
  };

  return (
    <section id="projects" className="section-pad bg-[#F4F3EF] text-[#101114] overflow-hidden">
      <div className="container-shell">
        <SectionHeading
          label={t('projects.label')}
          title={t('projects.title')}
          intro={t('projects.intro')}
          dark={false}
        />

        <div className="space-y-8 md:space-y-10">
          {projects.map((p, index) => (
            <Reveal key={p.id} delay={index * 0.06} y={28} duration={0.7}>
              <motion.article
                className="group bg-white border border-[#101114]/10 hover:border-[#8B9DFF]/35 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(16,17,20,0.18)]"
                variants={block}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  {/* Left: identity */}
                  <div className="lg:col-span-4 p-7 md:p-9 lg:border-r border-b lg:border-b-0 border-[#101114]/10 flex flex-col">
                    <motion.div className="flex items-start justify-between gap-4 mb-6" variants={fadeUp}>
                      <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6A7080]">
                        {String(index + 1).padStart(2, '0')} / {p.context}
                      </span>
                      {p.confidential && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[#6A7080] bg-[#F4F3EF] px-2.5 py-1 border border-[#101114]/10">
                          <Lock size={10} />
                          Confidential
                        </span>
                      )}
                    </motion.div>
                    <motion.h3 variants={fadeUp} className="font-display text-[28px] md:text-[34px] font-semibold tracking-tight text-[#101114] leading-tight mb-4">
                      {p.name}
                    </motion.h3>
                    <motion.p variants={fadeUp} className="text-[15px] leading-relaxed text-[#4A4F59] mb-8">
                      {p.description[lang]}
                    </motion.p>
                    <motion.div className="mt-auto flex flex-wrap gap-2" variants={techList}>
                      {p.technologies.map((tech) => (
                        <motion.span
                          key={tech}
                          variants={techItem}
                          className="font-mono text-[11px] tracking-tight text-[#3E4350] bg-[#F4F3EF] px-2.5 py-1.5 border border-[#101114]/8"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </motion.div>
                  </div>

                  {/* Right: details */}
                  <div className="lg:col-span-8 p-7 md:p-9 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 content-start">
                    <motion.div variants={fadeUp}>
                      <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6A7080] mb-3">
                        {t('projects.problem')}
                      </p>
                      <p className="text-[15px] leading-[1.8] text-[#2A2E36]">
                        {p.problem[lang]}
                      </p>
                    </motion.div>
                    <motion.div variants={fadeUp}>
                      <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6A7080] mb-3">
                        {t('projects.contribution')}
                      </p>
                      <p className="text-[15px] leading-[1.8] text-[#2A2E36]">
                        {p.contribution[lang]}
                      </p>
                    </motion.div>
                    <motion.div className="md:col-span-2" variants={fadeUp}>
                      <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6A7080] mb-4">
                        {t('projects.highlights')}
                      </p>
                      <motion.ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3" variants={highlightList}>
                        {p.highlights[lang].map((h, i) => (
                          <motion.li key={i} variants={highlightItem} className="flex gap-3 text-[14px] leading-relaxed text-[#3E4350]">
                            <span className="mt-[9px] w-4 h-px bg-[#8B9DFF] flex-shrink-0" />
                            <span>{h}</span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </motion.div>

                    <div className="md:col-span-2 pt-4 border-t border-[#101114]/8 flex flex-wrap items-center gap-4 justify-between">
                      <div className="flex items-center gap-4">
                        {p.links.github ? (
                          <a
                            href={p.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#101114] hover:text-[#6B74D8] transition-colors"
                          >
                            <GitHubIcon size={15} />
                            {t('projects.viewCode')}
                            <ArrowUpRight size={14} />
                          </a>
                        ) : null}
                        {p.links.demo ? (
                          <a
                            href={p.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#101114] hover:text-[#6B74D8] transition-colors"
                          >
                            {t('projects.viewDemo')}
                            <ArrowUpRight size={14} />
                          </a>
                        ) : null}
                        {!p.links.github && !p.links.demo && (
                          <span className="text-[13px] text-[#6A7080] italic">
                            {t('projects.privateNotice')}
                          </span>
                        )}
                      </div>
                      {p.confidential && (
                        <span className="text-[12px] text-[#6A7080]">
                          {t('projects.confidential')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
