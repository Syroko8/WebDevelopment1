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
    <footer>
      <div>
        <p>{summary}</p>
        <button type="button" onClick={() => onScrollToSection('inicio')}>
          <span>{backToTopLabel}</span>
        </button>
      </div>
    </footer>
  );
}
