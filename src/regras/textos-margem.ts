// Textos da margem do rio (17/12/2026), todos juntos para o Italo aprovar antes de publicar. Sem travessão.

export const ERRO_SEM_LARGURA_RIO = 'Escreva a largura do rio para confirmar a APP.';
export const ERRO_LARGURA_RIO = 'A largura do rio precisa ser um número maior que zero, em metros.';
export const ERRO_MARGEM_CRUZA = 'A margem se cruza. Ajuste as bolinhas ou clique em Redesenhar.';
export const ERRO_MARGEM_CURTA = 'A margem precisa de pelo menos 2 pontos. Clique a beira do rio no mapa e feche com duplo clique.';

export const ERRO_RIO_SEM_REDE = 'Para marcar um rio, a obra precisa ter rede nova. Marque os vãos novos na fase Obra.';

export const NOME_RIO = 'Rio sem nome';

/** Cartão da APP de rio e botões do mapa. */
export const TEXTOS_MARGEM = {
  possivel: (nome: string): string => `Possível APP: ${nome}`,
  ajuda: 'Arraste as bolinhas até a beira do rio mais perto da rede.',
  ajudaBolinhas: 'Clique na linha para criar uma bolinha. Duplo clique numa bolinha apaga.',
  outrosTrechos: 'Há outra linha de rio perto da rede, e esta margem é de uma só. Se a outra for outro rio ou afluente, use Marcar um rio. Se for a outra beira do mesmo rio, não precisa.',
  revisar: 'A rede mudou depois que você confirmou esta APP. Veja se a margem acompanha a rede toda e confirme de novo.',
  nomeRio: 'Nome do rio',
  larguraRio: 'Largura do rio (m)',
  faixa: 'Faixa de APP (m)',
  confirmada: (rio: string, faixa: string): string =>
    `Rio de ${rio} m e faixa de APP de ${faixa} m. Entrou na conta (metros e hectares) e nas camadas do kit. Confira em campo.`,
  rede: (m: string): string => `Rede dentro da APP: ${m} m`,
  area: (ha: string): string => `Área: ${ha} ha`,
  ateUc: (m: string): string => `Margem até a UC: ${m} m`,
  trocarLado: 'Trocar de lado',
  redesenhar: 'Redesenhar',
  voltar: 'Voltar à sugestão',
  remover: 'Remover',
  marcar: 'Marcar um rio',
  marcarAjuda: 'O rio não apareceu? Marque a beira dele no mapa.',
  desenhando: 'Clique no mapa ao longo da beira do rio, do lado da rede. Para terminar, dê duplo clique ou use Fechar a margem.',
  fechar: 'Fechar a margem',
  cancelar: 'Cancelar',
} as const;

/** Satélite no fundo do mapa. */
export const TEXTOS_SATELITE = {
  mostrar: 'Mostrar satélite',
  esconder: 'Esconder satélite',
  nota: 'A imagem vem da internet: o servidor da Esri fica sabendo a região da obra.',
  credito: 'Imagem: Esri, Maxar, Earthstar Geographics',
  semImagem: 'Sem a imagem de satélite. O mapa segue sem o fundo.',
  barra: 'Satélite ligado: só a região do mapa é pedida à Esri',
} as const;

const LEI_RIO =
  'Rio: o Código Florestal (Lei 12.651, art. 4º) pede 30 m de APP de cada lado se ele tiver menos de 10 m de largura, ' +
  '50 m de 10 a 50 m e 100 m de 50 a 200 m.';
export const PORQUE_RIO_CAD = `${LEI_RIO} A linha veio do desenho do CAD e vale como o meio do rio.`;
export const PORQUE_RIO_MANUAL = `${LEI_RIO} Este rio foi marcado por você no mapa.`;
