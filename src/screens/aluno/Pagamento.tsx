import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarraSuperior } from '../../components/BarraSuperior'
import { Botao } from '../../components/Botao'
import { IconeCopiar } from '../../components/Icones'
import { Empurra, Tela } from '../../components/ui'
import { ALUNA } from '../../data/store'

const CODIGO_PIX = '00020126580014br.gov.bcb.pix0136trato-atelie-exemplo5204000053039865406418.405802BR'

// 09 · Pagar com Pix
export function PagarPix() {
  const navegar = useNavigate()
  const [copiado, setCopiado] = useState(false)
  async function copiar() {
    try { await navigator.clipboard.writeText(CODIGO_PIX) } catch { /* sem permissão: tudo bem no protótipo */ }
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }
  return (
    <Tela tema="azul">
      <BarraSuperior voltar={{ rotulo: 'Extrato', para: '/extrato' }} direita={<span />} />
      <h1 className="titulo">Pagar com Pix</h1>
      <div className="qr"><span>QR Code Pix</span></div>
      <p className="texto-pequeno">Abra o app do seu banco e escaneie, ou copie o código abaixo.</p>
      <button className="copia-cola" onClick={copiar}>
        <span>{copiado ? 'Código copiado!' : CODIGO_PIX.slice(0, 30) + '…'}</span>
        <IconeCopiar tamanho={20} />
      </button>
      <div className="aviso aviso--lavanda">O app confirma o pagamento sozinho. Você não precisa mandar comprovante.</div>
      <Empurra />
      <Botao variante="verde" onClick={copiar}>{copiado ? 'Copiado ✓' : 'Copiar código Pix'}</Botao>
      <button className="link-centro" onClick={() => navegar('/pago')}>(protótipo) simular pagamento recebido</button>
    </Tela>
  )
}

// 10 · Pagamento confirmado
export function PagamentoConfirmado() {
  const navegar = useNavigate()
  return (
    <Tela tema="verde">
      <BarraSuperior />
      <Empurra />
      <h1 className="titulo titulo--grande entra">Pagamento confirmado</h1>
      <p className="confirmacao__linha entra entra--2">R$ 418,40 · novembro · pago em 03/11</p>
      <p className="confirmacao__apoio entra entra--3">O recibo fica salvo no seu extrato. Obrigado, {ALUNA.nome}!</p>
      <Empurra />
      <Botao variante="azul" onClick={() => navegar('/inicio-em-dia', { replace: true })}>Voltar ao início</Botao>
    </Tela>
  )
}
