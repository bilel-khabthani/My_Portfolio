import { ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '../../data/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { GitHubIcon, LinkedInIcon } from '../ui/icons';

export function Footer() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const year = new Date().getFullYear();

  const scrollTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    history.pushState(null, '', '#hero');
  };

  return (
    <footer className="bg-[#101114] text-[#F4F3EF] border-t border-white/10">
      <div className="container-shell py-10 md:py-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="font-display text-[22px] font-semibold tracking-tight">
            <span className="text-[#8B9DFF]">B</span>K<span className="text-[#8B9DFF]">.</span>
          </p>
          <p className="mt-3 text-[14px] text-[#AEB4C2]">{t('footer.built')}</p>
          <p className="text-[14px] text-[#6B7285] mt-1">{t('footer.location')} © {year}</p>
        </div>
        <div className="flex items-center gap-6">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] text-[#AEB4C2] hover:text-[#F4F3EF] transition-colors"
            aria-label="GitHub"
          >
            <GitHubIcon size={16} />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] text-[#AEB4C2] hover:text-[#F4F3EF] transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={16} />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
          <span className="w-px h-4 bg-white/15 hidden sm:block" aria-hidden="true" />
          <a
            href="#hero"
            onClick={scrollTop}
            className="inline-flex items-center gap-2 text-[13px] text-[#AEB4C2] hover:text-[#8B9DFF] transition-colors group"
          >
            <span>{t('footer.top')}</span>
            <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
