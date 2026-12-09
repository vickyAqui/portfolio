import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';
import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';

const Footer = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const currentYear = new Date().getFullYear();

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

  return (
    <footer className="border-t-2 border-ink bg-paper-2">
      <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="eyebrow">{t.footer.role}</p>
            <a
              href="#home"
              className="mt-3 block font-display text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-none tracking-[-0.05em] text-ink transition-colors hover:text-iris"
            >
              Victoria Peixoto
            </a>
            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                {t.footer.madeWith}
                <FaHeart aria-hidden="true" className="h-3 w-3 text-coral" />
                {t.footer.using}
              </span>
              <span aria-hidden="true" className="text-ink/20">
                /
              </span>
              <span>{t.footer.location}</span>
            </p>
          </div>

          <div className="flex flex-col gap-5 md:items-end">
            <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group inline-flex items-baseline gap-1 text-xs font-medium text-ink-soft transition-colors hover:text-ink"
                >
                  <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-iris">
                    {item.name}
                  </span>
                  <FiArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center border border-ink/25 bg-paper text-ink-soft transition-colors hover:border-ink hover:bg-lilac/50 hover:text-ink"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ink/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft">
            © {currentYear} Victoria Peixoto — {t.footer.rights}
          </p>

          <a
            href="#home"
            className="group flex items-center gap-2 self-start font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-iris sm:self-auto"
          >
            {t.footer.backToTop}
            <span className="flex h-7 w-7 items-center justify-center border border-ink/25 transition-colors group-hover:border-iris">
              <FiArrowUp className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
