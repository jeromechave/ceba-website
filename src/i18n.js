// Interface labels in French, English and Brazilian Portuguese. Page texts are in src/content/<lang>/.
export const LABELS = {
  fr: {
    // menu and page titles
    index: 'Accueil', home: 'Accueil', about: 'À propos', research: 'Recherche', training: 'Formation', news: 'Actualités', contact: 'Contact', legal: 'Mentions légales',
    // section titles
    presentation: 'Présentation', governance: 'Gouvernance', teams: 'Équipes', society: 'Le CEBA et la société', resources: 'Expositions et documents',
    science: 'Axes scientifiques', projects: 'Projets', infrastructures: 'Infrastructures', publications: 'Publications',
    theses: 'Thèses et bourses', 'thematic-schools': 'Écoles thématiques',
    // calls box
    calls: 'Appels à projets', callsNone: 'Aucun appel à projets ouvert actuellement.', callsSee: 'Voir les projets financés', callsDeadline: 'Date limite',
    // lists
    search: 'Rechercher…', all: 'Toutes les langues', thisLang: 'En français', otherLang: 'En anglais', years: 'Toutes les années',
    more: 'Afficher plus', results: (n) => `${n} résultat${n > 1 ? 's' : ''}`, loading: 'Chargement…',
    orig: 'Voir l’article original', origNote: 'Le texte intégral de cet article est disponible sur le site d’origine.', back: '← Toutes les actualités',
    notFound: 'Cet article est introuvable.', allNews: 'Toutes les actualités', articlePh: 'Image de l’article',
    phdTitle: 'Doctorantes et doctorants du CEBA', phdIntro: (n, y) => `Depuis ${y}, ${n} doctorantes et doctorants ont préparé leur thèse dans les équipes du CEBA.`, phdStart: 'Début de thèse en', phdOrBefore: 'ou avant', phdSource: 'Source : tableau du personnel des équipes du CEBA (Google Sheets).', phdError: 'La liste des doctorants n’a pas pu être chargée depuis Google Sheets. Réessayez plus tard.', pubNote: 'Les articles scientifiques publiés par les équipes du réseau CEBA depuis 2012, liés à leur DOI.', pubTeams: 'Toutes les équipes', pubEtAl: (n) => `et al. (${n} auteurs)`, pubError: 'La liste des publications n’a pas pu être chargée depuis Google Sheets. Réessayez plus tard.', fallback: 'Cette section n’existe qu’en français.',
    name: 'Nom', first: 'Prénom', unit: 'Unité', email: 'Email', noUnit: '—',
    // homepage
    heroTitle: 'Dévoiler la durabilité de la vie en <em>Amazonie</em>',
    heroText: 'Ancré en Guyane française, le Laboratoire d’excellence CEBA fédère des équipes de scientifiques françaises internationalement reconnues autour de la recherche sur la biodiversité amazonienne.',
    heroCta: 'Découvrir la recherche', heroCta2: 'Les équipes', heroPh: 'Photo plein cadre — canopée amazonienne', supported: 'Soutenu par',
    stats: [['300+', 'chercheurs'], ['12', 'unités de recherche'], ['1 800+', 'publications'], ['14 ans', 'de recherche']],
    missionsTitle: 'Nos missions',
    missionsLead: 'Le CEBA cherche à comprendre pourquoi tant d’organismes vivants sont présents dans les écosystèmes tropicaux, et partage ces connaissances au-delà du monde académique.',
    missions: [
      { id: 'research', title: 'Une recherche de pointe en Guyane', text: 'Le CEBA fédère des équipes françaises internationalement reconnues et favorise une recherche innovante sur la biodiversité amazonienne, en collaboration avec les pays d’Amérique du Sud.', tags: ['Biodécouverte', 'Adaptation', 'Santé publique', 'Écosystèmes', 'Modélisation'] },
      { id: 'training', title: 'Former les chercheurs de demain', text: 'Le CEBA finance des thèses et des post-doctorats, organise des écoles thématiques et met en réseau les Masters de l’Université de Guyane.', tags: ['Thèses', 'Post-doctorats', 'Écoles thématiques', 'Masters'] },
      { id: 'about', hash: 'society', title: 'Partager la science avec la société', text: 'Le CEBA met ses connaissances à disposition des collectivités, des gestionnaires d’espaces naturels, des associations et des acteurs de santé publique.', tags: ['Décideurs', 'Gestionnaires', 'Associations', 'Santé'] }
    ],
    axesTitle: 'Six axes de recherche', axesLead: 'De la découverte des espèces aux services rendus par la biodiversité.', axis: 'Axe',
    teamsTitle: '12 unités de recherche', teamsLead: 'En Guyane, aux Antilles et en France hexagonale.',
    latest: 'Dernières actualités', partners: 'Tutelles et partenaires',
    // footer
    tagline: 'Laboratoire d’excellence consacré à l’étude de la biodiversité amazonienne, en Guyane française.',
    explore: 'Explorer', follow: 'Suivre le CEBA', address: 'UMR EcoFoG · Campus agronomique de Kourou – BP 316<br>97379 Kourou Cedex, Guyane française',
    anr: 'Le CEBA bénéficie d’une aide de l’État gérée par l’ANR au titre du programme Investissements d’Avenir (ANR-10-LABX-25-01).',
    siteName: 'Centre d’étude de la biodiversité amazonienne', newsNote: '', newsOnlyFr: '', newsOnlyEn: '',
    rights: '© CEBA – Tous droits réservés', menu: 'Menu', error: 'Le contenu n’a pas pu être chargé.'
  },
  en: {
    index: 'Home', home: 'Home', about: 'About', research: 'Research', training: 'Training', news: 'News', contact: 'Contact', legal: 'Legal notice',
    presentation: 'Overview', governance: 'Governance', teams: 'Teams', society: 'CEBA and society', resources: 'Exhibitions and documents',
    science: 'Research axes', projects: 'Projects', infrastructures: 'Infrastructures', publications: 'Publications',
    theses: 'PhDs and grants', 'thematic-schools': 'Thematic schools',
    calls: 'Calls for proposals', callsNone: 'No call for proposals is open at the moment.', callsSee: 'See funded projects', callsDeadline: 'Deadline',
    search: 'Search…', all: 'All languages', thisLang: 'In English', otherLang: 'In French', years: 'All years',
    more: 'Show more', results: (n) => `${n} result${n > 1 ? 's' : ''}`, loading: 'Loading…',
    orig: 'View original article', origNote: 'The full text of this article is available on the original site.', back: '← All news',
    notFound: 'This article could not be found.', allNews: 'All news', articlePh: 'Article image',
    phdTitle: 'CEBA PhD students', phdIntro: (n, y) => `Since ${y}, ${n} PhD students have prepared their thesis in CEBA teams.`, phdStart: 'Thesis started in', phdOrBefore: 'or earlier', phdSource: 'Source: staff records of the CEBA teams (Google Sheets).', phdError: 'The list of PhD students could not be loaded from Google Sheets. Please try again later.', pubNote: 'Scientific papers published by the teams of the CEBA network since 2012, linked to their DOI.', pubTeams: 'All teams', pubEtAl: (n) => `et al. (${n} authors)`, pubError: 'The publication list could not be loaded from Google Sheets. Please try again later.', fallback: 'This section is only available in French.',
    name: 'Last name', first: 'First name', unit: 'Unit', email: 'Email', noUnit: '—',
    heroTitle: 'Unveiling the sustainability of life in the <em>Amazon</em>',
    heroText: 'Rooted in French Guiana, the CEBA Laboratory of Excellence brings together internationally recognised French scientific teams around research on Amazonian biodiversity.',
    heroCta: 'Explore the research', heroCta2: 'The teams', heroPh: 'Full-bleed photo — Amazonian canopy', supported: 'Supported by',
    stats: [['300+', 'researchers'], ['12', 'research units'], ['1,800+', 'publications'], ['14 years', 'of research']],
    missionsTitle: 'Our missions',
    missionsLead: 'CEBA seeks to understand why so many organisms are present in tropical ecosystems, and shares this knowledge beyond academia.',
    missions: [
      { id: 'research', title: 'Cutting-edge research in French Guiana', text: 'CEBA brings together internationally-recognised French research teams and fosters innovative research on Amazonian biodiversity, in collaboration with South American countries.', tags: ['Biodiscovery', 'Adaptation', 'Public health', 'Ecosystems', 'Modelling'] },
      { id: 'training', title: 'Training tomorrow’s researchers', text: 'CEBA funds PhDs and post-docs, organises thematic schools and networks Masters programmes at the Université de Guyane.', tags: ['PhDs', 'Post-docs', 'Thematic schools', 'Masters'] },
      { id: 'about', hash: 'society', title: 'Sharing science with society', text: 'CEBA makes its knowledge available to local authorities, natural-area managers, NGOs and public-health actors.', tags: ['Decision-makers', 'Managers', 'NGOs', 'Health'] }
    ],
    axesTitle: 'Six research axes', axesLead: 'From discovering species to the services biodiversity provides.', axis: 'Axis',
    teamsTitle: '12 research units', teamsLead: 'In French Guiana, the French Antilles and mainland France.',
    latest: 'Latest news', partners: 'Supervising bodies and partners',
    tagline: 'Laboratory of excellence dedicated to the study of Amazonian biodiversity, in French Guiana.',
    explore: 'Explore', follow: 'Follow CEBA', address: 'UMR EcoFoG · Kourou agronomy campus – BP 316<br>97379 Kourou Cedex, French Guiana',
    anr: 'CEBA receives State aid managed by the ANR under the Investissements d’Avenir programme (ANR-10-LABX-25-01).',
    siteName: 'Center for the study of biodiversity in Amazonia', newsNote: '', newsOnlyFr: '', newsOnlyEn: '',
    rights: '© CEBA – All rights reserved', menu: 'Menu', error: 'The content could not be loaded.'
  },
  pt: {
    index: 'Início', home: 'Início', about: 'Sobre', research: 'Pesquisa', training: 'Formação', news: 'Notícias', contact: 'Contato', legal: 'Aviso legal',
    presentation: 'Apresentação', governance: 'Governança', teams: 'Equipes', society: 'O CEBA e a sociedade', resources: 'Exposições e documentos',
    science: 'Eixos de pesquisa', projects: 'Projetos', infrastructures: 'Infraestruturas', publications: 'Publicações',
    theses: 'Doutorados e bolsas', 'thematic-schools': 'Escolas temáticas',
    calls: 'Chamadas de projetos', callsNone: 'Nenhuma chamada de projetos aberta no momento.', callsSee: 'Ver os projetos financiados', callsDeadline: 'Prazo',
    search: 'Pesquisar…', all: 'Todos os idiomas', thisLang: 'Em inglês', otherLang: 'Em francês', years: 'Todos os anos',
    more: 'Mostrar mais', results: (n) => `${n} resultado${n > 1 ? 's' : ''}`, loading: 'Carregando…',
    orig: 'Ver o artigo original', origNote: 'O texto completo deste artigo está disponível no site de origem.', back: '← Todas as notícias',
    notFound: 'Este artigo não foi encontrado.', allNews: 'Todas as notícias', articlePh: 'Imagem do artigo',
    phdTitle: 'Doutorandas e doutorandos do CEBA', phdIntro: (n, y) => `Desde ${y}, ${n} doutorandas e doutorandos prepararam sua tese nas equipes do CEBA.`, phdStart: 'Início do doutorado em', phdOrBefore: 'ou antes', phdSource: 'Fonte: registro de pessoal das equipes do CEBA (Google Sheets).', phdError: 'Não foi possível carregar a lista de doutorandos a partir do Google Sheets. Tente novamente mais tarde.', pubNote: 'Artigos científicos publicados pelas equipes da rede CEBA desde 2012, com link para o DOI.', pubTeams: 'Todas as equipes', pubEtAl: (n) => `et al. (${n} autores)`, pubError: 'Não foi possível carregar a lista de publicações a partir do Google Sheets. Tente novamente mais tarde.', fallback: 'Esta seção está disponível apenas em inglês.',
    name: 'Sobrenome', first: 'Nome', unit: 'Unidade', email: 'E-mail', noUnit: '—',
    heroTitle: 'Desvendar a sustentabilidade da vida na <em>Amazônia</em>',
    heroText: 'Sediado na Guiana Francesa, o Laboratório de Excelência CEBA reúne equipes científicas francesas reconhecidas internacionalmente em torno da pesquisa sobre a biodiversidade amazônica.',
    heroCta: 'Conhecer a pesquisa', heroCta2: 'As equipes', heroPh: 'Foto em tela cheia — dossel amazônico', supported: 'Com o apoio de',
    stats: [['300+', 'pesquisadores'], ['12', 'unidades de pesquisa'], ['1.800+', 'publicações'], ['14 anos', 'de pesquisa']],
    missionsTitle: 'Nossas missões',
    missionsLead: 'O CEBA busca entender por que tantos organismos vivem nos ecossistemas tropicais, e compartilha esse conhecimento para além do meio acadêmico.',
    missions: [
      { id: 'research', title: 'Pesquisa de ponta na Guiana Francesa', text: 'O CEBA reúne equipes francesas reconhecidas internacionalmente e promove pesquisas inovadoras sobre a biodiversidade amazônica, em colaboração com os países da América do Sul.', tags: ['Biodescoberta', 'Adaptação', 'Saúde pública', 'Ecossistemas', 'Modelagem'] },
      { id: 'training', title: 'Formar os pesquisadores de amanhã', text: 'O CEBA financia doutorados e pós-doutorados, organiza escolas temáticas e articula em rede os mestrados da Universidade da Guiana.', tags: ['Doutorados', 'Pós-doutorados', 'Escolas temáticas', 'Mestrados'] },
      { id: 'about', hash: 'society', title: 'Compartilhar a ciência com a sociedade', text: 'O CEBA coloca seu conhecimento à disposição das autoridades locais, dos gestores de áreas naturais, das associações e dos atores da saúde pública.', tags: ['Tomadores de decisão', 'Gestores', 'Associações', 'Saúde'] }
    ],
    axesTitle: 'Seis eixos de pesquisa', axesLead: 'Da descoberta das espécies aos serviços prestados pela biodiversidade.', axis: 'Eixo',
    teamsTitle: '12 unidades de pesquisa', teamsLead: 'Na Guiana Francesa, nas Antilhas Francesas e na França continental.',
    latest: 'Últimas notícias', partners: 'Instituições parceiras',
    tagline: 'Laboratório de excelência dedicado ao estudo da biodiversidade amazônica, na Guiana Francesa.',
    explore: 'Explorar', follow: 'Siga o CEBA', address: 'UMR EcoFoG · Campus agronômico de Kourou – BP 316<br>97379 Kourou Cedex, Guiana Francesa',
    anr: 'O CEBA recebe auxílio do Estado francês gerido pela ANR no âmbito do programa Investissements d’Avenir (ANR-10-LABX-25-01).',
    siteName: 'Centro de estudos da biodiversidade amazônica',
    newsNote: 'As notícias do CEBA são publicadas em francês e em inglês. Aqui os títulos estão em português e os textos aparecem em inglês; use o filtro para vê-los em francês.',
    newsOnlyFr: 'O texto desta notícia não está disponível em português; ele é exibido em francês.', newsOnlyEn: 'O texto desta notícia não está disponível em português; ele é exibido em inglês.',
    rights: '© CEBA – Todos os direitos reservados', menu: 'Menu', error: 'Não foi possível carregar o conteúdo.'
  }
}

