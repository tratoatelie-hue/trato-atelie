import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Botao } from '../../components/Botao'
import { FotoBarro } from '../../components/FotoBarro'
import { IconeApagar, IconeBalanca, IconeCadeado, IconeFechar, IconeTablet, IconeToque, IconeVoltar } from '../../components/Icones'
import { BARROS, barroPorId, custo } from '../../data/barros'
import { peso, reais } from '../../data/formato'

const ALUNOS = ['Marina Alves', 'Mariana Lopes', 'Marcos Pereira', 'Pedro Lima', 'Clara Souza', 'Rafael Nunes', 'Beatriz Rocha', 'Ana Costa']
const hoje = () => new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' }).replace(/^./, (c) => c.toUpperCase())

// T0 · Ativar modo sala (feito pela equipe, uma vez, no tablet)
export function AtivarModoSala() {
  const navegar = useNavigate()
  return (
    <main className="tablet tema-azul">
      <header className="barra">
        <button className="barra__voltar" onClick={() => navegar('/equipe')}><IconeVoltar tamanho={22} /> Menu</button>
        <span className="pilula-data">Equipe · Katherine</span>
      </header>
      <div className="tablet__centro">
        <div className="tablet__coluna">
          <span className="icone-app icone-app--claro"><IconeTablet tamanho={36} /></span>
          <h1 className="titulo">Usar este tablet como Modo sala?</h1>
          <p className="texto-pequeno">O tablet fica na sala de aula só para os alunos registrarem o barro.</p>
          {[
            [<IconeBalanca key="a" />, 'Só a tela de registrar barro', 'Cada aluno digita o nome, escolhe o barro e o peso.'],
            [<IconeCadeado key="b" />, 'Dados da escola ficam protegidos', 'Pagamentos, extratos e configurações não aparecem neste tablet.'],
            [<IconeToque key="c" />, 'Para sair, segure o logo', 'Pressione “trato ateliê” por 3 segundos e digite a senha da equipe.'],
          ].map(([ic, t, s], i) => (
            <div key={i} className="item-explica">
              <span className="item-explica__icone">{ic}</span>
              <span className="linha-acao__textos"><strong>{t}</strong><small>{s}</small></span>
            </div>
          ))}
          <div className="aviso aviso--lavanda">Depois de ativar: adicione o app à tela de início e ligue o Acesso Guiado (iPad) ou a Fixação de tela (Android).</div>
          <div className="dupla">
            <Botao variante="contorno" onClick={() => navegar('/equipe')}>Cancelar</Botao>
            <Botao variante="verde" onClick={() => navegar('/sala')}>Ativar modo sala</Botao>
          </div>
        </div>
      </div>
    </main>
  )
}

