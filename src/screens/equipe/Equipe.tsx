import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarraSuperior } from '../../components/BarraSuperior'
import { Botao } from '../../components/Botao'
import { FotoBarro } from '../../components/FotoBarro'
import { IconeCamera, IconeFechar, IconeSetaDireita } from '../../components/Icones'
import { Cabecalho, Campo, Empurra, Interruptor, LinhaMenu, Tela } from '../../components/ui'
import { BARROS } from '../../data/barros'
import { reais } from '../../data/formato'

// 18 · Menu (equipe)
export function MenuEquipe() {
  const navegar = useNavigate()
  return (
    <Tela tema="azul">
      <div className="cabecalho cabecalho--linha">
        <div className="cabecalho">
          <h1 className="titulo titulo--grande titulo--acento">Menu</h1>
          <p className="cabecalho__apoio">Equipe · João</p>
        </div>
        <button aria-label="Fechar" onClick={() => navegar('/equipe/pagamentos')}><IconeFechar /></button>
      </div>
      <nav className="lista">
        <LinhaMenu titulo="Pagamentos dos alunos" apoio="3 precisam de atenção" para="/equipe/pagamentos" />
        <LinhaMenu titulo="Agenda das turmas" apoio="Hoje: 3 turmas" para="/equipe/agenda" />
        <LinhaMenu titulo="Registrar meu barro" para="/registrar" />
        <LinhaMenu titulo="Meu extrato" apoio="Novembro: R$ 24,30" para="/equipe/extrato" />
        <LinhaMenu titulo="Configurações" apoio="Alunos, preços e regras" para="/equipe/configuracoes" />
        <LinhaMenu titulo="Modo sala" apoio="Usar este aparelho como o tablet da sala" para="/sala/ativar" />
        <LinhaMenu titulo="Regras do ateliê" para="/regras" />
      </nav>
    </Tela>
  )
}

// 21 · Meu extrato (equipe): só o barro, sem mensalidade
export function MeuExtratoEquipe() {
  const regs: [string, string, string, number][] = [['30/10', 'londres', '1,0 kg', 14], ['16/10', 'siberia', '800 g', 12]]
  const total = regs.reduce((s, r) => s + r[3], 0)
  return (
    <Tela tema="azul">
      <BarraSuperior voltar={{ rotulo: 'Menu', para: '/equipe' }} direita={<span />} />
      <Cabecalho apoio="Novembro · vence 05/11" titulo="Meu extrato" />
      <section className="resumo">
        <div className="resumo__linha"><span>Barro de outubro (1,8 kg)</span><span>{reais(total)}</span></div>
        <hr className="resumo__divisor" />
        <div className="resumo__linha resumo__linha--total"><span>Total</span><span className="valor-verde">{reais(total)}</span></div>
      </section>
      <p className="texto-pequeno">Equipe paga só o barro, sem mensalidade.</p>
      <p className="rotulo">Registros de outubro</p>
      <ul className="registros">
        {regs.map(([d, id, p, v]) => {
          const b = BARROS.find((x) => x.id === id)!
          return (
            <li key={d} className="registro">
              <span className="registro__data">{d}</span>
              <FotoBarro barro={b} className="foto-barro--mini" />
              <span className="registro__textos"><span className="registro__nome">{b.nome}</span><span className="registro__peso">{p}</span></span>
              <span className="registro__valor">{reais(v)}</span>
            </li>
          )
        })}
      </ul>
      <Empurra />
      <Botao variante="verde">Pagar {reais(total)}</Botao>
    </Tela>
  )
}

// 22 · Configurações
export function Configuracoes() {
  return (
    <Tela tema="azul">
      <BarraSuperior voltar={{ rotulo: 'Menu', para: '/equipe' }} direita={<span />} />
      <Cabecalho titulo="Configurações" />
      <nav className="lista">
        <LinhaMenu titulo="Alunos" apoio="50 ativos · cadastrar e convidar" para="/equipe/aluno-novo" />
        <LinhaMenu titulo="Turmas e professores" apoio="11 turmas · João, Katherine e Lays" />
        <LinhaMenu titulo="Tipos e preços do barro" apoio="5 tipos · preço por kg" para="/equipe/barros" />
        <LinhaMenu titulo="Mensalidade" apoio="R$ 390" />
        <LinhaMenu titulo="Regras do ateliê" apoio="Editar o texto que os alunos aceitam" para="/equipe/regras" />
        <LinhaMenu titulo="Lembretes automáticos" apoio="Dia 1 extrato · dia 4 lembrete · dia 6 atraso" />
      </nav>
    </Tela>
  )
}

// 23 · Cadastrar aluno
export function CadastrarAluno() {
  const navegar = useNavigate()
  const [f, setF] = useState({ nome: '', zap: '', turma: 'Terça, 19h · Katherine', mensal: 'R$ 390,00' })
  const [ativa, setAtiva] = useState(true)
  const [enviando, setEnviando] = useState(false)
  return (
    <Tela tema="azul" className="tela-cadastro">
      <BarraSuperior voltar={{ rotulo: 'Alunos', para: '/equipe/configuracoes' }} direita={<span />} />
      <Cabecalho titulo="Novo aluno" />
      <Campo rotulo="Nome" valor={f.nome} onChange={(v) => setF({ ...f, nome: v })} placeholder="Nome completo" />
      <Campo rotulo="WhatsApp" valor={f.zap} onChange={(v) => setF({ ...f, zap: v })} inputMode="tel" placeholder="(11) 90000-0000" />
      <Campo rotulo="Turma" valor={f.turma} seta />
      <Campo rotulo="Mensalidade" valor={f.mensal} onChange={(v) => setF({ ...f, mensal: v })} />
      <Interruptor ligado={ativa} onChange={setAtiva} rotulo="Matrícula ativa" apoio="Necessária para usar reposições" />
      <Empurra />
      <Botao variante="azul-escuro" disabled={!f.nome || f.zap.length < 10} carregando={enviando} onClick={() => { setEnviando(true); setTimeout(() => navegar('/equipe/configuracoes'), 800) }}>
        Salvar e enviar convite
      </Botao>
      <p className="texto-pequeno">O aluno recebe um link no WhatsApp para criar o acesso.</p>
    </Tela>
  )
}

