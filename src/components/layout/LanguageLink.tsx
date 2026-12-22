import { useLanguage } from '../../i18n/useLanguage';

// A plain link, not a router one: each language has its own HTML file with its own title and tags.
export function LanguageLink({ className }: { className?: string }) {
  const { t, otherPath, otherLang } = useLanguage();
  return (
    <a href={otherPath} lang={otherLang} hrefLang={otherLang} className={className}>
      {t.otherLanguage}
    </a>
  );
}
