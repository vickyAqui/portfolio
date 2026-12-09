import { useState } from 'react';
import { HiMail, HiLocationMarker, HiPaperAirplane } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import SectionHeading from './SectionHeading';

const EMAIL = 'galaxy.o.peixoto@gmail.com';
const GITHUB = 'https://github.com/vickyAqui';
const LINKEDIN = 'https://www.linkedin.com/in/victoria-peixoto-de-oliveira-154970356/';

const Contact = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [feedback, setFeedback] = useState('');

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(formData.subject || 'Contato — portfólio');
    const body = encodeURIComponent(
      `${formData.message}\n\n— ${formData.name}\n${formData.email}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setFeedback(t.contact.sent);
  };

  const contactItems = [
    {
      label: t.contact.email,
      value: EMAIL,
      href: `mailto:${EMAIL}`,
      Icon: HiMail,
    },
    {
      label: 'GitHub',
      value: 'github.com/vickyAqui',
      href: GITHUB,
      Icon: FaGithub,
      external: true,
    },
    {
      label: t.contact.location,
      value: language === 'pt' ? 'São Paulo, SP - Brasil' : 'São Paulo, SP - Brazil',
      Icon: HiLocationMarker,
    },
  ];

  const socials = [
    { label: 'GitHub', href: GITHUB, Icon: FaGithub, external: true },
    { label: 'LinkedIn', href: LINKEDIN, Icon: FaLinkedin, external: true },
    { label: 'Email', href: `mailto:${EMAIL}`, Icon: FaEnvelope },
  ];

  const fields = [
    {
      id: 'name',
      type: 'text',
      label: t.contact.form.name,
      placeholder: t.contact.form.namePlaceholder,
      autoComplete: 'name',
      half: true,
    },
    {
      id: 'email',
      type: 'email',
      label: t.contact.form.email,
      placeholder: t.contact.form.emailPlaceholder,
      autoComplete: 'email',
      half: true,
    },
    {
      id: 'subject',
      type: 'text',
      label: t.contact.form.subject,
      placeholder: t.contact.form.subjectPlaceholder,
      autoComplete: 'off',
      half: false,
    },
    {
      id: 'message',
      type: 'textarea',
      label: t.contact.form.message,
      placeholder: t.contact.form.messagePlaceholder,
      autoComplete: 'off',
      half: false,
    },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="05"
          kicker={t.contact.title}
          title={t.contact.heading}
          accent={t.contact.headingAccent}
          subtitle={t.contact.subtitle}
        />

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Details */}
          <div>
            <span className="stamp">{t.contact.availability}</span>

            <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft">
              {t.contact.response}
            </p>

            <dl className="mt-5 border-t-2 border-ink">
              {contactItems.map(({ label, value, href, Icon, external }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 border-b border-ink/15 py-3.5"
                >
                  <Icon className="h-4 w-4 shrink-0 text-iris" />
                  <dt className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft">
                    {label}
                  </dt>
                  <span aria-hidden="true" className="mx-1 hidden flex-1 border-b border-dotted border-ink/25 sm:block" />
                  {href ? (
                    <dd className="ml-auto min-w-0 truncate sm:ml-0">
                      <a
                        href={href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className="text-sm text-ink transition-colors hover:text-iris"
                      >
                        {value}
                      </a>
                    </dd>
                  ) : (
                    <dd className="ml-auto truncate text-sm text-ink sm:ml-0">{value}</dd>
                  )}
                </div>
              ))}
            </dl>

            <div className="mt-7">
              <p className="eyebrow">{t.contact.socials}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {socials.map(({ label, href, Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group inline-flex items-center gap-2 border border-ink/20 bg-paper-2 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-soft transition-colors hover:border-ink hover:text-ink"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                    <FiArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="border-2 border-ink bg-paper-2 shadow-hard">
            <div className="flex items-center justify-between border-b-2 border-ink px-5 py-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink">
                {t.contact.formTitle}
              </span>
              <span className="font-mono text-[9px] tracking-[0.16em] text-ink-soft">05</span>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
              {fields.map((field) => (
                <div key={field.id} className={field.half ? '' : 'sm:col-span-2'}>
                  <label
                    htmlFor={field.id}
                    className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft"
                  >
                    {field.label}
                  </label>

                  {field.type === 'textarea' ? (
                    <textarea
                      id={field.id}
                      name={field.id}
                      value={formData[field.id]}
                      onChange={handleChange}
                      required
                      rows="5"
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      className="field resize-none"
                    />
                  ) : (
                    <input
                      type={field.type}
                      id={field.id}
                      name={field.id}
                      value={formData[field.id]}
                      onChange={handleChange}
                      required
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      className="field"
                    />
                  )}
                </div>
              ))}

              <div className="flex flex-col gap-4 pt-1 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex max-w-[19rem] items-start gap-2 text-[11px] leading-relaxed text-ink-soft">
                  <HiMail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-iris" />
                  {t.contact.formNote}
                </p>

                <button type="submit" className="btn-solid group w-full sm:w-auto">
                  {t.contact.form.send}
                  <HiPaperAirplane className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>

              {feedback && (
                <p
                  role="status"
                  className="border-l-2 border-moss bg-moss/5 px-3 py-2.5 text-xs leading-relaxed text-moss sm:col-span-2"
                >
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
