// Ícones de traço simples, na cor do texto ao redor (currentColor).
type P = { tamanho?: number }
const base = (t = 24) => ({ width: t, height: t, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const })

export const IconePessoa = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><circle cx="12" cy="8" r="4" /><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
)
export const IconeMenu = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
)
export const IconeVoltar = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M15 18l-6-6 6-6" /></svg>
)
export const IconeSeta = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M6 9l6 6 6-6" /></svg>
)
export const IconeCalendario = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></svg>
)
export const IconeReposicao = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M20 12a8 8 0 1 1-2.3-5.6" /><path d="M20 4v4h-4" /></svg>
)
export const IconeAsterisco = ({ tamanho = 22 }: P) => (
  <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 1l2.2 6.6L20.5 4l-3.6 6.2L23 12l-6.1 1.8 3.6 6.2-6.3-3.6L12 23l-2.2-6.6L3.5 20l3.6-6.2L1 12l6.1-1.8L3.5 4l6.3 3.6z" />
  </svg>
)
