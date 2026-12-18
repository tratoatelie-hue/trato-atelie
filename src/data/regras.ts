// Texto das regras do ateliê (PDF "Regras & Boas-vindas").
// Trechos entre **asteriscos** aparecem em negrito.
// Depois esse texto virá do banco e será editado pela tela 26 (equipe).

export const VERSAO_REGRAS = '18/12/2026'

export type Secao = { n: string; titulo: string; partes: { rotulo?: string; paragrafos: string[] }[] }

export const REGRAS: Secao[] = [
  { n: '01', titulo: 'As aulas', partes: [{ paragrafos: [
    'As aulas de cerâmica acontecem **1 vez por semana**, com 2 horas de duração. Como se trata de um **curso livre**, não há data fixa de início ou término — você pode permanecer no ateliê pelo tempo que fizer sentido para você.',
    'Acreditamos em uma troca real, **baseada em crescimento e autonomia**. Aqui, construímos uma relação entre artistas e ceramistas (mesmo que você esteja começando agora). O **professor atua como guia e catalisador do processo**, enquanto você participa ativamente das decisões e do seu próprio aprendizado.',
    'Durante as aulas, você vai aprender técnicas de modelagem manual, torno, esmaltação, pintura e queima, sempre a partir dos seus projetos, interesses e ritmo.',
    'As aulas acontecem no nosso ateliê, na **Haddock Lobo, 210 – sala 706**.',
  ] }] },
  { n: '02', titulo: 'Espaço & Convívio', partes: [
    { rotulo: 'Espaço & lotação', paragrafos: [
      'Nosso espaço comporta um número máximo de **5 (cinco) alunos fixos por vez**. Assim, todos conseguem receber atenção do professor e ter espaço adequado para criar.',
      'Prezamos pelo respeito, autonomia e um espaço seguro. Valorizamos a atitude colaborativa com o professor e os demais alunos. **Pedimos que organize seu espaço após o uso e limpem as ferramentas utilizadas**.',
    ] },
    { rotulo: 'Pontualidade', paragrafos: [
      'Sabemos que imprevistos acontecem, mas pedimos que **respeite o horário de início e término da sua aula**.',
      'Chegar muito tarde ou cedo demais pode atrapalhar a sua experiência e o decorrer da aula. Pedimos atenção ao horário de término da aula, reservando os cinco/dez minutos finais para a limpeza dos materiais utilizados e liberação do espaço.',
    ] },
    { rotulo: 'Direito de imagem', paragrafos: [
      'Eventualmente iremos fotografar as produções e aulas. **Se isso for desconfortável para você**, nos avise e não usaremos sua imagem ou criações nas postagens de redes sociais.',
    ] },
  ] },
  { n: '03', titulo: 'Aulas, Mensalidades & Reposições', partes: [
    { rotulo: 'Mensalidade', paragrafos: [
      'No valor de **R$ 390,00**, a ser pago à vista por pix, transferência bancária ou dinheiro. Nossa mensalidade é pessoal e intransferível, sendo proibida a participação de terceiros sem autorização prévia ou a extensão do horário regular.',
      'A mensalidade é cobrada sempre no início do mês vigente e pedimos que o pagamento seja realizado até **dia 5 (cinco)** de cada mês. **O consumo do barro é cobrado na mensalidade do mês subsequente**.',
      'A mensalidade poderá ser reajustada anualmente e o novo valor será sempre comunicado com 2 meses de antecedência. Geralmente esse ajuste acontece no primeiro trimestre do ano.',
    ] },
    { rotulo: 'Aulas experimentais', paragrafos: [
      'A aula experimental é **R$ 130** a ser pago antecipadamente via PIX. Caso você entre na turma regular no mesmo mês, esse valor é abatido da mensalidade.',
      'Não há reembolso desse valor, mas é possível reagendar a aula com aviso de 24h de antecedência. Caso você opte por não dar continuidade às aulas, as peças produzidas na aula experimental **não serão queimadas**.',
    ] },
    { rotulo: 'Aulas avulsas', paragrafos: [
      'Aulas avulsas para não alunos do ateliê podem ser realizadas dentro dos horários de aulas regulares e são cobradas individualmente. **Não está incluso o uso do barro**, apenas o valor das duas queimas. Interessados podem realizar aulas avulsas pelo valor de **R$ 190,00**.',
    ] },
    { rotulo: 'Feriados e reposições', paragrafos: [
      'O número de aulas poderá variar de acordo com a quantidade de semanas de cada mês, geralmente variando entre 4-5 aulas, porém pode acontecer de ter algum mês com apenas 3 aulas, por conta de feriados. O valor da mensalidade permanece o mesmo, pois essa variação se compensa ao longo dos meses. **Não há aulas em feriados** e as aulas que coincidirem com essas datas não serão repostas.',
      'É permitida a reposição de **uma aula por mês** em caso de falta, desde que o aluno avise o professor com mínimo de 24h de antecedência. As reposições acontecem em outras turmas, sempre mediante agendamento prévio.',
      'O cancelamento de uma **reposição agendada** também deve ser feito com 24h de antecedência; **em caso de falta, o aluno perde o direito à reposição**.',
      'Aulas não comparecidas e não repostas dentro do prazo de 1 mês são perdidas e não geram desconto. **E essas reposições não poderão ocorrer fora do período em que o aluno esteja regularmente matriculado**.',
      'Caso o professor precise cancelar uma aula, será agendada uma reposição em nova data, de acordo com a disponibilidade do aluno, sem prejuízo do direito de uma reposição mensal já mencionado.',
    ] },
    { rotulo: 'Férias', paragrafos: [
      'Caso você precise se ausentar das aulas por um mês (férias), **você pode pagar 50% da mensalidade para deixar a sua vaga reservada — sem reposição das aulas**. Caso opte por pagar a mensalidade integral, você terá o direito de repor 4 aulas. Se optar por não pagar, não poderemos garantir seu retorno, pois sua vaga poderá ser preenchida por outra pessoa.',
      'Esta condição das férias pode ser adotada uma vez ao ano. Demais faltas serão por reposição de aulas (uma ao mês) pela regra das faltas e reposições.',
      'É preciso informar com antecedência a data das suas férias anuais. A reposição, ou parte dela, poderá ser feita antecipadamente.',
      'O não cumprimento do pagamento integral ou reserva de vaga do período de férias é considerado como um cancelamento da sua matrícula no curso. Portanto deverá atender a mesma regra para o cancelamento.',
      '**Qualquer exceção feita não constituirá uma nova regra ou mudança da regra.**',
    ] },
  ] },
  { n: '04', titulo: 'Materiais & Equipamentos', partes: [
    { rotulo: 'Materiais', paragrafos: [
      'O valor da mensalidade inclui o uso das ferramentas compartilhadas (que são de uso exclusivo durante as aulas e não podem ser emprestadas), além dos esmaltes do ateliê, óxidos, baixo vidrado e engobes.',
      'Temos tudo o que você precisa para trabalhar aqui, mas, se preferir trazer seus próprios materiais, eles devem ser compatíveis com as temperaturas de queima do ateliê. **Não dispomos de espaço para armazenamento de materiais pessoais.**',
      'O consumo de argila não está incluído na mensalidade e, caso você utilize a argila do ateliê, será cobrado à parte conforme o uso. **O peso da argila deve ser registrado pelo próprio aluno no app ou no tablet da sala, para cobrança proporcional ao valor por quilo.** O custo da argila pode ser reajustado de acordo com o preço praticado pelo fornecedor, considerando o valor do material + frete.',
      '**Tenha como regra devolver a ferramenta ao seu local original, limpa e seca.** Atenção: nem toda ferramenta precisa ou pode ser lavada em água.',
    ] },
    { rotulo: 'Equipamentos', paragrafos: [
      'O torno elétrico e outros equipamentos complexos podem ser utilizados com supervisão e **devem ser limpos ao final da aula** por quem o utilizou.',
      'O forno é de manuseio exclusivo dos professores.',
    ] },
  ] },
  { n: '05', titulo: 'Produção e Retirada de peças', partes: [
    { rotulo: 'Identificação', paragrafos: ['Todas as peças precisam ser **identificadas com nome ou assinatura**. Peças não identificadas ou esquecidas no ateliê por mais de 30 dias poderão ser descartadas.'] },
    { rotulo: 'Queimas', paragrafos: ['**O ateliê fica responsável pela queima das peças produzidas (modelagem e esmaltação) nas aulas regulares.** Peças modeladas e/ou pintadas por alunos regulares **fora do horário de aula** e trazidas ao ateliê exclusivamente para queima **serão consideradas queimas externas** e cobradas conforme a tabela de queima, com desconto para alunos.'] },
    { rotulo: 'Minha peça quebrou, e agora?', paragrafos: ['É importante frisar que as peças de cerâmica podem rachar ou quebrar tanto na secagem quanto durante a queima. Por mais cuidado que a gente tome com as peças, **acidentes podem acontecer e há coisas que fogem do nosso controle**. Caso alguma de suas peças se quebre, não há nenhuma compensação financeira.'] },
    { rotulo: 'Retirada', paragrafos: ['Peças prontas **precisam ser retiradas até 30 dias** após sua finalização. Após esse período, a peça poderá ser descartada ou doada.'] },
  ] },
  { n: '06', titulo: 'Segurança & Saúde', partes: [
    { rotulo: 'Roupas apropriadas', paragrafos: ['É **recomendado o uso de avental** e de roupa adequada, que sejam confortáveis e que podem sujar/manchar. O uso de máscara e óculos de proteção também é altamente recomendado durante o lixamento de peças e manipulação de esmaltes secos.'] },
    { rotulo: 'Acidentes', paragrafos: ['Comunique imediatamente ao professor qualquer acidente ou derramamento de material para que a limpeza adequada seja feita.'] },
  ] },
  { n: '07', titulo: 'Política de Cancelamento', partes: [{ paragrafos: [
    'Pedimos que solicitações de cancelamento de matrículas sejam realizadas pelo menos 15 (quinze) dias antes do início do novo mês. Após o pagamento da mensalidade, não serão feitos reembolsos.',
    'Ao encerrar as aulas no ateliê, **suas peças ficam guardadas por até 30 dias** corridos. Depois desse período, elas poderão ser **descartadas sem aviso prévio**.',
  ] }] },
]

export const INTRO = [
  'Para garantir uma experiência segura, agradável e positiva para todo mundo, estabelecemos algumas regras.',
  'O ateliê é um espaço de criação e troca, livre de qualquer forma de discriminação.',
  'Pedimos que leiam esse documento com atenção e respeitem os combinados.',
]

export const ENCERRAMENTO = {
  titulo: 'Ao fazer parte do ateliê você concorda com as regras descritas nesse documento.',
  textos: [
    '**Existirá flexibilidade sempre que for possível** e bom para todas as partes, **mas não passará a constituir regra** e não quer dizer que será aberta nova exceção.',
    'O ateliê é um espaço de convivência, trocas e aprendizado. Aqui, construímos **coletivamente** um ambiente acolhedor, seguro e livre de preconceitos.',
  ],
  letraMiuda: [
    'Nos reservamos o direito de revisar e atualizar estas regras sempre que necessário, seja por mudanças na estrutura, nos custos de operação, nos valores de materiais ou em qualquer outro aspecto que envolva a sustentabilidade do espaço.',
    'Caso haja qualquer alteração, ela será comunicada com antecedência aos alunos. Nosso compromisso é manter transparência e cuidado para que o ateliê continue sendo um espaço viável, organizado e bom para todos.',
  ],
}
