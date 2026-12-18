// Dados de exemplo para navegar pelo protótipo.
// Serão substituídos por dados reais do Supabase.

export const PROFESSORAS = ['Katherine', 'Lays', 'João']

export type Aula = { id: string; data: string; hora: string; prof: string; status: 'agendada' | 'reposicao' | 'fechado' }
export const MINHAS_AULAS: Aula[] = [
  { id: 'a1', data: 'Ter, 04/11', hora: '19h', prof: 'Katherine', status: 'agendada' },
  { id: 'a2', data: 'Ter, 11/11', hora: '19h', prof: 'Katherine', status: 'agendada' },
  { id: 'a3', data: 'Sáb, 15/11', hora: '10h', prof: 'Katherine', status: 'reposicao' },
  { id: 'a4', data: 'Ter, 18/11', hora: 'Ateliê fechado', prof: '', status: 'fechado' },
  { id: 'a5', data: 'Ter, 25/11', hora: '19h', prof: 'Katherine', status: 'agendada' },
]

export type Vaga = { id: string; dia: string; hora: string; prof: string; vagas: number; semana: 0 | 1 | 2 }
export const VAGAS: Vaga[] = [
  { id: 'v1', dia: 'Qua, 05/11', hora: '10h', prof: 'Katherine', vagas: 1, semana: 0 },
  { id: 'v2', dia: 'Qui, 06/11', hora: '19h', prof: 'Katherine', vagas: 1, semana: 0 },
  { id: 'v3', dia: 'Sáb, 08/11', hora: '10h', prof: 'Katherine', vagas: 0, semana: 0 },
  { id: 'v4', dia: 'Qua, 12/11', hora: '10h', prof: 'Katherine', vagas: 2, semana: 1 },
  { id: 'v5', dia: 'Sáb, 15/11', hora: '10h', prof: 'Katherine', vagas: 1, semana: 1 },
  { id: 'v6', dia: 'Qui, 20/11', hora: '19h', prof: 'Katherine', vagas: 3, semana: 2 },
]

export type StatusPagamento = 'pago' | 'pendente' | 'atrasado' | 'prazo'
export type AlunoPagamento = { nome: string; valor: number; vence: string; status: StatusPagamento; prof: string; historico?: [string, string][] }
export const PAGAMENTOS: AlunoPagamento[] = [
  { nome: 'Marina Alves', valor: 418.4, vence: 'venceu 10/11', status: 'atrasado', prof: 'Katherine', historico: [['01/11', 'Extrato enviado pelo app'], ['05/11', '1º lembrete enviado · lido'], ['10/11', '2º lembrete enviado · lido'], ['11/11', 'Katherine: diz que pagou, procurando no extrato']] },
  { nome: 'Pedro Lima', valor: 402.1, vence: 'venceu 10/11', status: 'atrasado', prof: 'João' },
  { nome: 'Clara Souza', valor: 395.5, vence: 'vence 20/11', status: 'prazo', prof: 'Lays' },
  { nome: 'Rafael Nunes', valor: 410, vence: 'vence 05/11', status: 'pendente', prof: 'Katherine' },
  { nome: 'Beatriz Rocha', valor: 421.3, vence: 'pago 03/11', status: 'pago', prof: 'Lays' },
  { nome: 'Ana Costa', valor: 398.2, vence: 'pago 02/11', status: 'pago', prof: 'João' },
]

export type Turma = { id: string; hora: string; prof: string; ocupadas: number; total: number; nota?: string }
export const TURMAS_DO_DIA: Turma[] = [
  { id: 't1', hora: '10h', prof: 'Katherine', ocupadas: 5, total: 6 },
  { id: 't2', hora: '15h', prof: 'Lays', ocupadas: 6, total: 6, nota: '1 reposição' },
  { id: 't3', hora: '19h', prof: 'João', ocupadas: 4, total: 6, nota: '1 cancelou (mais de 24h)' },
]

export type Feriado = { dia: string; sem: string; nome: string; tipo: string; recesso?: boolean }
export const FERIADOS_2027: [string, Feriado[]][] = [
  ['Janeiro', [{ dia: '01', sem: 'SEX', nome: 'Confraternização Universal', tipo: 'Feriado nacional', recesso: true }, { dia: '20', sem: 'QUA', nome: 'Dia de São Sebastião', tipo: 'Feriado no Rio' }]],
  ['Fevereiro', [{ dia: '08', sem: 'SEG', nome: 'Carnaval', tipo: 'Ponto facultativo' }, { dia: '09', sem: 'TER', nome: 'Carnaval', tipo: 'Feriado no Rio' }]],
  ['Março', [{ dia: '26', sem: 'SEX', nome: 'Sexta-feira Santa', tipo: 'Feriado nacional' }]],
  ['Abril', [{ dia: '21', sem: 'QUA', nome: 'Tiradentes', tipo: 'Feriado nacional' }, { dia: '23', sem: 'SEX', nome: 'Dia de São Jorge', tipo: 'Feriado no Rio' }]],
  ['Maio', [{ dia: '01', sem: 'SÁB', nome: 'Dia do Trabalho', tipo: 'Feriado nacional' }, { dia: '27', sem: 'QUI', nome: 'Corpus Christi', tipo: 'Ponto facultativo' }]],
  ['Setembro', [{ dia: '07', sem: 'TER', nome: 'Independência do Brasil', tipo: 'Feriado nacional' }]],
  ['Outubro', [{ dia: '12', sem: 'TER', nome: 'Nossa Senhora Aparecida', tipo: 'Feriado nacional' }]],
  ['Novembro', [{ dia: '02', sem: 'TER', nome: 'Finados', tipo: 'Feriado nacional' }, { dia: '15', sem: 'SEG', nome: 'Proclamação da República', tipo: 'Feriado nacional' }, { dia: '20', sem: 'SÁB', nome: 'Dia da Consciência Negra', tipo: 'Feriado nacional' }]],
  ['Dezembro', [{ dia: '25', sem: 'SÁB', nome: 'Natal', tipo: 'Feriado nacional' }, { dia: '20', sem: 'DEZ', nome: 'Recesso de fim de ano', tipo: 'Datas a confirmar', recesso: true }]],
]
