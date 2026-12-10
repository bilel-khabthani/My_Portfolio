import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '../../data/site';
import { GitHubIcon, LinkedInIcon } from '../ui/icons';

export function Hero() {
  const { t } = useTranslation();

  const goTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', `#${id}`);
    }
  };

  const ease = [0.16, 1, 0.3, 1] as const;
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
  };
  const heroLine = {
    hidden: { opacity: 0, y: 44 },
    show: { opacity: 1, y: 0, transition: { duration: 0.95, ease } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] bg-[#101114] text-[#F4F3EF] flex items-end overflow-hidden"
    >
      {/* background atmosphere */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="ambient-a absolute -top-[20%] -right-[10%] w-[70vw] max-w-[900px] aspect-square rounded-full bg-[#8B9DFF] opacity-[0.16] blur-[120px]" />
        <div className="ambient-b absolute bottom-[-10%] left-[-5%] w-[40vw] max-w-[500px] aspect-square rounded-full bg-[#8B9DFF] opacity-[0.08] blur-[100px]" />
        {/* fine grid */}
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #F4F3EF 1px, transparent 1px), linear-gradient(to bottom, #F4F3EF 1px, transparent 1px)',
            backgroundSize: '96px 96px',
          }}
        />
        {/* vertical accent line */}
        <div className="absolute top-0 right-[12%] w-px h-full bg-gradient-to-b from-transparent via-[#8B9DFF]/30 to-transparent hidden lg:block" />
        {/* big decorative monogram */}
        <div className="absolute right-[6%] top-1/2 -translate-y-1/2 font-display font-bold text-[28vw] lg:text-[22vw] leading-none text-white/[0.018] select-none">
          BK
        </div>
      </div>

      <div className="container-shell relative pt-32 pb-16 md:pt-40 md:pb-20 w-full">
        <motion.div
          className="max-w-[1050px]"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={item} className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-8">
            <span className="section-label">{t('hero.eyebrow')}</span>
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#8B9DFF]/60" />
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#AEB4C2]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#8B9DFF] opacity-60 animate-ping" style={{ animationDuration: '2.4s' }} />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8B9DFF]" />
              </span>
              {t('hero.availability')}
            </span>
          </motion.div>

          <div>
            <motion.p variants={item} className="font-mono text-sm md:text-[15px] text-[#AEB4C2] tracking-wide mb-5">
              {siteConfig.name}
            </motion.p>
            <h1 className="font-display font-semibold tracking-[-0.035em] leading-[0.95] text-[clamp(2.6rem,7.5vw,6.1rem)] text-balance">
              {(() => {
                const headline = t('hero.headline');
                const parts = headline.split(/(?<=\b(?:software|logiciels))\s+(?=(?:that|qui)\b)/i);
                if (parts.length === 2) {
                  return (
                    <>
                      <motion.span className="block" variants={heroLine}>{parts[0]}</motion.span>
                      <motion.span className="block text-[#8B9DFF]" variants={heroLine}>{parts[1]}</motion.span>
                    </>
                  );
                }
                return <motion.span className="block" variants={heroLine}>{headline}</motion.span>;
              })()}
            </h1>
          </div>

          <motion.div variants={item} className="mt-8 md:mt-10 max-w-[680px]">
            <p className="text-base md:text-xl leading-relaxed text-[#C2C8D6]">
              {t('hero.sub')}
            </p>
          </motion.div>

          <motion.div variants={item} className="mt-10 md:mt-12 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={goTo('projects')}
              className="group inline-flex items-center gap-3 bg-[#8B9DFF] text-[#101114] px-7 py-4 font-medium text-[15px] rounded-[3px] hover:bg-[#A3B1FF] transition-colors duration-200"
            >
              {t('hero.ctaPrimary')}
              <ArrowDown size={16} className="transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              onClick={goTo('contact')}
              className="group inline-flex items-center gap-3 border border-white/20 text-[#F4F3EF] px-7 py-4 font-medium text-[15px] rounded-[3px] hover:border-[#8B9DFF]/70 hover:text-[#8B9DFF] transition-colors duration-200"
            >
              {t('hero.ctaSecondary')}
              <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-14 md:mt-20 pt-8 border-t border-white/10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <span className="inline-flex items-center gap-2 text-sm text-[#AEB4C2]">
              <MapPin size={15} className="text-[#8B9DFF]" />
              {t('hero.location')}
            </span>
            <span className="hidden sm:block w-px h-4 bg-white/15" aria-hidden="true" />
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#AEB4C2] hover:text-[#F4F3EF] transition-colors"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#AEB4C2] hover:text-[#F4F3EF] transition-colors"
            >
              <LinkedInIcon size={16} />
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </motion.div>

        <div className="absolute right-6 md:right-10 bottom-10 hidden md:flex flex-col items-center gap-4 text-[#6B7285]">
          <span className="font-mono text-[10px] tracking-[0.28em] uppercase [writing-mode:vertical-lr] rotate-180">
            {t('hero.scroll')}
          </span>
          <span className="w-px h-14 bg-gradient-to-b from-[#8B9DFF]/70 to-transparent scroll-line" />
        </div>
      </div>
    </section>
  );
}
