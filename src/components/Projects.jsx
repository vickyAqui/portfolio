import { FaJava, FaHtml5, FaCode, FaGithub, FaNodeJs } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import SectionHeading from './SectionHeading';

const Projects = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const projects =
    language === 'pt'
      ? [
          {
            title: 'Este Portfólio',
            description:
              'Portfólio pessoal responsivo e moderno com suporte bilíngue (PT/EN). Desenvolvido com React, Tailwind CSS e Vite, apresentando animações fluidas, design system profissional e interface intuitiva.',
            icon: FaCode,
            technologies: ['React', 'Tailwind CSS', 'Vite', 'JavaScript'],
            liveLink: 'https://github.com/vickyAqui/portfolio-vicky',
            githubLink: 'https://github.com/vickyAqui/portfolio-vicky',
          },
          {
            title: 'Lista de Contatos',
            description:
              'Aplicação web para gerenciamento de contatos com foco em manipulação de estado, interface clara e experiência de uso objetiva.',
            icon: FaCode,
            technologies: ['JavaScript', 'HTML', 'CSS', 'Frontend'],
            liveLink: 'https://github.com/vickyAqui/Lista-de-Contatos',
            githubLink: 'https://github.com/vickyAqui/Lista-de-Contatos',
          },
          {
            title: 'Projeto Node',
            description:
              'Projeto backend em Node.js com foco em fundamentos de servidor, organização de rotas e estrutura de aplicação para APIs.',
            icon: FaNodeJs,
            technologies: ['Node.js', 'JavaScript', 'Backend', 'API'],
            liveLink: 'https://github.com/vickyAqui/Projeto-Node',
            githubLink: 'https://github.com/vickyAqui/Projeto-Node',
          },
          {
            title: 'Exercícios Node',
            description:
              'Coleção de exercícios práticos em Node.js para reforço de lógica, módulos, entrada/saída e práticas essenciais de backend.',
            icon: FaNodeJs,
            technologies: ['Node.js', 'JavaScript', 'CLI', 'Estudos'],
            liveLink: 'https://github.com/vickyAqui/exercicios-node',
            githubLink: 'https://github.com/vickyAqui/exercicios-node',
          },
          {
            title: 'JVMM - Jogo da Vida Marinha',
            description:
              'Projeto acadêmico de desenvolvimento de sistemas: jogo em Java e JavaFX com simulação de ecossistema, POO e interface gráfica.',
            icon: FaJava,
            technologies: ['Java', 'JavaFX', 'POO', 'Game Dev'],
            liveLink: 'https://github.com/vickyAqui/JVMM',
            githubLink: 'https://github.com/vickyAqui/JVMM',
          },
          {
            title: 'Loja Musical',
            description:
              'Aplicação web de e-commerce para instrumentos musicais com JavaScript puro, organização de catálogo e layout responsivo.',
            icon: FaHtml5,
            technologies: ['JavaScript', 'HTML', 'CSS', 'DOM'],
            liveLink: 'https://github.com/vickyAqui/loja-musical',
            githubLink: 'https://github.com/vickyAqui/loja-musical',
          },
        ]
      : [
          {
            title: 'This Portfolio',
            description:
              'Responsive, modern personal portfolio with bilingual support (PT/EN). Built with React, Tailwind CSS and Vite, featuring smooth animations, professional design system and intuitive interface.',
            icon: FaCode,
            technologies: ['React', 'Tailwind CSS', 'Vite', 'JavaScript'],
            liveLink: 'https://github.com/vickyAqui/portfolio-vicky',
            githubLink: 'https://github.com/vickyAqui/portfolio-vicky',
          },
          {
            title: 'Contact List',
            description:
              'Web application for contact management focused on state handling, clean interface and straightforward user experience.',
            icon: FaCode,
            technologies: ['JavaScript', 'HTML', 'CSS', 'Frontend'],
            liveLink: 'https://github.com/vickyAqui/Lista-de-Contatos',
            githubLink: 'https://github.com/vickyAqui/Lista-de-Contatos',
          },
          {
            title: 'Node Project',
            description:
              'Backend project in Node.js focused on server fundamentals, route organization and application structure for APIs.',
            icon: FaNodeJs,
            technologies: ['Node.js', 'JavaScript', 'Backend', 'API'],
            liveLink: 'https://github.com/vickyAqui/Projeto-Node',
            githubLink: 'https://github.com/vickyAqui/Projeto-Node',
          },
          {
            title: 'Node Exercises',
            description:
              'Practical Node.js exercise collection to strengthen logic, modules, input/output and core backend practices.',
            icon: FaNodeJs,
            technologies: ['Node.js', 'JavaScript', 'CLI', 'Study'],
            liveLink: 'https://github.com/vickyAqui/exercicios-node',
            githubLink: 'https://github.com/vickyAqui/exercicios-node',
          },
          {
            title: 'JVMM - Marine Life Game',
            description:
              'Academic systems development project: game in Java and JavaFX with ecosystem simulation, OOP and graphical interface.',
            icon: FaJava,
            technologies: ['Java', 'JavaFX', 'OOP', 'Game Dev'],
            liveLink: 'https://github.com/vickyAqui/JVMM',
            githubLink: 'https://github.com/vickyAqui/JVMM',
          },
          {
            title: 'Musical Store',
            description:
              'E-commerce web app for musical instruments using vanilla JavaScript, with catalog organization and responsive layout.',
            icon: FaHtml5,
            technologies: ['JavaScript', 'HTML', 'CSS', 'DOM'],
            liveLink: 'https://github.com/vickyAqui/loja-musical',
            githubLink: 'https://github.com/vickyAqui/loja-musical',
          },
        ];

  const [featured, ...rest] = projects;
  const FeaturedIcon = featured.icon;

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="04"
          kicker={t.projects.title}
          title={t.projects.heading}
          accent={t.projects.headingAccent}
          subtitle={t.projects.subtitle}
        />

        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2">
          <p className="eyebrow">{t.projects.all}</p>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft">
            06 / 2026
          </span>
        </div>

        {/* Featured project */}
        <article className="mt-3 border-2 border-ink bg-paper-2 shadow-hard">
          <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
            <div className="relative flex flex-col justify-between gap-8 border-b-2 border-ink bg-paper-3 p-6 sm:p-8 lg:border-b-0 lg:border-r-2">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center border border-iris bg-paper px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-iris">
                  {t.projects.featured}
                </span>
                <span className="font-mono text-[9px] tracking-[0.18em] text-ink/45">01</span>
              </div>

              <div className="flex flex-1 items-center justify-center py-8">
                <span className="flex h-24 w-24 items-center justify-center border-2 border-ink bg-paper-2 shadow-hard-sm">
                  <FeaturedIcon className="h-10 w-10 text-ink" />
                </span>
              </div>

              <div className="flex items-end justify-between gap-3 border-t border-ink/25 pt-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft">
                  {language === 'pt' ? 'código aberto' : 'open source'}
                </span>
                <span
                  aria-hidden="true"
                  className="font-display text-[2.75rem] font-semibold leading-none tracking-tight text-ink/15"
                >
                  01
                </span>
              </div>
            </div>

            <div className="flex flex-col p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {featured.title}
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-[15px]">
                {featured.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {featured.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-ink/20 bg-paper px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-ink-soft"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
                <a
                  href={featured.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid group"
                >
                  {t.projects.view}
                  <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={featured.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.projects.code} — ${featured.title}`}
                  className="flex h-11 w-11 items-center justify-center border-2 border-ink bg-paper-2 text-ink shadow-hard-sm transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-ink hover:text-paper hover:shadow-none"
                >
                  <FaGithub className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Archive */}
        <div className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink pb-2">
            <p className="eyebrow">{t.projects.registry}</p>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft">
              {t.projects.count}
            </span>
          </div>

          <ul>
            {rest.map((project, index) => {
              const Icon = project.icon;
              return (
                <li
                  key={project.title}
                  className="group border-b border-ink/15 transition-colors hover:bg-paper-2"
                >
                  <div className="grid gap-3 py-6 sm:grid-cols-[2.5rem_1fr_auto] sm:items-start">
                    <span
                      aria-hidden="true"
                      className="font-mono text-[11px] tracking-[0.12em] text-ink/35 transition-colors group-hover:text-iris"
                    >
                      0{index + 2}
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <Icon aria-hidden="true" className="h-4 w-4 self-center text-ink/40" />
                        <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-iris"
                          >
                            {project.title}
                          </a>
                        </h3>
                      </div>

                      <p className="mt-1.5 line-clamp-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
                        {project.description}
                      </p>

                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-ink/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-ink-soft"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 sm:justify-end">
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t.projects.view} — ${project.title}`}
                        className="flex h-9 w-9 items-center justify-center border border-ink/25 text-ink-soft transition-colors hover:border-ink hover:bg-iris hover:text-white"
                      >
                        <FiArrowUpRight className="h-4 w-4" />
                      </a>
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t.projects.code} — ${project.title}`}
                        className="flex h-9 w-9 items-center justify-center border border-ink/25 text-ink-soft transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                      >
                        <FaGithub className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* GitHub CTA */}
        <a
          href="https://github.com/vickyAqui"
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-8 flex flex-col justify-between gap-6 border-2 border-dashed border-ink/35 p-6 transition-colors hover:border-ink hover:bg-paper-2 sm:flex-row sm:items-end"
        >
          <div>
            <p className="eyebrow">GitHub</p>
            <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {t.projects.more}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
              {t.projects.moreDescription}
            </p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-ink bg-paper-2 shadow-hard-sm transition-all duration-150 group-hover:translate-x-[2px] group-hover:translate-y-[2px] group-hover:bg-ink group-hover:text-paper group-hover:shadow-none">
            <FiArrowUpRight className="h-5 w-5" />
          </span>
        </a>
      </div>
    </section>
  );
};

export default Projects;
