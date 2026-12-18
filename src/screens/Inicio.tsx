import { Link, useNavigate } from 'react-router-dom'
import { BarraSuperior } from '../components/BarraSuperior'
import { Botao } from '../components/Botao'
import { IconeCalendario, IconeCheck, IconeReposicao } from '../components/Icones'
import { ALUNA, MENSALIDADE, doMes, soma, useStore } from '../data/store'
import { hojeExtenso, kg, nomeMes, reais } from '../data/formato'

// Tela 04 · Início (aluno) — a pagar, e 04b · em dia (emDia)
export function Inicio({ emDia = false }: { emDia?: boolean }) {
  const { registros } = useStore()
  const navegar = useNavigate()
  const hoje = new Date()
  const mes = hoje.getMonth()
  const anterior = new Date(hoje.getFullYear(), mes - 1, 1)
  const barroAnterior = soma(doMes(registros, anterior.getMonth(), anterior.getFullYear()))
  const barroAtual = soma(doMes(registros, mes, hoje.getFullYear()))
  const total = MENSALIDADE + barroAnterior.valor

  return (
    <main className="tela tema-azul">
      <BarraSuperior />
      <div className="cabecalho">
        <p className="cabecalho__apoio">{hojeExtenso(hoje)}</p>
        <h1 className="titulo">Olá, {ALUNA.nome}</h1>
      </div>

      <button className="card-registrar" onClick={() => navegar('/registrar')}>
        <span className="card-registrar__titulo">Registrar barro</span>
        <span className="card-registrar__apoio">Pesou? Anota aqui.</span>
      </button>

      {emDia ? (
        <section className="card card--azul-escuro linha-acao">
          <span className="selo-ok"><IconeCheck tamanho={20} /></span>
          <div className="linha-acao__textos">
            <p className="linha-acao__titulo">Você está em dia</p>
            <p className="card__apoio">Pagamento de {nomeMes(mes)} confirmado</p>
          </div>
        </section>
      ) : (
        <section className="card card--azul-escuro">
          <p className="card__rotulo">Pagamento de {nomeMes(mes)}</p>
          <p className="valor-grande">{reais(total)}</p>
          <p className="card__apoio">Vence em 05/{String(mes + 1).padStart(2, '0')}</p>
          <div className="dupla">
            <Botao variante="verde" pequeno onClick={() => navegar('/pix')}>Pagar</Botao>
            <Botao variante="contorno" pequeno onClick={() => navegar('/extrato')}>Ver extrato</Botao>
          </div>
        </section>
      )}

      <section className="card card--contorno-verde linha-acao">
        <IconeCalendario tamanho={22} />
        <div className="linha-acao__textos">
          <p className="card__rotulo">Próxima aula</p>
          <p className="linha-acao__titulo">Terça · 19h · Katherine</p>
        </div>
        <Link to="/aulas" className="link">Cancelar</Link>
      </section>

      <section className="card card--contorno-verde linha-acao">
        <IconeReposicao tamanho={22} />
        <div className="linha-acao__textos">
          <p className="linha-acao__titulo">1 reposição disponível</p>
          <p className="card__apoio">Use até 20/12</p>
        </div>
        <Link to="/reposicao" className="link">Agendar</Link>
      </section>

      <Link to="/extrato" className="card card--lavanda">
        <p className="card__rotulo">Barro em {nomeMes(mes)}</p>
        <p className="card__destaque">{kg(barroAtual.gramas)} · {reais(barroAtual.valor)}</p>
        <p className="card__apoio">Entra no pagamento do mês que vem</p>
      </Link>
    </main>
  )
}
