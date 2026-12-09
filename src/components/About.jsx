import { HiLocationMarker, HiBriefcase, HiAcademicCap } from 'react-icons/hi';
import { FaJava } from 'react-icons/fa';
import { SiPython, SiDjango, SiFlask, SiSpringboot } from 'react-icons/si';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import SectionHeading from './SectionHeading';

const stackTags = [
  { name: 'Python', Icon: SiPython },
  { name: 'Java', Icon: FaJava },
  { name: 'Django', Icon: SiDjango },
  { name: 'Flask', Icon: SiFlask },
  { name: 'Spring Boot', Icon: SiSpringboot },
];

const FactRow = ({ Icon, label, value, status = false }) => (
  <div className="flex items-center gap-3 px-4 py-3.5">
    <Icon className="h-4 w-4 shrink-0 text-iris" />
    <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft">{label}</dt>
    <span aria-hidden="true" className="mx-1 flex-1 border-b border-dotted border-ink/25" />
    <dd className="flex items-center gap-1.5 text-sm font-medium text-ink">
      {status && <span className="h-1.5 w-1.5 rounded-full bg-moss" />}
      {value}
    </dd>
  </div>
);

const About = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const stats = [
    { value: '20+', label: t.about.stats.projects },
    { value: '5+', label: t.about.stats.technologies },
    { value: '112+', label: t.about.stats.contributions },
    { value: '3+', label: t.about.stats.certificates },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="02"
          kicker={t.about.title}
          title={t.about.heading}
          accent={t.about.headingAccent}
          subtitle={t.about.subtitle}
        />

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <article>
            <p className="border-l-2 border-iris pl-5 font-serif text-2xl italic leading-snug text-ink sm:text-[1.75rem]">
              &ldquo;{t.about.quote}&rdquo;
            </p>

            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
              {t.about.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {stackTags.map(({ name, Icon }) => (
                <span key={name} className="tag">
                  <Icon className="h-3.5 w-3.5 text-iris" />
                  {name}
                </span>
              ))}
            </div>
          </article>

          <aside className="border-2 border-ink bg-paper-2 shadow-hard">
            <div className="flex items-center justify-between border-b-2 border-ink px-4 py-2.5">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink">
                {t.about.cardTitle}
              </span>
              <span className="font-mono text-[9px] tracking-[0.16em] text-ink-soft">02</span>
            </div>

            <dl className="divide-y divide-ink/10">
              <FactRow
                Icon={HiLocationMarker}
                label={t.about.location}
                value={t.about.locationValue}
              />
              <FactRow
                Icon={HiBriefcase}
                label={t.about.status}
                value={t.about.statusValue}
                status
              />
              <FactRow
                Icon={HiAcademicCap}
                label={t.about.education}
                value={t.about.educationValue}
              />
            </dl>

            <div className="border-t-2 border-ink px-4 py-3.5">
              <p className="eyebrow">{t.about.now}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{t.about.nowValue}</p>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-ink/15 px-4 py-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft">
                {t.about.updated}
              </span>
              <span className="stamp">{t.about.statusValue}</span>
            </div>
          </aside>
        </div>

        {/* Stats ledger */}
        <div className="mt-12 grid grid-cols-2 border-t border-ink/20 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-6 ${
                index % 2 === 1 ? 'border-l border-ink/15 pl-5' : ''
              } ${index >= 2 ? 'border-t border-ink/15 sm:border-t-0' : ''} sm:pl-6 ${
                index > 0 ? 'sm:border-l sm:border-ink/15' : ''
              }`}
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft">
                0{index + 1}
              </p>
              <p className="mt-1.5 font-display text-4xl font-semibold leading-none tracking-tight text-ink">
                {stat.value}
              </p>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
