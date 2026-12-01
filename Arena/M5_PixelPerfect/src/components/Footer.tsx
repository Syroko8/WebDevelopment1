interface FooterProps {
  summary: string;
  backToTopLabel: string;
  onScrollToSection: (id: string) => void;
}

export function Footer({
  summary,
  backToTopLabel,
  onScrollToSection,
}: FooterProps) {
  return (
    <footer className="border-t border-border-hairline py-8 sm:py-10 bg-bg-surface">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-text-muted">
        <p className="text-center sm:text-left">{summary}</p>

        <button
          type="button"
          onClick={() => onScrollToSection('inicio')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-elevated border border-border-hairline text-text-primary hover:border-guards-red transition-colors uppercase tracking-wider cursor-pointer shrink-0"
        >
          <span>{backToTopLabel}</span>
        </button>
      </div>
    </footer>
  );
}