// 24 · Tipos e preços do barro
export function TiposBarro() {
  const navegar = useNavigate()
  return (
    <Tela tema="azul">
      <BarraSuperior voltar={{ rotulo: 'Configurações', para: '/equipe/configuracoes' }} direita={<span />} />
      <Cabecalho apoio="Preço por kg" titulo="Tipos de barro" />
      <div className="lista">
        {BARROS.map((b) => (
          <button key={b.id} className="linha-menu linha-barro">
            <FotoBarro barro={b} className="foto-barro--mini" />
            <span className="linha-menu__titulo">{b.nome}</span>
            <span className="linha-barro__preco">{reais(b.precoKg)}/kg</span>
            <IconeSetaDireita tamanho={20} />
          </button>
        ))}
      </div>
      <div className="aviso aviso--lavanda">Mudar um preço vale para os registros feitos a partir de hoje. Registros anteriores mantêm o preço antigo.</div>
      <Empurra />
      <Botao variante="contorno" onClick={() => navegar('/equipe/barro-novo')}>+ Adicionar tipo de barro</Botao>
    </Tela>
  )
}

// 25 · Novo tipo de barro (com foto)
export function NovoBarro() {
  const navegar = useNavigate()
  const [nome, setNome] = useState('')
  const [preco, setPreco] = useState('')
  const [disp, setDisp] = useState(true)
  const [foto, setFoto] = useState<string | null>(null)
  const input = useRef<HTMLInputElement>(null)
  return (
    <Tela tema="azul" className="tela-cadastro">
      <BarraSuperior voltar={{ rotulo: 'Tipos de barro', para: '/equipe/barros' }} direita={<span />} />
      <Cabecalho titulo="Novo tipo de barro" />
      <Campo rotulo="Nome" valor={nome} onChange={setNome} placeholder="Ex.: Grés Vermelho" />
      <div className="campo-grupo">
        <p className="rotulo">Foto do barro</p>
        <input ref={input} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) setFoto(URL.createObjectURL(f)) }} />
        <button className={`subir-foto ${foto ? 'subir-foto--com' : ''}`} onClick={() => input.current?.click()} style={foto ? { backgroundImage: `url(${foto})` } : undefined}>
          {foto ? <span className="subir-foto__trocar">Trocar foto</span> : (<><IconeCamera tamanho={36} /><strong>Adicionar foto</strong><small>Tire uma foto ou escolha da galeria</small></>)}
        </button>
        <p className="texto-pequeno">Foto de perto, com boa luz, de preferência do barro já queimado. É ela que os alunos veem na hora de registrar.</p>
      </div>
      <Campo rotulo="Preço por kg" valor={preco} onChange={setPreco} inputMode="numeric" placeholder="R$ 0,00" />
      <Interruptor ligado={disp} onChange={setDisp} rotulo="Disponível para registro" apoio="Desligue quando o barro acabar no ateliê" />
      <Empurra />
      <Botao variante="azul-escuro" disabled={!nome || !preco} onClick={() => navegar('/equipe/barros')}>Salvar tipo de barro</Botao>
    </Tela>
  )
}

// 26 · Editar regras (equipe)
export function EditarRegras() {
  const navegar = useNavigate()
  const [novoAceite, setNovoAceite] = useState(true)
  const [publicando, setPublicando] = useState(false)
  return (
    <Tela tema="creme">
      <BarraSuperior voltar={{ rotulo: 'Configurações', para: '/equipe/configuracoes' }} direita={<button className="link" onClick={() => navegar('/regras')}>Ver prévia</button>} />
      <Cabecalho titulo="Regras do ateliê" apoio="Publicada em 03/11/2026 · aceita por 48 de 50 alunos" />
      <div className="ferramentas">
        {['Título', 'Subtítulo', 'B', 'Link', '• Lista'].map((t) => <button key={t}>{t}</button>)}
      </div>
      <div className="editor" contentEditable suppressContentEditableWarning>
        <p className="regras-secao__n">03</p>
        <h2>Aulas, Mensalidades &amp; Reposições</h2>
        <p className="sobretitulo">Mensalidade</p>
        <p>No valor de <strong>R$ 390,00</strong>, a ser pago à vista por pix, transferência bancária ou dinheiro. Nossa mensalidade é pessoal e intransferível.</p>
        <p>A mensalidade é cobrada sempre no início do mês vigente…</p>
      </div>
      <div className="card card--lavanda">
        <Interruptor ligado={novoAceite} onChange={setNovoAceite} rotulo="Pedir novo aceite dos alunos" apoio="Ao abrir o app, cada aluno lê o que mudou e aceita de novo." />
      </div>
      <Botao variante="azul" carregando={publicando} onClick={() => { setPublicando(true); setTimeout(() => navegar('/equipe/configuracoes'), 800) }}>Publicar nova versão</Botao>
      <Botao variante="creme" className="botao--contorno">Salvar rascunho</Botao>
    </Tela>
  )
}
