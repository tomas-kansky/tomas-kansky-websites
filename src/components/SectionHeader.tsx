interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  titleId?: string;
  theme?: 'light' | 'dark';
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  titleId,
  theme = 'light',
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  return (
    <div className="mb-12 max-w-3xl">
      <p
        className={`font-mono text-xs tracking-widest uppercase ${
          isDark ? 'text-[#60A5FA]' : 'text-[#2563EB]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className={`mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12] ${
          isDark ? 'text-[#F5F5F3]' : 'text-[#111215]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-[#9CA3AF]' : 'text-[#525866]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
