// Mostra um texto onde **trechos entre asteriscos** ficam em negrito.
export function TextoRico({ texto, className }: { texto: string; className?: string }) {
  const partes = texto.split('**')
  return (
    <p className={className}>
      {partes.map((p, i) => (i % 2 === 1 ? <strong key={i}>{p}</strong> : <span key={i}>{p}</span>))}
    </p>
  )
}
