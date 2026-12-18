import { Link } from 'react-router-dom'

// Página de apoio para avaliar o protótipo: abre qualquer tela direto.
const GRUPOS: [string, [string, string, string][]][] = [
  ['Aluno · primeiro acesso', [
    ['01', 'Convite', '/convite'],
    ['02', 'Criar acesso', '/criar-acesso'],
    ['02b', 'Entrar', '/entrar'],
    ['02c', 'Adicionar à tela de início', '/instalar'],
    ['03', 'Regras e aceite', '/regras-aceite'],
  ]],
  ['Aluno · dia a dia', [
    ['04', 'Início — a pagar', '/'],
    ['04b', 'Início — em dia', '/inicio-em-dia'],
    ['05', 'Menu', '/menu'],
    ['06', 'Registrar barro', '/registrar'],
    ['08', 'Extrato do mês', '/extrato'],
    ['09', 'Pagar com Pix', '/pix'],
    ['10', 'Pagamento confirmado', '/pago'],
    ['11', 'Minhas aulas (toque numa aula: 12 e 13)', '/aulas'],
    ['13b', 'Aula cancelada (sem reposição)', '/aula-cancelada'],
    ['14', 'Escolher reposição', '/reposicao'],
    ['14b', 'Aula cancelada (reposição guardada)', '/reposicao-guardada'],
    ['15', 'Reposição confirmada', '/reposicao-ok'],
    ['16', 'Regras do ateliê', '/regras'],
    ['27', 'Calendário', '/calendario'],
  ]],
  ['Equipe', [
    ['17', 'Painel de pagamentos', '/equipe/pagamentos'],
    ['18', 'Menu da equipe', '/equipe'],
    ['19', 'Agenda (toque no dia: 19b, 20b e 20)', '/equipe/agenda'],
    ['21', 'Meu extrato', '/equipe/extrato'],
    ['22', 'Configurações', '/equipe/configuracoes'],
    ['23', 'Cadastrar aluno', '/equipe/aluno-novo'],
    ['24', 'Tipos e preços do barro', '/equipe/barros'],
    ['25', 'Novo tipo de barro', '/equipe/barro-novo'],
    ['26', 'Editar regras', '/equipe/regras'],
  ]],
  ['Tablet da sala (abra num tablet ou com a tela deitada)', [
    ['T0', 'Ativar modo sala', '/sala/ativar'],
    ['T1', 'Registrar barro (segure o logo 3 s: T3)', '/sala'],
    ['T2', 'Registro confirmado', '/sala/registrado'],
  ]],
]

export function MapaTelas() {
  return (
    <main className="mapa">
      <h1>Mapa de telas</h1>
      <p className="mapa__aviso">Protótipo com dados de exemplo. Nada aqui é salvo no servidor ainda: os registros de barro ficam só neste aparelho.</p>
      {GRUPOS.map(([g, telas]) => (
        <section key={g}>
          <h2>{g}</h2>
          {telas.map(([n, nome, para]) => (
            <Link key={n} to={para}><span>{n}</span><span>{nome}</span></Link>
          ))}
        </section>
      ))}
    </main>
  )
}
