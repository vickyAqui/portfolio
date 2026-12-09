import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';

const Hero = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const socials = [
    { label: 'GitHub', href: 'https://github.com/vickyAqui', Icon: FaGithub, external: true },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/victoria-peixoto-de-oliveira-154970356/',
      Icon: FaLinkedin,
      external: true,
    },
    { label: 'Email', href: 'mailto:galaxy.o.peixoto@gmail.com', Icon: FaEnvelope, external: false },
  ];

  const stats = [
    { value: '20+', label: t.about.stats.projects },
    { value: '5+', label: t.about.stats.technologies },
    { value: '112+', label: t.about.stats.contributions },
  ];

  return (
    <section id="home" className="relative overflow-hidden pt-20 sm:pt-24">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Masthead */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b-2 border-ink pb-3 font-mono text-[9px] uppercase tracking-[0.18em] text-ink-soft">
          <span>{t.hero.issue}</span>
          <span className="hidden sm:inline">{t.hero.basedIn}</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-moss" />
            {t.hero.badge}
          </span>
        </div>

        <div className="grid items-start gap-14 py-10 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Copy */}
          <div className="pt-2">
            <p className="eyebrow">{t.hero.greeting}</p>

            <h1 className="mt-4 font-display text-[clamp(3.2rem,8.2vw,6.4rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-ink">
              <span className="block">Victoria</span>
              <span className="block">
                Peixoto<span className="text-iris">.</span>
              </span>
            </h1>

            <p className="mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
              <span className="h-px w-8 bg-ink/30" />
              {t.hero.role}
            </p>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft sm:text-[17px]">
              {t.hero.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="btn-solid group">
                {t.hero.viewProjects}
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href="#contact" className="btn-outline group">
                <FaEnvelope className="h-4 w-4" />
                {t.hero.getInTouch}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5">
              {socials.map(({ label, href, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft transition-colors hover:text-iris"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="border-b border-ink/25 pb-0.5 transition-colors group-hover:border-iris">
                    {label}
                  </span>
                  <FiArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </div>

          {/* Portrait as a printed photo */}
          <div className="relative mx-auto w-full max-w-[21rem] sm:max-w-[23rem] lg:mt-1 lg:mr-4">
            <div className="relative rotate-[1.5deg] border-2 border-ink bg-paper-2 p-3 shadow-hard-lg transition-transform duration-300 hover:rotate-0">
              <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 border border-ink/10 bg-lilac/70"
              />

              <div className="border border-ink/20 p-1">
                <img
                  src="https://avatars.githubusercontent.com/u/162511522?v=4"
                  alt="Victoria Peixoto"
                  loading="eager"
                  className="aspect-[4/5] w-full object-cover contrast-[1.02] grayscale-[0.12] transition duration-500 hover:grayscale-0"
                />
              </div>

              <div className="flex items-baseline justify-between gap-3 px-1 pb-0.5 pt-3">
                <p className="font-serif text-sm italic text-ink">Victoria Peixoto</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft">
                  {t.hero.photoCaption}
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 left-2 rotate-[-4deg] sm:-left-5">
              <span className="stamp">{t.hero.badge}</span>
            </div>
          </div>
        </div>

        {/* Ledger */}
        <div className="grid grid-cols-3 border-y border-ink/20">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-5 sm:py-6 ${index > 0 ? 'border-l border-ink/15 pl-4 sm:pl-6' : ''}`}
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft">
                0{index + 1}
              </p>
              <p className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-4 font-mono text-[9px] uppercase tracking-[0.18em] text-ink-soft">
          <span className="hidden sm:inline">React &amp; Tailwind · 2026</span>
          <a href="#about" className="group flex items-center gap-2 transition-colors hover:text-iris">
            {t.hero.scroll}
            <FiArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
