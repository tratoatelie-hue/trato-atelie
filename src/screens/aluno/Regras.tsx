import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarraSuperior } from '../../components/BarraSuperior'
import { Botao } from '../../components/Botao'
import { IconeAsterisco, IconeLapis, IconeSeta } from '../../components/Icones'
import { TextoRico } from '../../components/TextoRico'
import { Caixa, Tela } from '../../components/ui'
import { ENCERRAMENTO, INTRO, REGRAS, VERSAO_REGRAS } from '../../data/regras'

// Corpo comum das telas 03 (aceite) e 16 (leitura).
function Documento({ modo }: { modo: 'aceite' | 'leitura' }) {
  const ir = (n: string) => document.getElementById('secao-' + n)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return (
    <>
      <section className="regras-capa">
        <p className="sobretitulo">Regras & boas-vindas</p>
        <h1 className="titulo">{modo === 'aceite' ? 'Antes de começar, leia nossos combinados' : 'Regras do ateliê'}</h1>
        <p className="texto-pequeno">Versão de {VERSAO_REGRAS} · leitura de 6 min</p>
      </section>
      {modo === 'leitura' && (
        <section className="aviso aviso--lavanda">
          <strong>Você aceitou esta versão em {VERSAO_REGRAS}.</strong>
          <span>Quando as regras mudarem, avisamos aqui e pedimos um novo aceite.</span>
        </section>
      )}
      <section className="regras-intro">
        <IconeLapis tamanho={36} />
        <p className="regras-intro__grande">{INTRO[0]}</p>
        <p>{INTRO[1]}</p>
        <p className="link--forte">{INTRO[2]}</p>
      </section>
      <nav className="regras-sumario">
        <p className="sobretitulo">Nesta página</p>
        {REGRAS.map((s) => (
          <button key={s.n} onClick={() => ir(s.n)}>
            <span className="regras-sumario__n">{s.n}</span>
            <span className="regras-sumario__t">{s.titulo}</span>
            <IconeSeta tamanho={18} />
          </button>
        ))}
      </nav>
      {REGRAS.map((s) => (
        <section key={s.n} id={'secao-' + s.n} className="regras-secao">
          <p className="regras-secao__n"><IconeAsterisco tamanho={14} /> {s.n}</p>
          <h2>{s.titulo}</h2>
          {s.partes.map((p, i) => (
            <div key={i} className="regras-parte">
              {p.rotulo && <p className="sobretitulo">{p.rotulo}</p>}
              {p.paragrafos.map((t, j) => <TextoRico key={j} texto={t} />)}
            </div>
          ))}
        </section>
      ))}
      <section className="regras-fim">
        <p className="regras-fim__titulo">{ENCERRAMENTO.titulo}</p>
        {ENCERRAMENTO.textos.map((t, i) => <TextoRico key={i} texto={t} />)}
        <IconeAsterisco tamanho={26} />
        {ENCERRAMENTO.letraMiuda.map((t, i) => <p key={i} className="regras-fim__miuda">{t}</p>)}
      </section>
    </>
  )
}

// 03 · Regras e aceite
export function RegrasAceite() {
  const navegar = useNavigate()
  const [aceito, setAceito] = useState(false)
  return (
    <Tela tema="creme" className="tela--longa">
      <BarraSuperior simples />
      <Documento modo="aceite" />
      <div className="card card--branco">
        <Caixa marcada={aceito} onChange={setAceito}>Li e concordo com as regras do ateliê</Caixa>
      </div>
      <Botao variante="azul" disabled={!aceito} onClick={() => navegar('/')}>Aceitar e entrar</Botao>
    </Tela>
  )
}

// 16 · Regras do ateliê (leitura)
export function RegrasLeitura() {
  return (
    <Tela tema="creme" className="tela--longa">
      <BarraSuperior voltar={{ rotulo: 'Menu', para: '/menu' }} />
      <Documento modo="leitura" />
      <p className="texto-pequeno">Dúvidas? Fale com a Katherine na próxima aula.</p>
    </Tela>
  )
}
