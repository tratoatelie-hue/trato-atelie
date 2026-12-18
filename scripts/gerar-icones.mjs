// Gera os PNGs do ícone do app a partir de public/icone.svg.
// Rode com: npm run icons (troque o SVG quando o ícone definitivo ficar pronto).
import sharp from 'sharp'
const svg = 'public/icone.svg'
for (const [nome, t] of [['icone-192.png', 192], ['icone-512.png', 512], ['apple-touch-icon.png', 180]]) {
  await sharp(svg).resize(t, t).png().toFile('public/' + nome)
  console.log('ok', nome)
}
