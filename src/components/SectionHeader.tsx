interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  titleId?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  titleId,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 max-w-3xl">
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#38BDF8] uppercase">
        <span>{index}</span>
        <span className="text-[#334155]">//</span>
        <span>{eyebrow}</span>
      </div>
      <h2
        id={titleId}
        className="text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
