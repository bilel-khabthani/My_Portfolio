import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';

const NAV_ITEMS = [
  { id: 'about', key: 'nav.about' },
  { id: 'expertise', key: 'nav.expertise' },
  { id: 'projects', key: 'nav.projects' },
  { id: 'experience', key: 'nav.experience' },
  { id: 'contact', key: 'nav.contact' },
] as const;

export function Header() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV_ITEMS.map((n) => n.id));
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => { if (window.innerWidth >= 900) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const goTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      history.pushState(null, '', `#${id}`);
    }
    setOpen(false);
  };

  const switchLang = (lng: 'en' | 'fr') => {
    void i18n.changeLanguage(lng);
  };

  const current = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-[#101114]/90 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
      style={{ height: 'var(--header-h)' }}
    >
      <div className="container-shell h-full flex items-center justify-between">
        <a
          href="#hero"
          onClick={goTo('hero')}
          className="font-display font-bold text-[22px] tracking-tight text-[#F4F3EF] relative z-10"
          aria-label="Bilel Khabthani — home"
        >
          <span className="text-[#8B9DFF]">B</span>K<span className="text-[#8B9DFF]">.</span>
        </a>

        <nav className="hidden min-[900px]:flex items-center gap-8" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={goTo(item.id)}
                className={`text-[13px] font-medium tracking-wide transition-colors duration-200 relative py-1 ${
                  isActive ? 'text-[#F4F3EF]' : 'text-[#AEB4C2] hover:text-[#F4F3EF]'
                }`}
              >
                {t(item.key)}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-[#8B9DFF]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden min-[900px]:flex items-center gap-5">
          <div className="flex items-center gap-1 font-mono text-[11px] tracking-widest" aria-label="Language switcher">
            <button
              onClick={() => switchLang('en')}
              className={`px-2 py-1 transition-colors ${current === 'en' ? 'text-[#F4F3EF]' : 'text-[#6B7285] hover:text-[#AEB4C2]'}`}
              aria-pressed={current === 'en'}
            >
              EN
            </button>
            <span className="text-[#3A3F4A]">/</span>
            <button
              onClick={() => switchLang('fr')}
              className={`px-2 py-1 transition-colors ${current === 'fr' ? 'text-[#F4F3EF]' : 'text-[#6B7285] hover:text-[#AEB4C2]'}`}
              aria-pressed={current === 'fr'}
            >
              FR
            </button>
          </div>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] text-[#AEB4C2] hover:text-[#F4F3EF] transition-colors"
          >
            GitHub ↗
          </a>
        </div>

        <button
          className="min-[900px]:hidden relative z-10 p-2 -mr-2 text-[#F4F3EF]"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? t('nav.close') : t('nav.menu')}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className={`min-[900px]:hidden absolute top-full left-0 right-0 bg-[#101114]/98 backdrop-blur-md border-b border-white/10 transition-all duration-300 origin-top ${
          open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <nav className="container-shell py-8 flex flex-col gap-5" aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={goTo(item.id)}
              className={`font-display text-2xl tracking-tight ${active === item.id ? 'text-[#F4F3EF]' : 'text-[#AEB4C2]'}`}
            >
              {t(item.key)}
            </a>
          ))}
          <div className="pt-4 mt-2 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest">
              <button
                onClick={() => switchLang('en')}
                className={`px-2 py-1 ${current === 'en' ? 'text-[#F4F3EF]' : 'text-[#6B7285]'}`}
                aria-pressed={current === 'en'}
              >EN</button>
              <span className="text-[#3A3F4A]">/</span>
              <button
                onClick={() => switchLang('fr')}
                className={`px-2 py-1 ${current === 'fr' ? 'text-[#F4F3EF]' : 'text-[#6B7285]'}`}
                aria-pressed={current === 'fr'}
              >FR</button>
            </div>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#AEB4C2]"
            >
              GitHub ↗
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
