import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { BarraSuperior } from '../../components/BarraSuperior'
import { Botao } from '../../components/Botao'
import { IconeAlerta } from '../../components/Icones'
import { Cabecalho, Chips, Empurra, Etiqueta, Painel, Tela } from '../../components/ui'
import { MINHAS_AULAS, VAGAS, type Aula } from '../../data/exemplo'

const DIA: Record<string, string> = { Seg: 'segunda', Ter: 'terça', Qua: 'quarta', Qui: 'quinta', Sex: 'sexta', Sáb: 'sábado' }

/** "Ter, 11/11" → "terça, 11/11" */
const extenso = (d: string) => { const [a, b] = d.split(', '); return `${DIA[a] ?? a}, ${b}` }

const ETIQUETA: Record<Aula['status'], [string, 'verde' | 'lavanda' | 'laranja']> = {
  agendada: ['Agendada', 'verde'],
  reposicao: ['Reposição', 'lavanda'],
  fechado: ['Fechado', 'laranja'],
}

// 11 · Minhas aulas  (+ 12 e 13: painéis de cancelamento)
export function MinhasAulas() {
  const navegar = useNavigate()
  const [aula, setAula] = useState<Aula | null>(null)
  // No protótipo, a primeira aula está a menos de 24h (tela 13); as outras, a mais (tela 12).
  const menosDe24h = aula?.id === 'a1'

  return (
    <Tela tema="bordo">
      <BarraSuperior />
      <Cabecalho apoio="Turma de terça, 19h · Katherine" titulo="Minhas aulas" />
      <section className="card card--verde-escuro linha-acao">
        <div className="linha-acao__textos">
          <p className="linha-acao__titulo">1 reposição disponível</p>
          <p className="card__apoio">Use até 20/12 · 1 de 2 usadas este mês</p>
        </div>
        <Link to="/reposicao" className="link">Agendar</Link>
      </section>
      <p className="rotulo">Próximas aulas</p>
      <div className="lista-cards">
        {MINHAS_AULAS.map((a) => {
          const [rot, tipo] = ETIQUETA[a.status]
          return (
            <button key={a.id} className={`card card--contorno aula ${aula?.id === a.id ? 'aula--sel' : ''}`} disabled={a.status !== 'agendada'} onClick={() => setAula(a)}>
              <span className="linha-acao__textos">
                <span className="aula__dia">{a.data}</span>
                <span className="card__apoio">{a.prof ? `${a.hora} · ${a.prof}` : a.hora}</span>
              </span>
              <Etiqueta tipo={tipo}>{rot}</Etiqueta>
            </button>
          )
        })}
      </div>
      <p className="texto-pequeno">Toque numa aula agendada para cancelar.</p>

      <Painel aberto={!!aula && !menosDe24h} aoFechar={() => setAula(null)}>
        <h2>Cancelar a aula de {DIA[aula?.data.split(',')[0] ?? ''] ?? ''}?</h2>
        <p className="texto-pequeno">{aula?.data} · {aula?.hora} · {aula?.prof}</p>
        <div className="aviso aviso--creme">
          <strong>Você ganha 1 reposição</strong>
          <p>Faltam mais de 24h para a aula. Em seguida você escolhe o dia da reposição, ou guarda para remarcar depois.</p>
        </div>
        <Botao variante="lavanda" onClick={() => navegar('/reposicao', { state: { cancelada: aula?.data } })}>Cancelar aula</Botao>
        <Botao variante="verde-bordo" onClick={() => setAula(null)}>Manter a aula</Botao>
      </Painel>

      <Painel aberto={!!aula && menosDe24h} aoFechar={() => setAula(null)}>
        <h2 className="com-icone"><IconeAlerta tamanho={24} /> Faltam 18h para a aula</h2>
        <p className="texto-pequeno">Pelas regras do ateliê, cancelamentos com menos de 24h não geram reposição.</p>
        <Link to="/regras" className="link link--forte link--laranja">Ver regras do ateliê</Link>
        <Botao variante="lavanda" onClick={() => navegar('/aula-cancelada', { state: { aula } })}>Cancelar mesmo assim</Botao>
        <Botao variante="verde-bordo" onClick={() => setAula(null)}>Manter a aula</Botao>
      </Painel>
    </Tela>
  )
}

