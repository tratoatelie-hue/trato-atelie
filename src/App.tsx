import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Inicio } from './screens/Inicio'
import { RegistrarBarro } from './screens/RegistrarBarro'
import { RegistroConfirmado } from './screens/RegistroConfirmado'
import { Extrato } from './screens/Extrato'
import { MapaTelas } from './screens/MapaTelas'
import { Convite, CriarAcesso, Entrar, Instalar } from './screens/aluno/Acesso'
import { RegrasAceite, RegrasLeitura } from './screens/aluno/Regras'
import { MenuAluno } from './screens/aluno/Menu'
import { PagarPix, PagamentoConfirmado } from './screens/aluno/Pagamento'
import { AulaCancelada, EscolherReposicao, MinhasAulas, ReposicaoConfirmada, ReposicaoGuardada } from './screens/aluno/Aulas'
import { Calendario } from './screens/aluno/Calendario'
import { PainelPagamentos } from './screens/equipe/Pagamentos'
import { Agenda } from './screens/equipe/Agenda'
import { CadastrarAluno, Configuracoes, EditarRegras, MenuEquipe, MeuExtratoEquipe, NovoBarro, TiposBarro } from './screens/equipe/Equipe'
import { AtivarModoSala, SalaConfirmado, SalaRegistrar } from './screens/sala/Sala'

// Mapa de telas do app. Cada rota é um "endereço" dentro do PWA.
// O número no comentário é o da tela no Figma.
export function App() {
  const local = useLocation()
  const tablet = local.pathname.startsWith('/sala')
  return (
    <div className={tablet ? 'moldura-tablet' : 'moldura'} key={local.pathname}>
      <Routes>
        <Route path="/telas" element={<MapaTelas />} />
        {/* Aluno */}
        <Route path="/convite" element={<Convite />} />                    {/* 01 */}
        <Route path="/criar-acesso" element={<CriarAcesso />} />           {/* 02 */}
        <Route path="/entrar" element={<Entrar />} />                      {/* 02b */}
        <Route path="/instalar" element={<Instalar />} />                  {/* 02c */}
        <Route path="/regras-aceite" element={<RegrasAceite />} />         {/* 03 */}
        <Route path="/" element={<Inicio />} />                            {/* 04 */}
        <Route path="/inicio-em-dia" element={<Inicio emDia />} />         {/* 04b */}
        <Route path="/menu" element={<MenuAluno />} />                     {/* 05 */}
        <Route path="/registrar" element={<RegistrarBarro />} />           {/* 06 */}
        <Route path="/registrado" element={<RegistroConfirmado />} />      {/* 07 */}
        <Route path="/extrato" element={<Extrato />} />                    {/* 08 */}
        <Route path="/pix" element={<PagarPix />} />                       {/* 09 */}
        <Route path="/pago" element={<PagamentoConfirmado />} />           {/* 10 */}
        <Route path="/aulas" element={<MinhasAulas />} />                  {/* 11, 12, 13 */}
        <Route path="/aula-cancelada" element={<AulaCancelada />} />       {/* 13b */}
        <Route path="/reposicao" element={<EscolherReposicao />} />        {/* 14 */}
        <Route path="/reposicao-guardada" element={<ReposicaoGuardada />} /> {/* 14b */}
        <Route path="/reposicao-ok" element={<ReposicaoConfirmada />} />   {/* 15 */}
        <Route path="/regras" element={<RegrasLeitura />} />               {/* 16 */}
        <Route path="/calendario" element={<Calendario />} />              {/* 27 */}
        {/* Equipe */}
        <Route path="/equipe" element={<MenuEquipe />} />                  {/* 18 */}
        <Route path="/equipe/pagamentos" element={<PainelPagamentos />} /> {/* 17 */}
        <Route path="/equipe/agenda" element={<Agenda />} />               {/* 19, 19b, 20b, 20 */}
        <Route path="/equipe/extrato" element={<MeuExtratoEquipe />} />    {/* 21 */}
        <Route path="/equipe/configuracoes" element={<Configuracoes />} /> {/* 22 */}
        <Route path="/equipe/aluno-novo" element={<CadastrarAluno />} />   {/* 23 */}
        <Route path="/equipe/barros" element={<TiposBarro />} />           {/* 24 */}
        <Route path="/equipe/barro-novo" element={<NovoBarro />} />        {/* 25 */}
        <Route path="/equipe/regras" element={<EditarRegras />} />         {/* 26 */}
        {/* Tablet da sala */}
        <Route path="/sala/ativar" element={<AtivarModoSala />} />         {/* T0 */}
        <Route path="/sala" element={<SalaRegistrar />} />                 {/* T1, T3 */}
        <Route path="/sala/registrado" element={<SalaConfirmado />} />     {/* T2 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
