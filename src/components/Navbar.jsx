import { useEffect, useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { FiArrowUpRight } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { useActiveSection } from '../hooks/useActiveSection';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'contact'];

const LanguageSwitch = ({ language, setLanguage }) => (
  <div
    className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em]"
    role="group"
    aria-label="Language"
  >
    {['pt', 'en'].map((lang, index) => (
      <span key={lang} className="flex items-center gap-1">
        {index > 0 && (
          <span aria-hidden="true" className="text-ink/25">
            /
          </span>
        )}
        <button
          type="button"
          onClick={() => setLanguage(lang)}
          aria-pressed={language === lang}
          className={`px-0.5 py-1 transition ${
            language === lang
              ? 'text-iris underline decoration-2 underline-offset-4'
              : 'text-ink/40 hover:text-ink'
          }`}
        >
          {lang}
        </button>
      </span>
    ))}
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t = translations[language];
  const activeSection = useActiveSection(SECTION_IDS);

  const navItems = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.skills, href: '#skills' },
    { name: t.nav.projects, href: '#projects' },
    { name: t.nav.contact, href: '#contact' },
  ];

  const socials = [
    { label: 'GitHub', href: 'https://github.com/vickyAqui', Icon: FaGithub },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/victoria-peixoto-de-oliveira-154970356/',
      Icon: FaLinkedin,
    },
    { label: 'Email', href: 'mailto:galaxy.o.peixoto@gmail.com', Icon: FaEnvelope },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          scrolled
            ? 'border-ink/15 bg-paper/95 backdrop-blur-sm'
            : 'border-transparent bg-paper/80 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          {/* Wordmark */}
          <a href="#home" className="group flex shrink-0 items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center border-2 border-ink bg-paper font-display text-xs font-bold tracking-tight text-ink transition group-hover:bg-lilac/50">
              VP
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-sm font-semibold tracking-tight text-ink">
                Victoria Peixoto
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-ink-soft">
                dev · portfolio
              </span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            {navItems.map((item, index) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group inline-flex items-baseline gap-1.5 text-[13px] font-medium transition ${
                    isActive ? 'text-ink' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`font-mono text-[9px] transition-colors ${
                      isActive ? 'text-iris' : 'text-ink/30 group-hover:text-iris/70'
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span className={isActive ? 'border-b-2 border-iris pb-0.5' : 'pb-0.5'}>
                    {item.name}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <LanguageSwitch language={language} setLanguage={setLanguage} />

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={
                isOpen
                  ? language === 'pt'
                    ? 'Fechar menu'
                    : 'Close menu'
                  : language === 'pt'
                    ? 'Abrir menu'
                    : 'Open menu'
              }
              className="flex h-9 w-9 items-center justify-center border border-ink/25 bg-paper-2 text-ink transition hover:border-ink hover:bg-lilac/40 lg:hidden"
            >
              {isOpen ? <HiX className="h-5 w-5" /> : <HiMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {isOpen && (
        <div id="mobile-menu" className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label={language === 'pt' ? 'Fechar menu' : 'Close menu'}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 cursor-default bg-paper/95"
          />

          <div className="relative flex h-full flex-col overflow-y-auto px-6 pb-10 pt-24">
            <div className="flex items-center justify-between border-b-2 border-ink pb-3">
              <span className="eyebrow">Menu</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft">
                05
              </span>
            </div>

            <nav className="mt-1 flex flex-col" aria-label="Mobile">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="group flex items-baseline justify-between gap-4 border-b border-ink/15 py-5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span aria-hidden="true" className="font-mono text-[10px] text-iris">
                        0{index + 1}
                      </span>
                      <span
                        className={`font-display text-3xl font-semibold tracking-[-0.03em] transition ${
                          isActive ? 'text-iris' : 'text-ink group-hover:text-iris'
                        }`}
                      >
                        {item.name}
                      </span>
                    </span>
                    <FiArrowUpRight className="h-5 w-5 text-ink/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-iris" />
                  </a>
                );
              })}
            </nav>

            <div className="mt-auto pt-10">
              <p className="eyebrow">{t.contact.socials}</p>
              <div className="mt-4 flex items-center gap-2">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center border border-ink/25 bg-paper-2 text-ink-soft transition hover:border-ink hover:bg-lilac/40 hover:text-ink"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
