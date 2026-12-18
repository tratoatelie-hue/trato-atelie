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
export const IconeSetaDireita = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M9 6l6 6-6 6" /></svg>
)
export const IconeFechar = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M6 6l12 12M18 6L6 18" /></svg>
)
export const IconeLapis = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M4 20l1-5L15.5 4.5a2.1 2.1 0 0 1 3 3L8 18l-4 2z" /></svg>
)
export const IconeCompartilhar = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M12 3v12M8 7l4-4 4 4" /><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1" /></svg>
)
export const IconeMaisQuadrado = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M12 8v8M8 12h8" /></svg>
)
export const IconeCheck = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
)
export const IconeCopiar = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></svg>
)
export const IconeAlerta = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M12 4l9 16H3z" /><path d="M12 10v4M12 17v.5" /></svg>
)
export const IconeCadeado = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
)
export const IconeTablet = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M11 18h2" /></svg>
)
export const IconeBalanca = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M4 20h16M6 20l2-11h8l2 11M10 9V6a2 2 0 0 1 4 0v3" /></svg>
)
export const IconeToque = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><circle cx="12" cy="12" r="3" /><circle cx="12" cy="12" r="7.5" strokeDasharray="2 3" /></svg>
)
export const IconeApagar = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z" /><path d="M12 9l6 6M18 9l-6 6" /></svg>
)
export const IconeLixeira = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>
)
export const IconeCamera = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1.2-2h6.6l1.2 2h2A1.5 1.5 0 0 1 20 8.5V18a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18z" /><circle cx="12" cy="13" r="3.5" /></svg>
)
export const IconeBusca = ({ tamanho }: P) => (
  <svg {...base(tamanho)}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
)
export const IconeAsterisco = ({ tamanho = 22 }: P) => (
  <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 1l2.2 6.6L20.5 4l-3.6 6.2L23 12l-6.1 1.8 3.6 6.2-6.3-3.6L12 23l-2.2-6.6L3.5 20l3.6-6.2L1 12l6.1-1.8L3.5 4l6.3 3.6z" />
  </svg>
)
