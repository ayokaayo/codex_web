import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import { LanguageLink } from '../layout/LanguageLink';

export function Footer() {
    const { t, localPath } = useLanguage();

    return (
        <footer className="relative py-6 px-4 border-t border-white/10 glass-heavy">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                    <Link to={localPath('/privacy')} className="font-garamond text-sm text-text-secondary hover:text-gold transition-colors">{t.links.privacy}</Link>
                    <Link to={localPath('/terms')} className="font-garamond text-sm text-text-secondary hover:text-gold transition-colors">{t.links.terms}</Link>
                    <Link to={localPath('/delete-account')} className="font-garamond text-sm text-text-secondary hover:text-gold transition-colors">{t.links.deleteData}</Link>
                    <a href="mailto:hi@codextarot.com" className="font-garamond text-sm text-text-secondary hover:text-gold transition-colors">{t.links.support}</a>
                    <LanguageLink className="font-garamond text-sm text-text-secondary hover:text-gold transition-colors" />
                </div>

                <div className="flex flex-col md:items-end items-center gap-1">
                    <h2 className="font-cinzel text-lg text-gold">CODEX TAROT</h2>
                    <p className="font-garamond text-text-muted text-xs">
                        © {new Date().getFullYear()} Codex Tarot. {t.rights}
                    </p>
                    <p className="font-garamond text-text-muted text-xs">
                        {t.cardIllustrations} <a href="https://cbdtarot.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-gold transition-colors">{t.deckCredit}</a> (<a href="https://creativecommons.org/licenses/by-nc-sa/3.0/" target="_blank" rel="noopener noreferrer" className="underline hover:text-gold transition-colors">CC BY-NC-SA 3.0</a>)
                    </p>
                </div>
            </div>
        </footer>
    );
}
