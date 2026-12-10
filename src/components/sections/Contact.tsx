import { useState } from 'react';
import { ArrowUpRight, Copy, Check, FileDown, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { siteConfig } from '../../data/site';
import { GitHubIcon, LinkedInIcon } from '../ui/icons';

export function Contact() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const hasEmail = siteConfig.email.trim().length > 0;
  const hasCv = siteConfig.cvPath.trim().length > 0;

  const copyEmail = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <section id="contact" className="section-pad bg-[#F4F3EF] text-[#101114]">
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              label={t('contact.label')}
              title={t('contact.title')}
              intro={t('contact.intro')}
              dark={false}
            />
            <Reveal delay={0.1} y={20} className="flex flex-wrap items-center gap-4">
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-[#0A66C2] text-white px-7 py-4 font-medium text-[15px] rounded-[3px] hover:bg-[#004182] transition-all duration-300 hover:-translate-y-0.5 shadow-[0_8px_24px_-10px_rgba(10,102,194,0.55)]"
              >
                <LinkedInIcon size={17} className="text-white" />
                <span>{t('contact.linkedin')}</span>
                <ArrowUpRight size={15} className="text-white/85 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 border border-[#101114]/25 text-[#101114] px-7 py-4 font-medium text-[15px] rounded-[3px] hover:border-[#101114] transition-all duration-300 hover:-translate-y-0.5"
              >
                <GitHubIcon size={17} />
                <span>{t('contact.github')}</span>
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.15} className="lg:mt-28">
              <div className="border-t border-[#101114]/15">
                {/* Email row */}
                <div className="py-6 border-b border-[#101114]/10 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6A7080] mb-2 flex items-center gap-2">
                      <Mail size={12} />
                      {t('contact.emailLabel')}
                    </p>
                    {hasEmail ? (
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-[16px] text-[#101114] hover:text-[#6B74D8] transition-colors break-all"
                      >
                        {siteConfig.email}
                      </a>
                    ) : (
                      <div>
                        <p className="text-[16px] text-[#6A7080]">{t('contact.emailPlaceholder')}</p>
                        <p className="text-[12px] text-[#8A8F9A] mt-2 font-mono">{t('contact.emailNote')}</p>
                      </div>
                    )}
                  </div>
                  {hasEmail && (
                    <button
                      onClick={copyEmail}
                      className="mt-5 inline-flex items-center gap-2 text-[12px] font-mono tracking-wide text-[#5A5F6B] hover:text-[#101114] transition-colors px-2 py-1 -mr-2"
                      aria-label="Copy email"
                    >
                      {copied ? <Check size={14} className="text-[#5A8A6A]" /> : <Copy size={14} />}
                      <span>{copied ? t('contact.copied') : t('contact.copy')}</span>
                    </button>
                  )}
                </div>

                {/* LinkedIn row */}
                <div className="py-6 border-b border-[#101114]/10">
                  <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6A7080] mb-2 flex items-center gap-2">
                    <LinkedInIcon size={12} />
                    LinkedIn
                  </p>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[16px] text-[#101114] hover:text-[#6B74D8] transition-colors group"
                  >
                    <span className="break-all">linkedin.com/in/bilel-khabthani</span>
                    <ArrowUpRight size={14} className="flex-shrink-0 text-[#6A7080] group-hover:text-[#6B74D8] transition-colors" />
                  </a>
                </div>

                {/* GitHub row */}
                <div className="py-6 border-b border-[#101114]/10">
                  <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6A7080] mb-2 flex items-center gap-2">
                    <GitHubIcon size={12} />
                    GitHub
                  </p>
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[16px] text-[#101114] hover:text-[#6B74D8] transition-colors group"
                  >
                    <span className="break-all">github.com/bilel-khabthani</span>
                    <ArrowUpRight size={14} className="flex-shrink-0 text-[#6A7080] group-hover:text-[#6B74D8] transition-colors" />
                  </a>
                </div>

                {/* CV row */}
                <div className="py-6">
                  <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6A7080] mb-3 flex items-center gap-2">
                    <FileDown size={12} />
                    CV
                  </p>
                  {hasCv ? (
                    <a
                      href={siteConfig.cvPath}
                      download
                      className="inline-flex items-center gap-2 text-[15px] font-medium text-[#101114] underline decoration-[#8B9DFF] decoration-2 underline-offset-4 hover:text-[#6B74D8] transition-colors"
                    >
                      {t('contact.downloadCv')}
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <p className="text-[15px] text-[#6A7080]">{t('contact.cvNote')}</p>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
