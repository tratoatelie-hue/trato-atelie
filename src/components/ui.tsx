import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { IconeSetaDireita } from './Icones'

// Peças reutilizadas em várias telas. Cada uma herda as cores do "tema" da tela
// (azul, verde, lavanda, creme ou bordô), definido em <Tela tema="...">.

export type Tema = 'azul' | 'verde' | 'lavanda' | 'creme' | 'bordo'

export function Tela({ tema = 'azul', children, className = '' }: { tema?: Tema; children: ReactNode; className?: string }) {
  return <main className={`tela tema-${tema} ${className}`}>{children}</main>
}

export function Cabecalho({ apoio, titulo, grande, acento }: { apoio?: ReactNode; titulo: ReactNode; grande?: boolean; acento?: boolean }) {
  return (
    <div className="cabecalho">
      {apoio && <p className="cabecalho__apoio">{apoio}</p>}
      <h1 className={`titulo ${grande ? 'titulo--grande' : ''} ${acento ? 'titulo--acento' : ''}`}>{titulo}</h1>
    </div>
  )
}

/** Linha de menu/configuração: título, apoio opcional e seta. */
export function LinhaMenu({ titulo, apoio, para, onClick }: { titulo: string; apoio?: string; para?: string; onClick?: () => void }) {
  const corpo = (
    <>
      <span className="linha-menu__textos">
        <span className="linha-menu__titulo">{titulo}</span>
        {apoio && <span className="linha-menu__apoio">{apoio}</span>}
      </span>
      <IconeSetaDireita tamanho={20} />
    </>
  )
  return para ? (
    <Link to={para} className="linha-menu">{corpo}</Link>
  ) : (
    <button className="linha-menu" onClick={onClick}>{corpo}</button>
  )
}

export function Chips<T extends string>({ opcoes, valor, onChange }: { opcoes: { valor: T; rotulo: string }[]; valor: T; onChange: (v: T) => void }) {
  return (
    <div className="chips" role="tablist">
      {opcoes.map((o) => (
        <button key={o.valor} role="tab" aria-selected={o.valor === valor} className={`chip ${o.valor === valor ? 'chip--ativo' : ''}`} onClick={() => onChange(o.valor)}>
          {o.rotulo}
        </button>
      ))}
    </div>
  )
}

export function Campo({ rotulo, valor, onChange, tipo = 'text', placeholder, seta, inputMode, aoConfirmar }: {
  rotulo: string; valor: string; onChange?: (v: string) => void; tipo?: string; placeholder?: string; seta?: boolean; inputMode?: 'text' | 'numeric' | 'tel' | 'email'
  /** O que a tecla "Ir"/Enter do teclado faz neste campo (normalmente, o mesmo que o botão principal). */
  aoConfirmar?: () => void
}) {
  return (
    <label className="campo">
      <span className="rotulo">{rotulo}</span>
      <span className="campo__caixa">
        <input type={tipo} value={valor} placeholder={placeholder} inputMode={inputMode} onChange={(e) => onChange?.(e.target.value)} readOnly={!onChange}
          enterKeyHint={aoConfirmar ? 'go' : 'next'}
          onKeyDown={(e) => { if (e.key === 'Enter' && aoConfirmar) { e.preventDefault(); (e.target as HTMLInputElement).blur(); aoConfirmar() } }} />
        {seta && <IconeSetaDireita tamanho={20} />}
      </span>
    </label>
  )
}

export function Interruptor({ ligado, onChange, rotulo, apoio }: { ligado: boolean; onChange: (v: boolean) => void; rotulo: string; apoio?: string }) {
  return (
    <button className="interruptor-linha" role="switch" aria-checked={ligado} onClick={() => onChange(!ligado)}>
      <span className="linha-menu__textos">
        <span className="interruptor-linha__titulo">{rotulo}</span>
        {apoio && <span className="linha-menu__apoio">{apoio}</span>}
      </span>
      <span className={`interruptor ${ligado ? 'interruptor--ligado' : ''}`}><span /></span>
    </button>
  )
}

export function Caixa({ marcada, onChange, children }: { marcada: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <button className="caixa-linha" role="checkbox" aria-checked={marcada} onClick={() => onChange(!marcada)}>
      <span className={`caixa ${marcada ? 'caixa--marcada' : ''}`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      </span>
      <span>{children}</span>
    </button>
  )
}

export function Etiqueta({ tipo = 'neutra', children }: { tipo?: 'verde' | 'lavanda' | 'laranja' | 'neutra' | 'atraso' | 'ok' | 'pendente'; children: ReactNode }) {
  return <span className={`etiqueta etiqueta--${tipo}`}>{children}</span>
}

/**
 * Painel que sobe de baixo (bottom sheet). Mostra a tela de trás escurecida.
 * Fecha tocando fora ou no puxador.
 */
export function Painel({ aberto, aoFechar, children, tema = 'bordo' }: { aberto: boolean; aoFechar: () => void; children: ReactNode; tema?: Tema }) {
  const [montado, setMontado] = useState(aberto)
  useEffect(() => {
    if (aberto) setMontado(true)
    else {
      const t = setTimeout(() => setMontado(false), 260)
      return () => clearTimeout(t)
    }
  }, [aberto])
  if (!montado) return null
  return (
    <div className={`painel-fundo ${aberto ? 'painel-fundo--aberto' : ''}`} onClick={aoFechar}>
      <div className={`painel tema-${tema} ${aberto ? 'painel--aberto' : ''}`} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal>
        <button className="painel__puxador" aria-label="Fechar" onClick={aoFechar} />
        {children}
      </div>
    </div>
  )
}

export const Empurra = () => <div className="empurra" />
