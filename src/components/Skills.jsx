import { FaReact, FaNodeJs, FaGitAlt, FaHtml5, FaCss3Alt, FaJava, FaNpm } from 'react-icons/fa';
import { SiJavascript, SiTailwindcss, SiVite, SiExpress, SiPug } from 'react-icons/si';
import { HiCode, HiServer, HiCog } from 'react-icons/hi';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import SectionHeading from './SectionHeading';

const levelFor = (level) => {
  if (level >= 85) return 'solid';
  if (level >= 75) return 'comfortable';
  return 'learning';
};

const blocksFor = (level) => {
  if (level >= 90) return 5;
  if (level >= 85) return 4;
  if (level >= 75) return 3;
  return 2;
};

const Skills = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const groups = [
    {
      key: 'frontend',
      label: t.skills.frontend,
      icon: HiCode,
      items: [
        { name: 'React', level: 86, icon: FaReact },
        { name: 'JavaScript', level: 90, icon: SiJavascript },
        { name: 'HTML/CSS', level: 90, icon: FaHtml5 },
        { name: 'Tailwind CSS', level: 85, icon: SiTailwindcss },
      ],
    },
    {
      key: 'backend',
      label: t.skills.backend,
      icon: HiServer,
      items: [
        { name: 'Node.js', level: 82, icon: FaNodeJs },
        { name: 'Express', level: 78, icon: SiExpress },
        { name: 'Java', level: 80, icon: FaJava },
        { name: 'APIs REST', level: 78, icon: HiServer },
      ],
    },
    {
      key: 'tools',
      label: t.skills.tools,
      icon: HiCog,
      items: [
        { name: 'Vite', level: 86, icon: SiVite },
        { name: 'npm', level: 84, icon: FaNpm },
        { name: 'Git & GitHub', level: 90, icon: FaGitAlt },
        { name: 'Pug', level: 70, icon: SiPug },
      ],
    },
  ];

  const techIcons = [
    { icon: FaNodeJs, name: 'Node.js' },
    { icon: FaJava, name: 'Java' },
    { icon: SiJavascript, name: 'JavaScript' },
    { icon: FaReact, name: 'React' },
    { icon: FaHtml5, name: 'HTML5' },
    { icon: FaCss3Alt, name: 'CSS3' },
    { icon: SiTailwindcss, name: 'Tailwind CSS' },
    { icon: SiVite, name: 'Vite' },
    { icon: SiExpress, name: 'Express' },
    { icon: SiPug, name: 'Pug' },
    { icon: FaGitAlt, name: 'Git' },
    { icon: FaNpm, name: 'npm' },
  ];

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="03"
          kicker={t.skills.title}
          title={t.skills.heading}
          accent={t.skills.headingAccent}
          subtitle={t.skills.subtitle}
        />

        <div className="grid gap-x-10 gap-y-10 md:grid-cols-3">
          {groups.map((group, index) => (
            <div key={group.key}>
              <div className="flex items-baseline justify-between border-b-2 border-ink pb-2">
                <div className="flex items-center gap-2">
                  <group.icon className="h-4 w-4 text-iris" />
                  <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                    {group.label}
                  </h3>
                </div>
                <span className="font-mono text-[9px] tracking-[0.16em] text-ink-soft">
                  0{index + 1}
                </span>
              </div>

              <ul>
                {group.items.map((skill) => {
                  const level = levelFor(skill.level);
                  const filled = blocksFor(skill.level);

                  return (
                    <li
                      key={skill.name}
                      className="flex items-center gap-2.5 border-b border-ink/10 py-2.5"
                    >
                      <skill.icon className="h-3.5 w-3.5 shrink-0 text-ink/50" />
                      <span className="text-sm text-ink">{skill.name}</span>
                      <span
                        aria-hidden="true"
                        className="mx-1 flex-1 border-b border-dotted border-ink/20"
                      />
                      <span className="sr-only">{t.skills.levels[level]}</span>
                      <span aria-hidden="true" className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, dot) => (
                          <span
                            key={dot}
                            className={`h-3 w-1.5 border border-ink/25 ${
                              dot < filled ? 'bg-iris' : 'bg-transparent'
                            }`}
                          />
                        ))}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft">
          <span aria-hidden="true">*</span>
          {t.skills.legend}
        </p>

        <div className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/20 pb-2">
            <p className="eyebrow">{t.skills.techLabel}</p>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft">
              {t.skills.toolCount}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {techIcons.map((tech) => (
              <span
                key={tech.name}
                className="flex items-center gap-2 border border-ink/20 bg-paper-2 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-soft transition-colors hover:border-ink hover:text-ink"
              >
                <tech.icon className="h-3.5 w-3.5 text-ink/60" />
                {tech.name}
              </span>
            ))}
          </div>

          <p className="mt-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-iris" />
            {t.skills.note}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
