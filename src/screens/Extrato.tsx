import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarraSuperior } from '../components/BarraSuperior'
import { Botao } from '../components/Botao'
import { FotoBarro } from '../components/FotoBarro'
import { barroPorId } from '../data/barros'
import { MENSALIDADE, doMes, soma, useStore } from '../data/store'
import { NomeMes, diaMes, kg, nomeMes, peso, reais } from '../data/formato'

// Tela 08 · Extrato do mês. O pagamento de um mês = mensalidade + barro do mês anterior.
export function Extrato() {
  const { registros } = useStore()
  const navegar = useNavigate()
  const hoje = new Date()
  const meses = [0, 1, 2].map((i) => new Date(hoje.getFullYear(), hoje.getMonth() - i, 1))
  const [sel, setSel] = useState(0)
  const ref = meses[sel]
  const ant = new Date(ref.getFullYear(), ref.getMonth() - 1, 1)
  const regs = doMes(registros, ant.getMonth(), ant.getFullYear()).sort((a, b) => b.data.localeCompare(a.data))
  const barro = soma(regs)
  const total = MENSALIDADE + barro.valor

  return (
    <main className="tela tema-azul">
      <BarraSuperior voltar={{ rotulo: 'Início', para: '/' }} />
      <div className="cabecalho">
        <p className="cabecalho__apoio">{NomeMes(ref.getMonth())} · vence 05/{String(ref.getMonth() + 1).padStart(2, '0')}</p>
        <h1 className="titulo">Extrato</h1>
      </div>

      <div className="chips" role="tablist">
        {meses.map((m, i) => (
          <button key={i} role="tab" aria-selected={i === sel} className={`chip ${i === sel ? 'chip--ativo' : ''}`} onClick={() => setSel(i)}>
            {NomeMes(m.getMonth())}
          </button>
        ))}
      </div>

      <section className="resumo">
        <div className="resumo__linha"><span>Mensalidade</span><span>{reais(MENSALIDADE)}</span></div>
        <div className="resumo__linha"><span>Barro de {nomeMes(ant.getMonth())} ({kg(barro.gramas)})</span><span>{reais(barro.valor)}</span></div>
        <hr className="resumo__divisor" />
        <div className="resumo__linha resumo__linha--total"><span>Total</span><span className="valor-verde">{reais(total)}</span></div>
      </section>

      <p className="link link--forte">Como este valor é calculado?</p>
      <p className="rotulo">Registros de barro de {nomeMes(ant.getMonth())}</p>

      <ul className="registros">
        {regs.length === 0 && <li className="registros__vazio">Nenhum registro neste mês.</li>}
        {regs.map((r) => {
          const b = barroPorId(r.barroId)!
          return (
            <li key={r.id} className="registro">
              <span className="registro__data">{diaMes(r.data)}</span>
              <FotoBarro barro={b} className="foto-barro--mini" />
              <span className="registro__textos">
                <span className="registro__nome">{b.nome}</span>
                <span className="registro__peso">{peso(r.gramas)}</span>
              </span>
              <span className="registro__valor">{reais(r.valor)}</span>
            </li>
          )
        })}
      </ul>

      <div className="empurra" />
      <Botao variante="verde" onClick={() => navegar('/pix')}>Pagar {reais(total)}</Botao>
    </main>
  )
}
