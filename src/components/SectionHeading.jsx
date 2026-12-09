const SectionHeading = ({ index, kicker, title, accent, subtitle }) => {
  return (
    <div className="mb-9 sm:mb-11">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[10px] tracking-[0.14em] text-iris">{index}</span>
        <span className="h-px flex-1 bg-ink/20" />
        <span className="eyebrow">{kicker}</span>
      </div>

      <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-2xl font-display text-[clamp(2rem,4.4vw,3.2rem)] font-semibold leading-[1.0] tracking-[-0.045em] text-ink">
          {title}{' '}
          <span className="font-serif font-normal italic text-iris">{accent}</span>
        </h2>

        {subtitle && (
          <p className="max-w-xs text-sm leading-relaxed text-ink-soft md:text-right">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default SectionHeading;