// T1 · Registrar barro (tablet)  +  T3 · Sair do modo sala (segurando o logo)
export function SalaRegistrar() {
  const navegar = useNavigate()
  const [nome, setNome] = useState('')
  const [escolhido, setEscolhido] = useState<string | null>(null)
  const [barroId, setBarroId] = useState<string | null>(null)
  const [g, setG] = useState('')
  const [salvando, setSalvando] = useState(false)
  const [sair, setSair] = useState(false)
  const [senha, setSenha] = useState('')
  const segurar = useRef<number | undefined>(undefined)

  const sugestoes = nome.length >= 2 && !escolhido ? ALUNOS.filter((a) => a.toLowerCase().includes(nome.toLowerCase())).slice(0, 4) : []
  const gramas = parseInt(g || '0', 10)
  const barro = barroId ? barroPorId(barroId) : undefined
  const valido = !!escolhido && !!barro && gramas > 0

  function tecla(t: string) {
    if (t === 'C') setG('')
    else if (t === '⌫') setG((x) => x.slice(0, -1))
    else setG((x) => (x + t).replace(/^0+/, '').slice(0, 5))
  }
  async function registrar() {
    setSalvando(true)
    await new Promise((r) => setTimeout(r, 600))
    navegar('/sala/registrado', { state: { nome: escolhido!.split(' ')[0], barroId, gramas } })
  }

  return (
    <main className="tablet tema-azul">
      <header className="barra">
        <span
          className="barra__logo barra__logo--segurar"
          onPointerDown={() => { segurar.current = window.setTimeout(() => setSair(true), 3000) }}
          onPointerUp={() => clearTimeout(segurar.current)}
          onPointerLeave={() => clearTimeout(segurar.current)}
        >
          trato ateliê
        </span>
        <span className="pilula-data">{hoje()}</span>
      </header>

      <div className="tablet__grade">
        <div className="tablet__esquerda">
          <div className="campo-grupo sala-nome">
            <p className="rotulo">Seu nome</p>
            <div className="campo__caixa campo__caixa--grande">
              {escolhido && <span className="avatar avatar--pequeno">{escolhido[0]}</span>}
              <input
                value={escolhido ?? nome}
                placeholder="Comece a digitar seu nome"
                onChange={(e) => { setEscolhido(null); setNome(e.target.value) }}
              />
              {(nome || escolhido) && <button aria-label="Limpar" onClick={() => { setNome(''); setEscolhido(null) }}><IconeFechar tamanho={20} /></button>}
            </div>
            {sugestoes.length > 0 && (
              <ul className="sugestoes">
                {sugestoes.map((s) => {
                  const i = s.toLowerCase().indexOf(nome.toLowerCase())
                  return (
                    <li key={s}>
                      <button onClick={() => setEscolhido(s)}>
                        <span className="avatar avatar--pequeno">{s[0]}</span>
                        <span>{s.slice(0, i)}<strong>{s.slice(i, i + nome.length)}</strong>{s.slice(i + nome.length)}</span>
                      </button>
                    </li>
                  )
                })}
                <li className="sugestoes__rodape">Não achou seu nome? Fale com a professora.</li>
              </ul>
            )}
          </div>
          <p className="rotulo">Tipo de barro</p>
          <div className="sala-barros">
            {BARROS.map((b) => (
              <button key={b.id} className={`sala-barro ${b.id === barroId ? 'sala-barro--sel' : ''}`} onClick={() => setBarroId(b.id)}>
                <FotoBarro barro={b} className="foto-barro--tile" />
                <span>{b.nome}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="tablet__direita">
          <p className="rotulo">Peso</p>
          <div className="campo-peso campo-peso--tablet"><span className="campo-peso__valor">{g || '0'}</span><span>g</span></div>
          <div className="teclado">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((t) => (
              <button key={t} className="tecla" onClick={() => tecla(t)} aria-label={t === '⌫' ? 'Apagar' : t === 'C' ? 'Limpar' : t}>
                {t === '⌫' ? <IconeApagar tamanho={26} /> : t}
              </button>
            ))}
          </div>
          <Botao variante="verde" disabled={!valido} carregando={salvando} onClick={registrar}>
            {gramas > 0 ? `Registrar ${peso(gramas)}` : 'Registrar'}
          </Botao>
        </div>
      </div>

      {sair && (
        <div className="dialogo-fundo" onClick={() => setSair(false)}>
          <div className="dialogo" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal>
            <h2 className="com-icone"><IconeCadeado tamanho={22} /> Sair do modo sala</h2>
            <p className="texto-pequeno">Só a equipe pode sair. Digite a senha da sua conta para voltar ao app normal.</p>
            <label className="campo"><span className="rotulo">Senha da equipe</span><span className="campo__caixa"><input type="password" autoFocus value={senha} onChange={(e) => setSenha(e.target.value)} /></span></label>
            <div className="dupla">
              <Botao variante="contorno" onClick={() => setSair(false)}>Cancelar</Botao>
              <Botao variante="azul" disabled={!senha} onClick={() => navegar('/equipe')}>Sair</Botao>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

// T2 · Registro confirmado (volta sozinho para a tela inicial)
export function SalaConfirmado() {
  const navegar = useNavigate()
  const { state } = useLocation() as { state?: { nome: string; barroId: string; gramas: number } }
  const [restante, setRestante] = useState(8)
  useEffect(() => {
    const t = setInterval(() => setRestante((r) => r - 1), 1000)
    return () => clearInterval(t)
  }, [])
  useEffect(() => { if (restante <= 0) navegar('/sala', { replace: true }) }, [restante, navegar])
  const barro = barroPorId(state?.barroId ?? 'branco-everest')!
  const gramas = state?.gramas ?? 700
  return (
    <main className="tablet tema-azul tablet--centro">
      <h1 className="titulo titulo--grande titulo--acento entra">Pronto, {state?.nome ?? 'Marina'}!</h1>
      <p className="confirmacao__linha entra entra--2">{peso(gramas)} de {barro.nome} · {reais(custo(gramas, barro))}</p>
      <p className="texto-pequeno entra entra--3">Esse valor entra no pagamento do mês que vem.</p>
      <div className="dupla dupla--estreita">
        <Botao variante="contorno" onClick={() => navegar('/sala', { replace: true })}>Desfazer registro</Botao>
        <Botao variante="verde" onClick={() => navegar('/sala', { replace: true })}>Concluir</Botao>
      </div>
      <div className="contagem"><span style={{ width: `${(restante / 8) * 100}%` }} /></div>
      <p className="texto-pequeno">Voltando para a tela inicial em {Math.max(restante, 0)} s</p>
    </main>
  )
}
