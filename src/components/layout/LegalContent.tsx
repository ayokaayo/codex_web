import type { ReactNode } from 'react';

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="font-cinzel text-xl md:text-2xl text-gold mb-4">{title}</h2>
      <div className="font-garamond text-text-primary leading-relaxed space-y-4">{children}</div>
    </section>
  );
}

export function List({ children }: { children: ReactNode }) {
  return <ul className="space-y-3">{children}</ul>;
}

export function ListItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="text-gold mt-1">✦</span>
      <span>{children}</span>
    </li>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      className="text-gold hover:text-gold-bright underline transition-colors"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}
