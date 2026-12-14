export function Wordmark({ href = '/' }) {
  return <a href={href} className="font-mono text-xl font-medium tracking-[-.11em] no-underline">GRAIN<sup className="ml-0.5 text-[.45em] tracking-normal">®</sup></a>
}

export function Eyebrow({ children }) {
  return <p className="font-mono text-[10px] uppercase tracking-wide text-muted">{children}</p>
}

export function Arrow({ className = '' }) {
  return <span className={`btn-arrow ml-1 inline-block text-acid ${className}`}>↗</span>
}

export const btn = {
  link: 'btn-link group inline-flex items-center font-mono text-xs',
  ghost: 'btn-ghost group font-mono text-xs',
  nav: 'btn-nav',
  solid: 'btn-solid group inline-flex items-center justify-center font-mono text-xs',
  outline: 'btn-outline group inline-flex items-center justify-center gap-3 font-mono text-xs',
  paper: 'btn-paper group inline-flex items-center justify-center gap-3 font-mono text-xs',
  chip: 'btn-chip font-mono',
  card: 'btn-card group text-left',
  icon: 'btn-icon',
  text: 'btn-text',
  underline: 'btn-underline group inline-flex items-center font-mono text-xs underline decoration-acid underline-offset-6',
  toggle: 'btn-toggle',
}