export const AXES = [
  ['biodecouverte', 'Biodécouverte', 'Biodiscovery', 'Biodescoberta'],
  ['genetique', 'Génétique et génomique de l’adaptation', 'Ecological genetics & genomics of adaptation', 'Genética e genômica ecológica da adaptação'],
  ['sante-publique', 'Biodiversité et santé publique', 'Biodiversity and public health', 'Biodiversidade e saúde pública'],
  ['ecosysteme', 'Processus écosystémiques', 'Ecosystem processes and biodiversity', 'Processos ecossistêmicos e biodiversidade'],
  ['modeliser', 'Modéliser la biodiversité', 'Modelling biodiversity in space and time', 'Modelar a biodiversidade no espaço e no tempo'],
  ['services', 'Services de la biodiversité', 'Services of biodiversity', 'Serviços da biodiversidade']
]

// Research units shown on the homepage (anchor on the About page, name, place)
export const UNITS = [
  ['amap', 'AMAP', 'Montpellier · Cayenne'], ['biogeco', 'BIOGECO', 'Cestas'], ['crbe', 'CRBE', 'Toulouse'], ['ecofog', 'EcoFoG', 'Kourou'],
  ['icsn', 'ICSN', 'Gif-sur-Yvette'], ['ipg', 'IPG', 'Cayenne'], ['isem', 'ISEM', 'Montpellier'], ['lc2s', 'LC2S', 'Antilles'],
  ['leeisa', 'LEEISA', 'Cayenne'], ['mivegec', 'MIVEGEC', 'Montpellier'], ['silva', 'SILVA', 'Nancy'], ['tbip', 'TBIP', 'Cayenne']
]

export const FUNDERS = [['Agence nationale de la recherche', 'logo-anr'], ['Investir l’avenir – Investissements d’Avenir', 'logo-investir-avenir']]
// [name, logo file in public/img (logo-<id>.png), or '' for a placeholder]
export const PARTNERS = [['CNRS', 'cnrs'], ['IRD', 'ird'], ['INRAE', 'inrae'], ['CIRAD', 'cirad'], ['AgroParisTech', 'agroparistech'],
  ['Université de Guyane', 'univ-guyane'], ['Université des Antilles', 'univ-antilles'],
  ['Institut Pasteur', 'pasteur'], ['Université de Montpellier', 'univ-montpellier'], ['Université de Toulouse', 'univ-toulouse']]
