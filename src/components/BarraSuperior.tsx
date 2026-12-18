import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconeAsterisco, IconeMenu, IconePessoa, IconeVoltar } from './Icones'

// Barra do topo. Três jeitos:
// - padrão: logo + ícones de perfil e menu
// - voltar: seta com o nome da tela anterior (e algo à direita, se precisar)
// - simples: logo + asterisco (telas de boas-vindas)
type Props = { voltar?: { rotulo: string; para: string }; simples?: boolean; direita?: ReactNode; menu?: string }

export function BarraSuperior({ voltar, simples, direita, menu = '/menu' }: Props) {
  const navegar = useNavigate()
  if (voltar) {
    return (
      <header className="barra">
        <button className="barra__voltar" onClick={() => navegar(voltar.para)}>
          <IconeVoltar tamanho={22} /> {voltar.rotulo}
        </button>
        {direita ?? <span className="barra__asterisco"><IconeAsterisco /></span>}
      </header>
    )
  }
  return (
    <header className="barra">
      <span className="barra__logo">trato ateliê</span>
      {simples ? (
        <span className="barra__asterisco"><IconeAsterisco /></span>
      ) : (
        <div className="barra__acoes">
          <button aria-label="Meu perfil" onClick={() => navegar(menu)}><IconePessoa /></button>
          <button aria-label="Menu" onClick={() => navegar(menu)}><IconeMenu /></button>
        </div>
      )}
    </header>
  )
}
