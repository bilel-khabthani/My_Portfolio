import { useTranslation } from 'react-i18next';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { experiences, education, certifications } from '../../data/experience';

export function Experience() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  return (
    <section id="experience" className="section-pad bg-[#101114] text-[#F4F3EF]">
      <div className="container-shell">
        <SectionHeading
          label={t('experience.label')}
          title={t('experience.title')}
          dark
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          {/* Experience */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#AEB4C2] mb-8 flex items-center gap-4">
                <span className="w-6 h-px bg-[#8B9DFF]" />
                {t('experience.work')}
              </p>
            </Reveal>
            <div className="space-y-0">
              {experiences.map((exp, idx) => (
                <Reveal key={exp.id} delay={idx * 0.08} x={-18} y={0}>
                  <div className="group grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-3 sm:gap-8 py-8 border-t border-white/10 transition-colors duration-300 hover:border-white/20">
                    <div className="font-mono text-[12px] tracking-wide text-[#8B9DFF] pt-1">
                      {exp.period}
                    </div>
                    <div className="transition-transform duration-300 group-hover:translate-x-1">
                      <h3 className="font-display text-[20px] md:text-[22px] font-medium tracking-tight text-[#F4F3EF]">
                        {exp.role[lang]}
                      </h3>
                      <p className="text-[14px] text-[#AEB4C2] mt-1 mb-3">{exp.company}</p>
                      <p className="text-[15px] leading-[1.8] text-[#C8CDD8] max-w-[560px]">
                        {exp.description[lang]}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
              <div className="border-t border-white/10" />
            </div>
          </div>

          {/* Education & certs */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#AEB4C2] mb-8 flex items-center gap-4">
                <span className="w-6 h-px bg-[#8B9DFF]" />
                {t('experience.education')}
              </p>
            </Reveal>
            <div className="space-y-0">
              {education.map((ed, i) => (
                <Reveal key={ed.id} delay={0.08 + i * 0.06} x={18} y={0}>
                  <div className="py-8 border-t border-white/10">
                    <p className="font-mono text-[12px] tracking-wide text-[#8B9DFF] mb-3">{ed.period}</p>
                    <h3 className="font-display text-[20px] md:text-[22px] font-medium tracking-tight text-[#F4F3EF]">
                      {ed.degree[lang]}
                    </h3>
                    <p className="text-[14px] text-[#AEB4C2] mt-1">{ed.school}</p>
                    {ed.note && (
                      <p className="text-[14px] text-[#8A909E] mt-3">{ed.note[lang]}</p>
                    )}
                  </div>
                </Reveal>
              ))}
              <div className="border-t border-white/10" />
            </div>

            <Reveal delay={0.1} className="mt-12">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#AEB4C2] mb-6 flex items-center gap-4">
                <span className="w-6 h-px bg-[#8B9DFF]" />
                {t('experience.certifications')}
              </p>
              <ul className="space-y-4">
                {certifications.map((cert) => (
                  <li key={cert.id} className="flex items-start gap-4">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8B9DFF] flex-shrink-0" />
                    <div>
                      <p className="text-[15px] text-[#E6E8EE] leading-snug">{cert.name}</p>
                      <p className="text-[12px] text-[#7E8594] mt-1 font-mono tracking-wide">{cert.issuer}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
