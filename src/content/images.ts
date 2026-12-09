import type { Lang } from '../i18n/routes';

// Fotos do site (Unsplash, licença Unsplash: uso comercial livre). Arquivos em public/img/<chave>-{1600,800,thumb}.webp
export type ImageKey =
  | 'home'
  | 'acquisition'
  | 'recovery'
  | 'investigation'
  | 'duediligence'
  | 'foreign'
  | 'about'
  | 'about-office'
  | 'art-cessao'
  | 'art-devedor'
  | 'art-prescricao'
  | 'art-cumprimento'
  | 'art-bem-familia'
  | 'art-estrangeiro'
  | 'art-desconsideracao'
  | 'art-quanto-vale'
  | 'art-gratuidade'
  | 'art-prazo-honorarios'
  | 'art-vender-honorarios'
  | 'art-due-diligence';

export const IMAGE_SOURCES: Record<ImageKey, string> = {
  home: 'https://unsplash.com/photos/0phxYpfFHpg',
  acquisition: 'https://unsplash.com/photos/OQMZwNd3ThU',
  recovery: 'https://unsplash.com/photos/K-ZsC7YdJ6Y',
  investigation: 'https://unsplash.com/photos/Eye_or7LxxQ',
  duediligence: 'https://unsplash.com/photos/QV5VoI18Ld8',
  foreign: 'https://unsplash.com/photos/NndKt2kF1L4',
  about: 'https://unsplash.com/photos/y-OydrG9JW4',
  'about-office': 'https://unsplash.com/photos/io5clS15h9Q',
  'art-cessao': 'https://unsplash.com/photos/GJao3ZTX9gU',
  'art-devedor': 'https://unsplash.com/photos/FuFaLog6qN0',
  'art-prescricao': 'https://unsplash.com/photos/ZJ5Kadxpsas',
  'art-cumprimento': 'https://unsplash.com/photos/veNb0DDegzE',
  'art-bem-familia': 'https://unsplash.com/photos/GTt1KYDONKM',
  'art-estrangeiro': 'https://unsplash.com/photos/udOjOT4U-Fk',
  'art-desconsideracao': 'https://unsplash.com/photos/GWe0dlVD9e0',
  'art-quanto-vale': 'https://unsplash.com/photos/I3HPUolh5hA',
  'art-gratuidade': 'https://unsplash.com/photos/yCdPU73kGSc',
  'art-prazo-honorarios': 'https://unsplash.com/photos/gZOJ8NS5y7M',
  'art-vender-honorarios': 'https://unsplash.com/photos/lZXX-QVdyXY',
  'art-due-diligence': 'https://unsplash.com/photos/P_5mirRrg0k',
};

