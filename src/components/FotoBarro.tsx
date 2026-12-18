import { useState } from 'react'
import type { Barro } from '../data/barros'

// Foto do barro. Se a imagem não carregar, mostra a cor de reserva.
export function FotoBarro({ barro, className = '' }: { barro: Barro; className?: string }) {
  const [falhou, setFalhou] = useState(false)
  return (
    <span className={`foto-barro ${className}`} style={{ background: barro.cor }} aria-hidden>
      {!falhou && <img src={barro.foto} alt="" loading="lazy" onError={() => setFalhou(true)} />}
    </span>
  )
}
