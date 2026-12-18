import { useNavigate } from 'react-router-dom'
import { IconeFechar } from '../../components/Icones'
import { Empurra, LinhaMenu, Tela } from '../../components/ui'
import { ALUNA } from '../../data/store'

// 05 · Menu (aluno)
export function MenuAluno() {
  const navegar = useNavigate()
  return (
    <Tela tema="azul">
      <div className="cabecalho cabecalho--linha">
        <h1 className="titulo titulo--grande titulo--acento">Menu</h1>
        <button aria-label="Fechar" onClick={() => navegar('/')}><IconeFechar /></button>
      </div>
      <nav className="lista">
        <LinhaMenu titulo="Início" para="/" />
        <LinhaMenu titulo="Registrar barro" para="/registrar" />
        <LinhaMenu titulo="Extrato e pagamentos" apoio="Novembro: R$ 418,40" para="/extrato" />
        <LinhaMenu titulo="Minhas aulas" apoio="Próxima: terça, 19h" para="/aulas" />
        <LinhaMenu titulo="Calendário" apoio="Feriados e recesso de fim de ano" para="/calendario" />
        <LinhaMenu titulo="Regras do ateliê" para="/regras" />
        <LinhaMenu titulo="Meu perfil" apoio={ALUNA.nomeCompleto} para="/menu" />
      </nav>
      <Empurra />
      <button className="link" onClick={() => navegar('/convite')}>Sair</button>
    </Tela>
  )
}