export const ALT: Record<Lang, Record<ImageKey, string>> = {
  pt: {
    home: 'Rio Pinheiros e Ponte Estaiada, em São Paulo, perto da sede da Poursuite na Faria Lima',
    acquisition: 'Pessoa assinando um contrato de cessão de crédito',
    recovery: 'Pilhas de processos e pastas de documentos antigos',
    investigation: 'Vista aérea de prédios residenciais e comerciais em São Paulo',
    duediligence: 'Calculadora, gráficos e planilhas de análise financeira sobre a mesa',
    foreign: 'Navio de carga com contêineres chegando ao porto',
    about: 'Prédios e área verde na zona oeste de São Paulo',
    'about-office': 'Fachada de prédio de escritórios com andares iluminados à noite',
    'art-cessao': 'Assinatura de contrato com caneta-tinteiro',
    'art-devedor': 'Arquivo com processos antigos numerados',
    'art-prescricao': 'Ampulheta em silhueta com a areia escorrendo',
    'art-cumprimento': 'Martelo de juiz de madeira sobre superfície clara',
    'art-bem-familia': 'Prédio de apartamentos com corredores iluminados à noite',
    'art-estrangeiro': 'Asa de avião acima das nuvens',
    'art-desconsideracao': 'Sala de reuniões vazia com mesa longa e cadeiras',
    'art-quanto-vale': 'Calculadora e caneta sobre folhas de papel',
    'art-gratuidade': 'Estátua da Justiça de olhos vendados segurando a balança',
    'art-prazo-honorarios': 'Relógio de parede iluminado no escuro',
    'art-vender-honorarios': 'Dois profissionais apertando as mãos em uma reunião',
    'art-due-diligence': 'Lupa sobre a mesa ao lado de um notebook',
  },
  en: {
    home: 'Pinheiros River and the Octávio Frias de Oliveira Bridge in São Paulo, near Poursuite’s office on Faria Lima',
    acquisition: 'Person signing a claim assignment agreement',
    recovery: 'Stacks of old case files and document folders',
    investigation: 'Aerial view of residential and office buildings in São Paulo',
    duediligence: 'Calculator, charts and financial analysis papers on a desk',
    foreign: 'Container ship arriving at port',
    about: 'Buildings and green areas in the west of São Paulo',
    'about-office': 'Office building facade with lit floors at night',
    'art-cessao': 'Signing a contract with a fountain pen',
    'art-devedor': 'Archive of old numbered case files',
    'art-prescricao': 'Silhouetted hourglass with falling sand',
    'art-cumprimento': 'Wooden judge’s gavel on a light surface',
    'art-bem-familia': 'Apartment building with lit corridors at night',
    'art-estrangeiro': 'Airplane wing above the clouds',
    'art-desconsideracao': 'Empty boardroom with a long table and chairs',
    'art-quanto-vale': 'Calculator and pen on sheets of paper',
    'art-gratuidade': 'Blindfolded Lady Justice statue holding the scales',
    'art-prazo-honorarios': 'Wall clock lit up in the dark',
    'art-vender-honorarios': 'Two professionals shaking hands at a meeting',
    'art-due-diligence': 'Magnifying glass on a desk next to a laptop',
  },
  es: {
    home: 'Río Pinheiros y puente Octávio Frias de Oliveira en São Paulo, cerca de la oficina de Poursuite en Faria Lima',
    acquisition: 'Persona firmando un contrato de cesión de crédito',
    recovery: 'Pilas de expedientes y carpetas de documentos antiguos',
    investigation: 'Vista aérea de edificios residenciales y de oficinas en São Paulo',
    duediligence: 'Calculadora, gráficos y papeles de análisis financiero sobre la mesa',
    foreign: 'Buque portacontenedores llegando al puerto',
    about: 'Edificios y zonas verdes en el oeste de São Paulo',
    'about-office': 'Fachada de un edificio de oficinas con plantas iluminadas de noche',
    'art-cessao': 'Firma de un contrato con pluma estilográfica',
    'art-devedor': 'Archivo de expedientes antiguos numerados',
    'art-prescricao': 'Reloj de arena a contraluz con la arena cayendo',
    'art-cumprimento': 'Mazo de juez de madera sobre una superficie clara',
    'art-bem-familia': 'Edificio de viviendas con pasillos iluminados de noche',
    'art-estrangeiro': 'Ala de avión sobre las nubes',
    'art-desconsideracao': 'Sala de reuniones vacía con mesa larga y sillas',
    'art-quanto-vale': 'Calculadora y bolígrafo sobre hojas de papel',
    'art-gratuidade': 'Estatua de la Justicia con los ojos vendados y la balanza',
    'art-prazo-honorarios': 'Reloj de pared iluminado en la oscuridad',
    'art-vender-honorarios': 'Dos profesionales se dan la mano en una reunión',
    'art-due-diligence': 'Lupa sobre la mesa junto a un portátil',
  },
  fr: {
    home: 'La rivière Pinheiros et le pont Octávio Frias de Oliveira à São Paulo, près du bureau de Poursuite sur la Faria Lima',
    acquisition: 'Signature d’un contrat de cession de créance',
    recovery: 'Piles de dossiers de procédure et de chemises anciennes',
    investigation: 'Vue aérienne d’immeubles résidentiels et de bureaux à São Paulo',
    duediligence: 'Calculatrice, graphiques et documents d’analyse financière sur un bureau',
    foreign: 'Porte-conteneurs arrivant au port',
    about: 'Immeubles et espaces verts dans l’ouest de São Paulo',
    'about-office': 'Façade d’un immeuble de bureaux aux étages éclairés la nuit',
    'art-cessao': 'Signature d’un contrat au stylo plume',
    'art-devedor': 'Archives de dossiers anciens numérotés',
    'art-prescricao': 'Sablier en contre-jour, le sable qui s’écoule',
    'art-cumprimento': 'Marteau de juge en bois sur une surface claire',
    'art-bem-familia': 'Immeuble d’habitation aux coursives éclairées la nuit',
    'art-estrangeiro': 'Aile d’avion au-dessus des nuages',
    'art-desconsideracao': 'Salle de réunion vide avec une longue table et des chaises',
    'art-quanto-vale': 'Calculatrice et stylo sur des feuilles de papier',
    'art-gratuidade': 'Statue de la Justice aux yeux bandés tenant la balance',
    'art-prazo-honorarios': 'Horloge murale éclairée dans l’obscurité',
    'art-vender-honorarios': 'Deux professionnels se serrant la main lors d’une réunion',
    'art-due-diligence': 'Loupe sur le bureau à côté d’un ordinateur portable',
  },
  it: {
    home: 'Il fiume Pinheiros e il ponte Octávio Frias de Oliveira a San Paolo, vicino all’ufficio di Poursuite sulla Faria Lima',
    acquisition: 'Firma di un contratto di cessione del credito',
    recovery: 'Pile di fascicoli processuali e cartelle di documenti',
    investigation: 'Veduta aerea di edifici residenziali e uffici a San Paolo',
    duediligence: 'Calcolatrice, grafici e documenti di analisi finanziaria sulla scrivania',
    foreign: 'Nave portacontainer in arrivo al porto',
    about: 'Edifici e aree verdi nella zona ovest di San Paolo',
    'about-office': 'Facciata di un edificio per uffici con piani illuminati di notte',
    'art-cessao': 'Firma di un contratto con la penna stilografica',
    'art-devedor': 'Archivio di vecchi fascicoli numerati',
    'art-prescricao': 'Clessidra in controluce con la sabbia che scorre',
    'art-cumprimento': 'Martelletto del giudice in legno su una superficie chiara',
    'art-bem-familia': 'Condominio con ballatoi illuminati di notte',
    'art-estrangeiro': 'Ala di aereo sopra le nuvole',
    'art-desconsideracao': 'Sala riunioni vuota con tavolo lungo e sedie',
    'art-quanto-vale': 'Calcolatrice e penna su fogli di carta',
    'art-gratuidade': 'Statua della Giustizia bendata con la bilancia',
    'art-prazo-honorarios': 'Orologio da parete illuminato al buio',
    'art-vender-honorarios': 'Due professionisti si stringono la mano durante un incontro',
    'art-due-diligence': 'Lente d’ingrandimento sulla scrivania accanto a un portatile',
  },
};
