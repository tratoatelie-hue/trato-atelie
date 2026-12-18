import type { ButtonHTMLAttributes } from 'react'

// Botão com os 4 estados combinados: normal, pressionado (CSS :active),
// desativado e carregando.
type Variante = 'verde' | 'azul' | 'verde-escuro' | 'creme' | 'contorno' | 'laranja' | 'lavanda' | 'verde-bordo' | 'azul-escuro' | 'laranja-creme'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: Variante
  carregando?: boolean
  pequeno?: boolean
}

export function Botao({ variante = 'verde', carregando, pequeno, disabled, children, className = '', ...rest }: Props) {
  return (
    <button
      {...rest}
      disabled={disabled || carregando}
      aria-busy={carregando || undefined}
      className={`botao botao--${variante} ${pequeno ? 'botao--pequeno' : ''} ${carregando ? 'botao--carregando' : ''} ${className}`}
    >
      <span className="botao__texto">{children}</span>
      {carregando && <span className="botao__spinner" aria-hidden />}
    </button>
  )
}
