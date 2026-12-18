export const reais = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export const kg = (gramas: number) =>
  `${(gramas / 1000).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 2 })} kg`

export const peso = (gramas: number) => (gramas >= 1000 ? kg(gramas) : `${gramas} g`)

export const diaMes = (iso: string) => {
  const d = new Date(iso)
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`
}

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
export const nomeMes = (m: number) => MESES[m]
export const NomeMes = (m: number) => MESES[m][0].toUpperCase() + MESES[m].slice(1)

export const hojeExtenso = (d = new Date()) => {
  const s = d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })
  return s[0].toUpperCase() + s.slice(1)
}
