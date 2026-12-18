// Tipos de barro e preço por kg (tela 24 do Figma).
// Por enquanto ficam aqui no código; depois virão do banco (Supabase),
// e a equipe vai cadastrar foto e preço pela tela 25.

export type Barro = {
  id: string
  nome: string
  precoKg: number
  cor: string // cor de reserva, caso a foto não carregue
  foto: string
}

// Fotos provisórias do catálogo da Terra Nova (fornecedor).
// Trocar pelas fotos do próprio ateliê quando estiverem prontas.
const FOTOS = 'https://mineracaoterranova.com.br/portal/wp-content/uploads/2026/01/'

export const BARROS: Barro[] = [
  { id: 'branco-everest', nome: 'Branco Everest', precoKg: 13.5, cor: '#d9d2c5', foto: FOTOS + 'BRANCA-EVEREST-400x250.jpg' },
  { id: 'canela', nome: 'Canela', precoKg: 16, cor: '#a8735a', foto: FOTOS + 'CANELA-400x250.jpg' },
  { id: 'siberia', nome: 'Sibéria', precoKg: 15, cor: '#c9bfb2', foto: FOTOS + 'SIBERIA-400x250.jpg' },
  { id: 'flocos', nome: 'Flocos', precoKg: 18, cor: '#8c6f5c', foto: FOTOS + 'FLOCOS-400x250.jpg' },
  { id: 'londres', nome: 'Londres', precoKg: 14, cor: '#6e5546', foto: FOTOS + 'LONDRES-400x250.jpg' },
]

export const barroPorId = (id: string) => BARROS.find((b) => b.id === id)

export const custo = (gramas: number, barro: Barro) =>
  Math.round((gramas / 1000) * barro.precoKg * 100) / 100
