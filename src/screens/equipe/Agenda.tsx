import { useEffect, useState } from 'react'
import { BarraSuperior } from '../../components/BarraSuperior'
import { Botao } from '../../components/Botao'
import { IconeSetaDireita } from '../../components/Icones'
import { Cabecalho, Caixa, Campo, Chips, Empurra, Interruptor, Painel, Tela } from '../../components/ui'
import { TURMAS_DO_DIA } from '../../data/exemplo'

const SEMANA = [['S', '03'], ['T', '04'], ['Q', '05'], ['Q', '06'], ['S', '07'], ['S', '08']]
const NOME_DIA: Record<string, string> = { '03': 'Segunda', '04': 'Terça', '05': 'Quarta', '06': 'Quinta', '07': 'Sexta', '08': 'Sábado' }

type Etapa = null | 'escolher' | 'com-reposicao' | 'sem-reposicao'

// 19 · Agenda das turmas  (+ 19b, 20b e 20 como painéis)
export function Agenda() {
  const [filtro, setFiltro] = useState<'minhas' | 'todas'>('minhas')
  const [dia, setDia] = useState('04')
  const [etapa, setEtapa] = useState<Etapa>(null)
  const [turmas, setTurmas] = useState<string[]>(TURMAS_DO_DIA.map((t) => t.id))
  const [extra, setExtra] = useState(true)
  const [aviso, setAviso] = useState<string | null>(null)
  const nomeDia = `${NOME_DIA[dia]}, ${dia}/11`
  const alunos = TURMAS_DO_DIA.filter((t) => turmas.includes(t.id)).reduce((s, t) => s + t.ocupadas, 0)

  useEffect(() => {
    if (!aviso) return
    const t = setTimeout(() => setAviso(null), 3000)
    return () => clearTimeout(t)
  }, [aviso])

  function concluir(texto: string) {
    setEtapa(null)
    setAviso(texto)
  }

  return (
    <Tela tema="bordo">
      <BarraSuperior menu="/equipe" />
      <Cabecalho apoio="Novembro" titulo="Agenda" />
      <Chips opcoes={[{ valor: 'minhas', rotulo: 'Minhas turmas' }, { valor: 'todas', rotulo: 'Todas' }]} valor={filtro} onChange={setFiltro} />
      <div className="semana">
        {SEMANA.map(([l, d]) => (
          <button
            key={d}
            className={`semana__dia ${d === dia ? 'semana__dia--sel' : ''}`}
            onClick={() => {
              if (d === dia) setEtapa('escolher')
              setDia(d)
            }}
          >
            <small>{l}</small>
            <strong>{d}</strong>
          </button>
        ))}
      </div>
      <button className="linha-dia" onClick={() => setEtapa('escolher')}>
        <span>{nomeDia}</span>
        <span className="link">Cancelar ou fechar o dia <IconeSetaDireita tamanho={16} /></span>
      </button>
      <div className="lista-cards">
        {TURMAS_DO_DIA.map((t) => (
          <section key={t.id} className="card card--contorno turma">
            <div className="turma__topo">
              <strong>{t.hora} · {t.prof}</strong>
              <small>{t.ocupadas} de {t.total} · {t.ocupadas === t.total ? 'lotada' : `${t.total - t.ocupadas} vaga${t.total - t.ocupadas > 1 ? 's' : ''}`}</small>
            </div>
            {t.nota && <small className="card__apoio">{t.nota}</small>}
          </section>
        ))}
      </div>
      <Empurra />
      <Botao variante="verde-bordo">Adicionar aula, {dia}/11</Botao>

      {aviso && <div className="toast" role="status">{aviso}</div>}

      {/* 19b · O que fazer com o dia */}
      <Painel aberto={etapa === 'escolher'} aoFechar={() => setEtapa(null)}>
        <h2>{nomeDia}</h2>
        <p className="texto-pequeno">3 turmas · 15 alunos. O que você quer fazer com este dia?</p>
        <button className="card card--contorno opcao-dia" onClick={() => setEtapa('com-reposicao')}>
          <span className="linha-acao__textos">
            <strong>Cancelar com reposição</strong>
            <small>Os alunos ganham 1 reposição. Você pode abrir um horário extra.</small>
          </span>
          <IconeSetaDireita tamanho={20} />
        </button>
        <button className="card card--contorno opcao-dia" onClick={() => setEtapa('sem-reposicao')}>
          <span className="linha-acao__textos">
            <strong>Fechar sem reposição</strong>
            <small>Para feriados e dias em que o ateliê fecha. Não gera reposição.</small>
          </span>
          <IconeSetaDireita tamanho={20} />
        </button>
        <Botao variante="verde-bordo" onClick={() => setEtapa(null)}>Voltar</Botao>
      </Painel>

      {/* 20b · Cancelar com reposição */}
      <Painel aberto={etapa === 'com-reposicao'} aoFechar={() => setEtapa(null)}>
        <h2>Cancelar {nomeDia.toLowerCase()} com reposição?</h2>
        <SelecaoTurmas turmas={turmas} setTurmas={setTurmas} />
        <Campo rotulo="Motivo (os alunos verão)" valor="Professora com imprevisto" onChange={() => {}} />
        <div className="aviso aviso--creme">
          <strong>{alunos} alunos ganham 1 reposição</strong>
          <p>Entra na conta de cada aluno e vale por 2 meses, nas turmas da mesma professora.</p>
        </div>
        <Interruptor ligado={extra} onChange={setExtra} rotulo="Abrir horário extra para reposição" apoio="Os alunos verão esse horário primeiro" />
        {extra && (
          <div className="dupla">
            <Campo rotulo="Data" valor="Sáb, 08/11" onChange={() => {}} />
            <Campo rotulo="Horário" valor="10h às 12h" onChange={() => {}} />
          </div>
        )}
        <Botao variante="laranja" disabled={!turmas.length} onClick={() => concluir(`Aulas canceladas · ${alunos} alunos ganharam reposição`)}>Cancelar e dar reposição</Botao>
        <Botao variante="verde-bordo" onClick={() => setEtapa('escolher')}>Voltar</Botao>
      </Painel>

      {/* 20 · Fechar sem reposição */}
      <Painel aberto={etapa === 'sem-reposicao'} aoFechar={() => setEtapa(null)}>
        <h2>Fechar {nomeDia.toLowerCase()} sem reposição?</h2>
        <SelecaoTurmas turmas={turmas} setTurmas={setTurmas} />
        <Campo rotulo="Motivo (os alunos verão)" valor="Feriado" onChange={() => {}} />
        <div className="aviso aviso--creme">
          <strong>{alunos} alunos serão avisados agora</strong>
          <p>Feriados e dias fechados pelo ateliê não geram reposição, conforme as regras.</p>
        </div>
        <Botao variante="laranja" disabled={!turmas.length} onClick={() => concluir(`Dia fechado · ${alunos} alunos avisados`)}>Fechar dia e avisar alunos</Botao>
        <Botao variante="verde-bordo" onClick={() => setEtapa('escolher')}>Voltar</Botao>
      </Painel>
    </Tela>
  )
}

function SelecaoTurmas({ turmas, setTurmas }: { turmas: string[]; setTurmas: (t: string[]) => void }) {
  return (
    <div className="campo-grupo">
      <p className="rotulo">Turmas afetadas</p>
      {TURMAS_DO_DIA.map((t) => (
        <Caixa key={t.id} marcada={turmas.includes(t.id)} onChange={(v) => setTurmas(v ? [...turmas, t.id] : turmas.filter((x) => x !== t.id))}>
          {t.hora} · {t.prof}
        </Caixa>
      ))}
    </div>
  )
}
