import { Link } from 'react-router-dom';

export function Footer() {
    return (
        <footer className="relative py-6 px-4 border-t border-white/10 glass-heavy">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex gap-6">
                    <Link to="/privacy" className="font-garamond text-sm text-text-secondary hover:text-gold transition-colors">Privacy Policy</Link>
                    <Link to="/terms" className="font-garamond text-sm text-text-secondary hover:text-gold transition-colors">Terms of Service</Link>
                    <Link to="/delete-account" className="font-garamond text-sm text-text-secondary hover:text-gold transition-colors">Delete Your Data</Link>
                    <a href="mailto:hi@codextarot.com" className="font-garamond text-sm text-text-secondary hover:text-gold transition-colors">Support</a>
                </div>

                <div className="flex flex-col md:items-end items-center gap-1">
                    <h2 className="font-cinzel text-lg text-gold">CODEX TAROT</h2>
                    <p className="font-garamond text-text-muted text-xs">
                        © {new Date().getFullYear()} Codex Tarot. All rights reserved.
                    </p>
                    <p className="font-garamond text-text-muted text-xs">
                        Card illustrations: <a href="https://cbdtarot.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-gold transition-colors">CBD Tarot de Marseille by Dr. Yoav Ben-Dov, www.cbdtarot.com</a> (<a href="https://creativecommons.org/licenses/by-nc-sa/3.0/" target="_blank" rel="noopener noreferrer" className="underline hover:text-gold transition-colors">CC BY-NC-SA 3.0</a>)
                    </p>
                </div>
            </div>
        </footer>
    );
}
