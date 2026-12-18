import { useState } from 'react'
import { BarraSuperior } from '../../components/BarraSuperior'
import { Cabecalho, Chips, Etiqueta, Tela } from '../../components/ui'
import { FERIADOS_2027 } from '../../data/exemplo'

// 27 · Calendário (aluno)
export function Calendario() {
  const [ano, setAno] = useState<'2026' | '2027'>('2027')
  return (
    <Tela tema="lavanda" className="tela--longa">
      <BarraSuperior voltar={{ rotulo: 'Menu', para: '/menu' }} />
      <Cabecalho titulo="Calendário" apoio="Dias sem aula no ateliê" />
      <section className="card card--escuro recesso">
        <Etiqueta tipo="ok">Agora</Etiqueta>
        <h2 className="recesso__titulo">Recesso de fim de ano</h2>
        <p>O ateliê está fechado de <strong>21/12/2026 a 03/01/2027</strong>. As aulas voltam na segunda, <strong>04/01</strong>.</p>
      </section>
      <Chips opcoes={[{ valor: '2026', rotulo: '2026' }, { valor: '2027', rotulo: '2027' }]} valor={ano} onChange={setAno} />
      <div className="card card--branco texto-pequeno"><span><strong>Não há aula em feriados</strong> e essas aulas não são repostas. A mensalidade continua a mesma.</span></div>
      {ano === '2026' ? (
        <p className="texto-pequeno">Os feriados de 2026 já passaram. Veja 2027.</p>
      ) : (
        FERIADOS_2027.map(([mes, dias]) => (
          <div key={mes} className="mes">
            <p className="sobretitulo">{mes}</p>
            <div className="card card--branco mes__dias">
              {dias.map((d) => (
                <div key={d.dia + d.nome} className="feriado">
                  <span className={`feriado__data ${d.recesso ? 'feriado__data--recesso' : ''}`}><strong>{d.dia}</strong><small>{d.sem}</small></span>
                  <span className="linha-acao__textos"><strong>{d.nome}</strong><small>{d.tipo}</small></span>
                  {d.recesso && <Etiqueta tipo="ok">Recesso</Etiqueta>}
                </div>
              ))}
            </div>
          </div>
        ))
      )}
      <p className="texto-pequeno">A equipe atualiza este calendário. Mudanças aparecem aqui e no aviso do início.</p>
    </Tela>
  )
}
