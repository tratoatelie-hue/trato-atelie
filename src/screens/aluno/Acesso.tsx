import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BarraSuperior } from '../../components/BarraSuperior'
import { Botao } from '../../components/Botao'
import { IconeAsterisco, IconeCheck, IconeCompartilhar, IconeMaisQuadrado } from '../../components/Icones'
import { Campo, Chips, Empurra, Tela } from '../../components/ui'

// 01 · Convite
export function Convite() {
  const navegar = useNavigate()
  return (
    <Tela tema="azul">
      <Empurra />
      <h1 className="titulo titulo--grande entra">Você foi convidada para o Trato Ateliê</h1>
      <Botao variante="verde" onClick={() => navegar('/criar-acesso')}>Começar</Botao>
      <Link to="/entrar" className="link link--forte">Já tenho conta · Entrar</Link>
    </Tela>
  )
}

// 02 · Criar acesso
export function CriarAcesso() {
  const navegar = useNavigate()
  const [f, setF] = useState({ nome: 'Marina Alves', email: '', zap: '(11) 98765-4321', senha: '' })
  const ok = f.nome && f.email.includes('@') && f.senha.length >= 6
  const continuar = () => { if (ok) navegar('/instalar') }
  return (
    <Tela tema="azul">
      <h1 className="titulo">Crie seu acesso</h1>
      <Campo rotulo="Nome" valor={f.nome} onChange={(v) => setF({ ...f, nome: v })} />
      <Campo rotulo="Email" valor={f.email} onChange={(v) => setF({ ...f, email: v })} tipo="email" inputMode="email" placeholder="seu@email.com" />
      <Campo rotulo="WhatsApp" valor={f.zap} onChange={(v) => setF({ ...f, zap: v })} inputMode="tel" />
      <Campo rotulo="Crie uma senha" valor={f.senha} onChange={(v) => setF({ ...f, senha: v })} tipo="password" placeholder="Mínimo 6 caracteres" aoConfirmar={continuar} />
      <p className="texto-pequeno">Nome e WhatsApp vieram do convite. Você entra uma vez e o app lembra de você.</p>
      <Empurra />
      <Botao variante="creme" disabled={!ok} onClick={continuar}>Continuar</Botao>
      <Link to="/entrar" className="link link--forte">Já tenho conta · Entrar</Link>
    </Tela>
  )
}

// 02b · Entrar
export function Entrar() {
  const navegar = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [carregando, setCarregando] = useState(false)
  const entrar = () => { if (!email || !senha || carregando) return; setCarregando(true); setTimeout(() => navegar('/'), 700) }
  return (
    <Tela tema="azul">
      <h1 className="titulo">Faça seu login</h1>
      <Campo rotulo="Email" valor={email} onChange={setEmail} tipo="email" inputMode="email" placeholder="seu@email.com" />
      <Campo rotulo="Senha" valor={senha} onChange={setSenha} tipo="password" aoConfirmar={entrar} />
      <button className="link link--forte">Esqueceu a senha?</button>
      <Empurra />
      <Botao
        variante="creme"
        disabled={!email || !senha}
        carregando={carregando}
        onClick={entrar}
      >
        Continuar
      </Botao>
      <p className="texto-pequeno">Primeiro acesso? Abra o link do convite que chegou no seu WhatsApp.</p>
    </Tela>
  )
}

// 02c · Adicionar à tela de início
export function Instalar() {
  const navegar = useNavigate()
  const [so, setSo] = useState<'ios' | 'android'>(/android/i.test(navigator.userAgent) ? 'android' : 'ios')
  const passos =
    so === 'ios'
      ? [
          ['Abra este link no Safari e toque em ', 'Compartilhar', <IconeCompartilhar key="i" tamanho={22} />],
          ['Role e escolha ', 'Adicionar à Tela de Início', <IconeMaisQuadrado key="i" tamanho={22} />],
          ['Confirme tocando em ', 'Adicionar', <IconeCheck key="i" tamanho={22} />],
        ]
      : [
          ['No Chrome, toque no menu ', '⋮', <IconeMaisQuadrado key="i" tamanho={22} />],
          ['Escolha ', 'Instalar app', <IconeCheck key="i" tamanho={22} />],
        ]
  return (
    <Tela tema="azul">
      <BarraSuperior simples />
      <span className="icone-app"><IconeAsterisco tamanho={46} /></span>
      <div className="cabecalho">
        <h1 className="titulo">Leve o Trato para a sua tela de início</h1>
        <p className="texto-pequeno">Assim ele abre como um app e você recebe os lembretes de pagamento e de aula.</p>
      </div>
      <div className="segmentado">
        <Chips opcoes={[{ valor: 'ios', rotulo: 'iPhone' }, { valor: 'android', rotulo: 'Android' }]} valor={so} onChange={setSo} />
      </div>
      <ol className="passos">
        {passos.map(([a, b, ic], i) => (
          <li key={i} className="passo">
            <span className="passo__n">{i + 1}</span>
            <span className="passo__texto">{a as string}<strong>{b as string}</strong></span>
            <span className="passo__icone">{ic}</span>
          </li>
        ))}
      </ol>
      <Empurra />
      <Botao variante="verde" onClick={() => navegar('/regras-aceite')}>Já adicionei</Botao>
      <button className="link-centro" onClick={() => navegar('/regras-aceite')}>Fazer depois</button>
    </Tela>
  )
}
