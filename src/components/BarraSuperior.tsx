import { useNavigate } from 'react-router-dom'
import { IconeMenu, IconePessoa, IconeVoltar } from './Icones'

// Barra do topo: logo + ícones, ou "voltar" com o nome da tela anterior.
export function BarraSuperior({ voltar }: { voltar?: { rotulo: string; para: string } }) {
  const navegar = useNavigate()
  if (voltar) {
    return (
      <header className="barra">
        <button className="barra__voltar" onClick={() => navegar(voltar.para)}>
          <IconeVoltar tamanho={22} /> {voltar.rotulo}
        </button>
      </header>
    )
  }
  return (
    <header className="barra">
      <span className="barra__logo">trato ateliê</span>
      <div className="barra__acoes">
        <button aria-label="Área do aluno"><IconePessoa /></button>
        <button aria-label="Menu"><IconeMenu /></button>
      </div>
    </header>
  )
}
