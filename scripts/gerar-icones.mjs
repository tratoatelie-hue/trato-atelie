// Gera os PNGs do ícone do app a partir de public/icone.svg.
// Precisa do pacote sharp só na hora: rode "npm i -D sharp" e depois "node scripts/gerar-icones.mjs".
// (Ele não fica instalado no projeto para não atrapalhar a publicação.)
import sharp from 'sharp'
const svg = 'public/icone.svg'
for (const [nome, t] of [['icone-192.png', 192], ['icone-512.png', 512], ['apple-touch-icon.png', 180]]) {
  await sharp(svg).resize(t, t).png().toFile('public/' + nome)
  console.log('ok', nome)
}
