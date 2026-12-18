import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { barroPorId, custo } from './barros'

// Dados de exemplo. Nesta primeira versão tudo fica no próprio aparelho
// (localStorage). Na próxima etapa isso passa para o Supabase.

export type Registro = { id: string; barroId: string; gramas: number; data: string; valor: number }

export const ALUNA = { nome: 'Marina', nomeCompleto: 'Marina Alves', inicial: 'M' }
export const MENSALIDADE = 390

// Registros de exemplo no mês passado, para o extrato não começar vazio.
const diaDoMesPassado = (dia: number) => {
  const h = new Date()
  return new Date(h.getFullYear(), h.getMonth() - 1, dia, 19, 30).toISOString()
}
const exemploOutubro: Registro[] = [
  { id: 'ex1', barroId: 'branco-everest', gramas: 700, data: diaDoMesPassado(25), valor: 9.45 },
  { id: 'ex2', barroId: 'canela', gramas: 800, data: diaDoMesPassado(18), valor: 12.8 },
  { id: 'ex3', barroId: 'branco-everest', gramas: 600, data: diaDoMesPassado(11), valor: 8.1 },
]

const CHAVE = 'trato.registros.v1'

function carregar(): Registro[] {
  try {
    const salvo = localStorage.getItem(CHAVE)
    if (salvo) return JSON.parse(salvo)
  } catch {
    /* sem armazenamento disponível: segue com o exemplo */
  }
  return exemploOutubro
}

type Store = {
  registros: Registro[]
  registrar: (barroId: string, gramas: number) => Promise<Registro>
  desfazer: (id: string) => void
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [registros, setRegistros] = useState<Registro[]>(carregar)

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(registros))
    } catch {
      /* ignora */
    }
  }, [registros])

  const store = useMemo<Store>(
    () => ({
      registros,
      registrar: async (barroId, gramas) => {
        // Simula o tempo de salvar no servidor, para vermos o estado "carregando".
        await new Promise((r) => setTimeout(r, 600))
        const barro = barroPorId(barroId)!
        const novo: Registro = { id: crypto.randomUUID(), barroId, gramas, data: new Date().toISOString(), valor: custo(gramas, barro) }
        setRegistros((r) => [novo, ...r])
        return novo
      },
      desfazer: (id) => setRegistros((r) => r.filter((x) => x.id !== id)),
    }),
    [registros],
  )

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>
}

export function useStore() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore fora do StoreProvider')
  return s
}

/** Registros de um mês (0 = janeiro). */
export const doMes = (registros: Registro[], mes: number, ano: number) =>
  registros.filter((r) => {
    const d = new Date(r.data)
    return d.getMonth() === mes && d.getFullYear() === ano
  })

export const soma = (rs: Registro[]) => ({
  gramas: rs.reduce((s, r) => s + r.gramas, 0),
  valor: Math.round(rs.reduce((s, r) => s + r.valor, 0) * 100) / 100,
})
