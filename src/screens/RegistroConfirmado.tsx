import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { BarraSuperior } from '../components/BarraSuperior'
import { Botao } from '../components/Botao'
import { barroPorId } from '../data/barros'
import { doMes, soma, useStore } from '../data/store'
import { kg, nomeMes, peso, reais } from '../data/formato'

// Tela 07 · Registro confirmado
export function RegistroConfirmado() {
  const { registros, desfazer } = useStore()
  const navegar = useNavigate()
  const { state } = useLocation() as { state?: { id?: string } }
  const reg = registros.find((r) => r.id === state?.id)
  if (!reg) return <Navigate to="/" replace />

  const barro = barroPorId(reg.barroId)!
  const hoje = new Date()
  const mes = soma(doMes(registros, hoje.getMonth(), hoje.getFullYear()))

  return (
    <main className="tela tela--verde">
      <BarraSuperior />
      <div className="empurra" />
      <h1 className="titulo titulo--grande entra">Registrado!</h1>
      <p className="confirmacao__linha entra entra--2">
        {peso(reg.gramas)} de {barro.nome} · {reais(reg.valor)}
      </p>
      <p className="confirmacao__apoio entra entra--3">
        Você já usou {kg(mes.gramas)} em {nomeMes(hoje.getMonth())}. Esse valor entra no pagamento do mês que vem.
      </p>
      <button
        className="link link--forte entra entra--3"
        onClick={() => {
          desfazer(reg.id)
          navegar('/registrar', { replace: true })
        }}
      >
        Desfazer registro
      </button>
      <div className="pilha">
        <Botao variante="azul" onClick={() => navegar('/', { replace: true })}>Voltar ao início</Botao>
        <Botao variante="verde-escuro" onClick={() => navegar('/registrar', { replace: true })}>Registrar outro barro</Botao>
      </div>
    </main>
  )
}
