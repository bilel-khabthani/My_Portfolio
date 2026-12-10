import { useTranslation } from 'react-i18next';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

export function About() {
  const { t, i18n } = useTranslation();
  const focuses = t('about.focus', { returnObjects: true }) as string[];

  return (
    <section id="about" className="section-pad bg-[#F4F3EF] text-[#101114]">
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <SectionHeading
              label={t('about.label')}
              title={t('about.title')}
              dark={false}
            />
            <div className="space-y-6 max-w-[680px]">
              <Reveal delay={0.05} y={24}>
                <p className="text-[17px] md:text-[19px] leading-[1.85] text-[#2A2E36]">
                  {t('about.p1')}
                </p>
              </Reveal>
              <Reveal delay={0.12} y={24}>
                <p className="text-[17px] md:text-[19px] leading-[1.85] text-[#4A4F59]">
                  {t('about.p2')}
                </p>
              </Reveal>
              <Reveal delay={0.19} y={24}>
                <p className="text-[17px] md:text-[19px] leading-[1.85] text-[#4A4F59]">
                  {t('about.p3')}
                </p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.15} x={24} y={0} className="lg:mt-28">
              <div className="border-t border-[#101114]/15 pt-8">
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#6A7080] mb-8">
                  {t('about.focusTitle')}
                </p>
                <ul className="space-y-5">
                  {focuses.map((item, i) => (
                    <Reveal key={i} delay={0.2 + i * 0.07} y={14}>
                      <li className="flex gap-4 items-start">
                        <span className="font-mono text-[11px] text-[#8B9DFF] mt-1.5 tabular-nums">
                          0{i + 1}
                        </span>
                        <span className="text-[16px] leading-relaxed text-[#2A2E36]">
                          {item}
                        </span>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-12 p-7 bg-white border border-[#101114]/8">
                <p className="font-display text-[28px] md:text-[32px] leading-tight tracking-tight text-[#101114]">
                  {i18n.language?.startsWith('fr') ? (
                    <>
                      « Comprendre le problème.
                      <span className="text-[#6B74D8]"> Construire la bonne solution. »</span>
                    </>
                  ) : (
                    <>
                      "Understand the problem.
                      <span className="text-[#6B74D8]"> Build the right solution.</span>"
                    </>
                  )}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
