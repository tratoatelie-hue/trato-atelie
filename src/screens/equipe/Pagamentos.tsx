import { useState } from 'react'
import { BarraSuperior } from '../../components/BarraSuperior'
import { IconeBusca, IconeSeta } from '../../components/Icones'
import { Cabecalho, Chips, Etiqueta, Tela } from '../../components/ui'
import { PAGAMENTOS, PROFESSORAS, type StatusPagamento } from '../../data/exemplo'
import { reais } from '../../data/formato'

const ROTULO: Record<StatusPagamento, [string, 'atraso' | 'ok' | 'pendente' | 'neutra']> = {
  atrasado: ['Atrasado', 'atraso'],
  pago: ['Pago', 'ok'],
  pendente: ['Pendente', 'pendente'],
  prazo: ['Prazo combinado', 'neutra'],
}

// 17 · Painel de pagamentos (equipe)
export function PainelPagamentos() {
  const [status, setStatus] = useState<'todos' | StatusPagamento>('todos')
  const [prof, setProf] = useState('todos')
  const [busca, setBusca] = useState('')
  const [aberto, setAberto] = useState<string | null>('Marina Alves')
  const [pagos, setPagos] = useState<string[]>([])

  const conta = (s: StatusPagamento) => PAGAMENTOS.filter((p) => p.status === s).length
  const lista = PAGAMENTOS.map((p) => (pagos.includes(p.nome) ? { ...p, status: 'pago' as const } : p)).filter(
    (p) => (status === 'todos' || p.status === status) && (prof === 'todos' || p.prof === prof) && p.nome.toLowerCase().includes(busca.toLowerCase()),
  )

  return (
    <Tela tema="azul">
      <BarraSuperior menu="/equipe" />
      <Cabecalho apoio="Trato Ateliê · Novembro" titulo="Alunos" acento />
      <label className="busca"><IconeBusca tamanho={20} /><input placeholder="Buscar aluno" value={busca} onChange={(e) => setBusca(e.target.value)} /></label>
      <p className="rotulo">Pagamento</p>
      <div className="chips--creme">
      <Chips
        opcoes={[
          { valor: 'todos', rotulo: `Todos ${PAGAMENTOS.length}` },
          { valor: 'pago', rotulo: `Pagos ${conta('pago')}` },
          { valor: 'pendente', rotulo: `Pendentes ${conta('pendente')}` },
          { valor: 'atrasado', rotulo: `Atrasados ${conta('atrasado')}` },
        ]}
        valor={status}
        onChange={setStatus}
      />
      </div>
      <p className="rotulo">Professor</p>
      <div className="chips--creme"><Chips opcoes={[{ valor: 'todos', rotulo: 'Todos' }, ...PROFESSORAS.map((p) => ({ valor: p, rotulo: p }))]} valor={prof} onChange={setProf} /></div>
      <div className="lista-cards">
        {lista.map((p) => {
          const [rot, tipo] = ROTULO[p.status]
          const exp = aberto === p.nome
          return (
            <section key={p.nome} className={`card aluno-card ${exp ? 'aluno-card--aberto' : ''}`}>
              <button className="aluno-card__topo" onClick={() => setAberto(exp ? null : p.nome)} aria-expanded={exp}>
                <span className="avatar avatar--pequeno">{p.nome[0]}</span>
                <span className="linha-acao__textos">
                  <strong>{p.nome}</strong>
                  <small>{reais(p.valor)} · {p.vence}</small>
                </span>
                <Etiqueta tipo={tipo}>{rot}</Etiqueta>
                <span className={`seletor__seta ${exp ? 'seletor__seta--aberta' : ''}`}><IconeSeta tamanho={20} /></span>
              </button>
              {exp && (
                <div className="aluno-card__corpo">
                  <p className="sobretitulo">Histórico</p>
                  <ul className="historico">
                    {(p.historico ?? [['01/11', 'Extrato enviado pelo app']]).map(([d, t]) => (
                      <li key={d + t}><span>{d}</span>{t}</li>
                    ))}
                  </ul>
                  <label className="comentario"><input placeholder="Adicionar comentário…" /><button>Enviar</button></label>
                  <div className="dupla">
                    <button className="botao botao--verde botao--pequeno" onClick={() => setPagos([...pagos, p.nome])}>Marcar como pago</button>
                    <button className="botao botao--pequeno botao--contorno">Pausar lembretes</button>
                  </div>
                </div>
              )}
            </section>
          )
        })}
        {lista.length === 0 && <p className="texto-pequeno">Nenhum aluno com esse filtro.</p>}
      </div>
    </Tela>
  )
}
