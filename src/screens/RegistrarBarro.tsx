import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarraSuperior } from '../components/BarraSuperior'
import { Botao } from '../components/Botao'
import { FotoBarro } from '../components/FotoBarro'
import { IconeSeta } from '../components/Icones'
import { BARROS, barroPorId } from '../data/barros'
import { ALUNA, doMes, soma, useStore } from '../data/store'
import { kg, reais } from '../data/formato'

// Tela 06 · Registrar barro
export function RegistrarBarro() {
  const { registros, registrar } = useStore()
  const navegar = useNavigate()
  const [barroId, setBarroId] = useState<string | null>(null)
  const [aberto, setAberto] = useState(true)
  const [gramas, setGramas] = useState('')
  const [salvando, setSalvando] = useState(false)

  const barro = barroId ? barroPorId(barroId) : undefined
  const g = parseInt(gramas, 10)
  const valido = !!barro && g > 0 && g <= 20000
  const hoje = new Date()
  const mes = soma(doMes(registros, hoje.getMonth(), hoje.getFullYear()))

  const [apertado, setApertado] = useState(false)

  async function enviar() {
    if (!valido || salvando) return
    // Fecha o teclado e mostra o botão "apertado" por um instante,
    // para a tecla "Ir" do teclado ter o mesmo efeito do botão.
    ;(document.activeElement as HTMLElement | null)?.blur()
    setApertado(true)
    setTimeout(() => setApertado(false), 150)
    setSalvando(true)
    const novo = await registrar(barro!.id, g)
    navegar('/registrado', { state: { id: novo.id } })
  }

  return (
    <main className="tela tema-azul">
      <BarraSuperior voltar={{ rotulo: 'Início', para: '/' }} />
      <div className="cabecalho cabecalho--linha">
        <h1 className="titulo">Registrar barro</h1>
        <span className="avatar">{ALUNA.inicial}</span>
      </div>

      <div className="campo-grupo">
        <p className="rotulo">Tipo de barro</p>
        <button className="seletor" onClick={() => setAberto((a) => !a)} aria-expanded={aberto}>
          {barro ? <FotoBarro barro={barro} className="foto-barro--campo" /> : <span className="foto-barro foto-barro--campo foto-barro--vazia" />}
          <span className="seletor__texto">{barro ? barro.nome : 'Escolha o barro'}</span>
          <span className={`seletor__seta ${aberto ? 'seletor__seta--aberta' : ''}`}><IconeSeta /></span>
        </button>
        <div className={`opcoes ${aberto ? 'opcoes--aberta' : ''}`} role="listbox">
          {BARROS.map((b) => (
            <button
              key={b.id}
              role="option"
              aria-selected={b.id === barroId}
              className={`opcao ${b.id === barroId ? 'opcao--selecionada' : ''}`}
              onClick={() => {
                setBarroId(b.id)
                setAberto(false)
              }}
            >
              <FotoBarro barro={b} className="foto-barro--opcao" />
              <span>{b.nome}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="campo-grupo">
        <label className="rotulo" htmlFor="peso">Peso</label>
        <div className="campo-peso">
          <input
            id="peso"
            inputMode="numeric"
            enterKeyHint="go"
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); enviar() } }}
            pattern="[0-9]*"
            placeholder="0"
            value={gramas}
            onChange={(e) => setGramas(e.target.value.replace(/\D/g, '').slice(0, 5))}
            onFocus={() => setAberto(false)}
          />
          <span>g</span>
        </div>
        {barro && g > 0 && <p className="apoio-claro">{reais(Math.round((g / 1000) * barro.precoKg * 100) / 100)} em barro</p>}
      </div>

      <div className="empurra" />
      <Botao variante="verde" disabled={!valido} carregando={salvando} onClick={enviar} className={apertado ? 'botao--apertado' : ''}>
        Registrar
      </Botao>
      <p className="pilula-info">Este mês: {kg(mes.gramas)} · {reais(mes.valor)} em barro</p>
    </main>
  )
}