// 14 · Escolher reposição
export function EscolherReposicao() {
  const navegar = useNavigate()
  const { state } = useLocation() as { state?: { cancelada?: string } }
  const [semana, setSemana] = useState<'0' | '1' | '2'>('0')
  const [sel, setSel] = useState<string | null>(null)
  const lista = VAGAS.filter((v) => String(v.semana) === semana)
  const escolhida = VAGAS.find((v) => v.id === sel)
  return (
    <Tela tema="bordo">
      <BarraSuperior voltar={{ rotulo: 'Minhas aulas', para: '/aulas' }} direita={<span />} />
      <Cabecalho apoio="Turmas da Katherine com vaga" titulo="Escolha sua reposição" />
      {state?.cancelada && <p className="texto-pequeno">Sua aula de {extenso(state.cancelada)} foi cancelada. Escolha quando repor.</p>}
      <div className="chips--laranja"><Chips opcoes={[{ valor: '0', rotulo: 'Esta semana' }, { valor: '1', rotulo: 'Próxima' }, { valor: '2', rotulo: 'Em 2 semanas' }]} valor={semana} onChange={(v) => { setSemana(v); setSel(null) }} /></div>
      <div className="lista-cards">
        {lista.map((v) => (
          <button key={v.id} disabled={v.vagas === 0} className={`card card--contorno vaga ${sel === v.id ? 'vaga--sel' : ''}`} onClick={() => setSel(v.id)}>
            <span className="linha-acao__textos">
              <span className="aula__dia">{v.dia}</span>
              <span className="card__apoio">{v.hora} · {v.prof}</span>
            </span>
            <span className="vaga__qtd">{v.vagas === 0 ? 'Lotada' : `${v.vagas} vaga${v.vagas > 1 ? 's' : ''}`}</span>
          </button>
        ))}
      </div>
      <p className="texto-pequeno">Só aparecem turmas da sua professora, até 20/12 (validade da sua reposição).</p>
      <Empurra />
      <Botao variante="laranja-creme" disabled={!escolhida} onClick={() => navegar('/reposicao-ok', { state: escolhida })}>
        {escolhida ? `Confirmar ${extenso(escolhida.dia)}` : 'Escolha um horário'}
      </Botao>
      {state?.cancelada && <Botao variante="lavanda" onClick={() => navegar('/reposicao-guardada', { replace: true })}>Remarcar depois</Botao>}
    </Tela>
  )
}

// 15 · Reposição confirmada
export function ReposicaoConfirmada() {
  const navegar = useNavigate()
  return (
    <Tela tema="verde">
      <BarraSuperior />
      <Empurra />
      <h1 className="titulo titulo--grande entra">Reposição agendada</h1>
      <p className="confirmacao__linha entra entra--2">Quarta, 05/11 · 10h · Katherine</p>
      <p className="confirmacao__apoio entra entra--3">A Katherine recebe um aviso. Se precisar cancelar, vale a mesma regra das 24h.</p>
      <Empurra />
      <Botao variante="azul" onClick={() => navegar('/aulas', { replace: true })}>Ver minhas aulas</Botao>
    </Tela>
  )
}

// 13b · Aula cancelada (sem reposição)
export function AulaCancelada() {
  const navegar = useNavigate()
  const { state } = useLocation() as { state?: { aula?: Aula } }
  const a = state?.aula ?? MINHAS_AULAS[0]
  return (
    <Tela tema="bordo">
      <BarraSuperior />
      <Empurra />
      <h1 className="titulo titulo--grande entra">Aula cancelada</h1>
      <p className="confirmacao__linha entra entra--2">{a.data} · {a.hora} · {a.prof}</p>
      <p className="confirmacao__apoio entra entra--3">Como faltavam menos de 24h, essa aula não gera reposição. A {a.prof} já foi avisada.</p>
      <Empurra />
      <Botao variante="lavanda" onClick={() => navegar('/aulas', { replace: true })}>Ver minhas aulas</Botao>
    </Tela>
  )
}

// 14b · Aula cancelada (reposição guardada para remarcar depois)
export function ReposicaoGuardada() {
  const navegar = useNavigate()
  return (
    <Tela tema="verde">
      <BarraSuperior />
      <Empurra />
      <h1 className="titulo titulo--grande entra">Aula cancelada</h1>
      <p className="confirmacao__linha entra entra--2">Você tem 1 reposição guardada</p>
      <p className="confirmacao__apoio entra entra--3">Use até 04/01, nas turmas da Katherine. Para remarcar, toque em Agendar em Minhas aulas.</p>
      <Empurra />
      <Botao variante="azul" onClick={() => navegar('/aulas', { replace: true })}>Ver minhas aulas</Botao>
    </Tela>
  )
}
