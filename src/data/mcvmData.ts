export type Language = 'es' | 'en';

export type AppView =
  | 'inicio'
  | 'movimiento'
  | 'capitulos'
  | 'noticias'
  | 'participa'
  | 'aliados'
  | 'contacto';

export type ArticleCategory = 'Portada' | 'Comunicados' | 'Opinión';

export interface MenuTile {
  id: Exclude<AppView, 'inicio'>;
  number: string;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  meta: string;
  metaEn: string;
  image: string;
  imageAlt: string;
  imageAltEn: string;
  imagePosition?: string;
  spanClass: string;
}

export interface Article {
  id: string;
  slug: string;
  category: ArticleCategory;
  categoryEn: string;
  date: string;
  dateEn: string;
  readTime: string;
  readTimeEn: string;
  author?: string;
  location: string;
  title: string;
  titleEn: string;
  excerpt: string;
  excerptEn: string;
  image?: string;
  imageFit?: 'cover' | 'contain';
  imageCaption?: string;
  imageCaptionEn?: string;
  pullQuote: string;
  pullQuoteEn: string;
  keyPoints: string[];
  keyPointsEn: string[];
  body: string[];
  bodyEn: string[];
  featured?: boolean;
}

export interface Chapter {
  id: string;
  country: string;
  countryEn: string;
  region: 'Norteamérica' | 'Sudamérica' | 'Europa';
  regionEn: 'North America' | 'South America' | 'Europe';
  email: string;
  hubCity: string;
  focus: string;
  focusEn: string;
  x: number;
  y: number;
}

export interface LeadershipMember {
  name: string;
  role: string;
  roleEn: string;
  group: 'ejecutivo' | 'directiva';
  initials: string;
  photo: string;
}

export interface Ally {
  name: string;
  shortMark: string;
  logo: string;
  url: string;
  focus: string;
  focusEn: string;
}

export interface Pillar {
  number: string;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  detail: string;
  detailEn: string;
  scope: string;
  scopeEn: string;
}

export interface ParticipationPath {
  id: 'voluntariado' | 'capitulos' | 'apoyos' | 'inspira';
  number: string;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  description: string;
  descriptionEn: string;
  actionHint: string;
  actionHintEn: string;
  directContact: string;
  contactLabel: string;
}

export interface SocialDispatch {
  id: string;
  network: 'Instagram' | 'X';
  handle: string;
  topic: string;
  topicEn: string;
  headline: string;
  headlineEn: string;
  url: string;
}

export interface XPost {
  id: string;
  authorName: string;
  handle: string;
  topic: string;
  topicEn: string;
  text: string;
  textEn: string;
  image: string;
  url: string;
}

export const MCVM_LOGO = '/src/assets/mcvm/logo-color.jpg';

export const WELCOME_MENU_TILES: MenuTile[] = [
  {
    id: 'movimiento',
    number: '01',
    title: 'El Movimiento',
    titleEn: 'The Movement',
    subtitle: 'Identidad, Visión y Misión',
    subtitleEn: 'Identity, Vision & Mission',
    meta: '16 Directivos · 4 Ejes',
    metaEn: '16 Leaders · 4 Pillars',
    image: '/src/assets/mcvm/slides/banner01.jpg',
    imageAlt: 'Ciudadanos levantando las manos bajo la bandera de Venezuela',
    imageAltEn: 'Citizens raising hands beneath the Venezuelan flag',
    imagePosition: 'object-center',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'capitulos',
    number: '02',
    title: 'Capítulos en el Mundo',
    titleEn: 'Global Chapters',
    subtitle: 'Mapa interactivo y correos oficiales por país',
    subtitleEn: 'Interactive atlas & official chapter contacts',
    meta: '7 Países · América y Europa',
    metaEn: '7 Countries · Americas & Europe',
    image: '/src/assets/mcvm/slides/paris.jpg',
    imageAlt: 'Venezolanos en el exterior reunidos frente a la Torre Eiffel en París',
    imageAltEn: 'Venezuelan diaspora gathered near the Eiffel Tower in Paris',
    imagePosition: 'object-center',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'noticias',
    number: '03',
    title: 'Noticias y Comunicados',
    titleEn: 'News & Statements',
    subtitle: 'Pronunciamientos, opinión y archivo editorial',
    subtitleEn: 'Official statements, opinion & editorial archive',
    meta: 'Portada · 6 Publicaciones',
    metaEn: 'Cover · 6 Publications',
    image: '/src/assets/mcvm/posts/elecciones-presidenciales-en-venezuela-2024.jpg',
    imageAlt: 'Participación electoral y voto ciudadano venezolano',
    imageAltEn: 'Venezuelan democratic ballot participation',
    imagePosition: 'object-center',
    spanClass: 'md:col-span-3',
  },
  {
    id: 'participa',
    number: '04',
    title: 'Cómo Participar',
    titleEn: 'Get Involved',
    subtitle: 'Voluntariado, crea un capítulo, apoyos e Inspira',
    subtitleEn: 'Volunteer, launch a chapter, support & Inspira',
    meta: '4 Vías de Acción',
    metaEn: '4 Action Pathways',
    image:
      '/src/assets/mcvm/posts/los-venezolanos-estan-comprometidos-con-devolver-la-democracia-a-su-patria.jpg',
    imageAlt: 'Ciudadanos venezolanos caminando unidos con la bandera nacional',
    imageAltEn: 'Venezuelan citizens walking together carrying the national flag',
    imagePosition: 'object-[50%_25%]',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'aliados',
    number: '05',
    title: 'Redes y Aliados',
    titleEn: 'Networks & Allies',
    subtitle: 'Coalición de organizaciones y seguimiento en redes',
    subtitleEn: 'Allied civil society coalition & official social feeds',
    meta: '6 Aliados · Instagram y X',
    metaEn: '6 Allies · Instagram & X',
    image:
      '/src/assets/mcvm/posts/comunicado-los-derechos-de-las-personas-migrantes-y-refugiadas-son-derechos-huma.jpg',
    imageAlt: 'Comunidad de la diáspora venezolana reunida con su bandera',
    imageAltEn: 'Venezuelan diaspora community gathered with national flag',
    imagePosition: 'object-center',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'contacto',
    number: '06',
    title: 'Contacto y Sede Legal',
    titleEn: 'Contact & Legal HQ',
    subtitle: 'Escríbenos directamente · Registro sin fines de lucro',
    subtitleEn: 'Write directly · Florida nonprofit registration',
    meta: 'Miami-Dade, FL · 501(c)',
    metaEn: 'Miami-Dade, FL · 501(c)',
    image: '/src/assets/mcvm/news/vigilancia.jpg',
    imageAlt: 'Bandera de Venezuela ondeando al cielo',
    imageAltEn: 'Venezuelan flag waving against the sky',
    imagePosition: 'object-center',
    spanClass: 'md:col-span-3',
  },
];

export const ARTICLES: Article[] = [
  {
    id: 's-res-829',
    slug: '47-organizaciones-instan-senado-eeuu',
    category: 'Portada',
    categoryEn: 'Cover Dispatch',
    date: '30 de agosto de 2026',
    dateEn: 'August 30, 2026',
    readTime: '4 min de lectura',
    readTimeEn: '4 min read',
    location: 'Washington, D.C.',
    title:
      'Cuarenta y siete organizaciones venezolanas instan al Senado de EE.UU. a respaldar la Resolución S. Res. 829',
    titleEn:
      'Forty-seven Venezuelan organizations urge the U.S. Senate to back Resolution S. Res. 829',
    excerpt:
      'Una coalición de 47 organizaciones de la sociedad civil venezolana en Estados Unidos dirigió una comunicación oficial al Comité de Relaciones Exteriores del Senado para solicitar respaldo bipartidista a una transición democrática genuina.',
    excerptEn:
      'A coalition of 47 Venezuelan civil society organizations registered in the United States sent an official communication to the Senate Foreign Relations Committee requesting bipartisan backing for a genuine democratic transition.',
    image: '/src/assets/mcvm/slides/banner01.jpg',
    imageCaption:
      'Coalición de 47 organizaciones venezolanas en respaldo a la Resolución S. Res. 829.',
    imageCaptionEn:
      'Coalition of 47 Venezuelan organizations supporting Senate Resolution S. Res. 829.',
    pullQuote:
      'La legitimidad democrática no puede ser sustituida por arreglos políticos temporales que terminen perpetuándose a expensas de la voluntad soberana de los ciudadanos.',
    pullQuoteEn:
      'Democratic legitimacy cannot be replaced by temporary political arrangements that perpetuate themselves at the expense of citizens’ sovereign will.',
    keyPoints: [
      'Convocatoria a elecciones genuinamente libres, justas, transparentes y competitivas a la brevedad posible.',
      'Cese inmediato de la persecución política y liberación plena de todos los presos políticos.',
      'Participación segura e inclusiva de todos los actores democráticos y garantías frente a la detención arbitraria.',
      'Restablecimiento del orden constitucional y del Estado de Derecho como condición para la estabilidad regional.',
    ],
    keyPointsEn: [
      'Call for genuinely free, fair, transparent, and competitive elections as soon as possible.',
      'Immediate halt to political persecution and full release of all political prisoners.',
      'Safe, inclusive participation of all democratic actors and effective protection against arbitrary detention.',
      'Restoration of constitutional order and the rule of law as the foundation for regional stability.',
    ],
    body: [
      'Una sólida red de cuarenta y siete organizaciones de la sociedad civil venezolana registradas en los Estados Unidos dirigió una comunicación oficial a los miembros del Comité de Relaciones Exteriores del Senado estadounidense para solicitar el firme respaldo y copatrocinio de la Resolución S. Res. 829.',
      'La misiva, enviada al presidente del comité, el senador Risch, a la miembro de mayor rango (ranking member), la senadora Shaheen, y a los demás integrantes del cuerpo legislativo, enfatizó la urgencia de enviar un mensaje bipartidista contundente a favor de la soberanía popular y el restablecimiento del orden constitucional en Venezuela.',
      'Las organizaciones firmantes respaldan de manera categórica los principios rectores contenidos en la resolución, los cuales trazan una hoja de ruta indispensable: elecciones libres y competitivas, liberación inmediata de todos los presos políticos, restauración plena de las libertades civiles y garantías efectivas de seguridad para todos los participantes democráticos, incluida la líder María Corina Machado.',
      'El pronunciamiento recalca que una Venezuela pacífica y democrática resulta vital no solo para sus ciudadanos, sino también para la estabilidad del hemisferio, generando las condiciones necesarias para que millones de venezolanos desplazados puedan vislumbrar un futuro seguro en su propia patria.',
    ],
    bodyEn: [
      'A broad coalition of forty-seven Venezuelan civil society organizations registered in the United States addressed an official communication to the U.S. Senate Foreign Relations Committee calling for resolute backing and co-sponsorship of Resolution S. Res. 829.',
      'Directed to Committee Chairman Senator Risch, Ranking Member Senator Shaheen, and fellow senators, the letter underscored the urgency of sending an unmistakable bipartisan message in defense of popular sovereignty and constitutional order in Venezuela.',
      'Signatory organizations endorse the resolution’s core roadmap: genuinely free and competitive elections, the immediate release of all political prisoners, full restoration of civil liberties, and binding security guarantees for democratic leaders and participants, including María Corina Machado.',
      'The statement stresses that a peaceful, democratic Venezuela is essential to regional stability and creates the concrete conditions needed for millions of displaced Venezuelans to envision a dignified future back home.',
    ],
    featured: true,
  },
  {
    id: 'manifiesto-filadelfia',
    slug: 'el-manifiesto-de-filadelfia',
    category: 'Comunicados',
    categoryEn: 'Statements',
    date: '24 de septiembre de 2026',
    dateEn: 'September 24, 2026',
    readTime: '5 min de lectura',
    readTimeEn: '5 min read',
    location: 'Filadelfia, Pensilvania',
    title: 'El Manifiesto de Filadelfia: exigencia de transición real y dignidad migratoria',
    titleEn: 'The Philadelphia Manifesto: Demanding real transition and migrant dignity',
    excerpt:
      'Tras la III Cumbre de Organizaciones Venezolanas-Estadounidenses en Pensilvania, la diáspora hizo pública una hoja de ruta con doce pilares de auditoría cívica, justicia sin impunidad y defensa del debido proceso.',
    excerptEn:
      'Following the 3rd Summit of Venezuelan-American Organizations in Pennsylvania, the diaspora released a twelve-pillar roadmap centered on civic auditing, justice without impunity, and due process.',
    image: '/src/assets/mcvm/news/manifiesto.jpg',
    imageFit: 'contain',
    imageCaption: 'Emblema oficial de la III Cumbre de Organizaciones Venezolanas-Estadounidenses.',
    imageCaptionEn: 'Official emblem of the 3rd Summit of Venezuelan-American Organizations.',
    pullQuote:
      'Cambiar a quien encabeza el poder sin desmantelar las bases del autoritarismo es mera continuidad; la diáspora exige cambio de sistema y auditoría cívica permanente.',
    pullQuoteEn:
      'Changing who sits at the top without dismantling authoritarian structures is mere continuity; the diaspora demands systemic change and permanent civic oversight.',
    keyPoints: [
      'Cronograma electoral público, vinculante y con observación internacional, garantizando el voto en el exterior.',
      'Renovación integral e independiente del CNE y del Tribunal Supremo de Justicia.',
      'Auditoría cívica permanente sobre todo proceso de negociación o transición política.',
      'Rechazo a la criminalización migratoria, defensa del debido proceso y creación de una Red Global de Talento.',
    ],
    keyPointsEn: [
      'Public, binding electoral calendar with international observation and guaranteed diaspora voting.',
      'Comprehensive, independent renewal of electoral and judicial institutions.',
      'Permanent civic auditing of every negotiation and political transition milestone.',
      'Defense of migrant due process and creation of a Global Talent Network for national reconstruction.',
    ],
    body: [
      'La organización de los venezolanos en el exterior dio un paso decisivo hacia la incidencia política y la auditoría cívica. Tras el desarrollo de la III Cumbre de Organizaciones Venezolanas-Estadounidenses en Pensilvania, representantes de la diáspora presentaron el Manifiesto de Filadelfia, una declaración de principios frente a la coyuntura venezolana y los retos migratorios en Norteamérica.',
      'Lejos de asumir un papel pasivo, la comunidad organizada exige una transición democrática profunda que desmonte las estructuras autoritarias. El documento establece la necesidad de un cronograma electoral público y vinculante, la liberación inmediata de todos los presos políticos y el reconocimiento efectivo del derecho al voto de los venezolanos en el exterior sin trabas arbitrarias.',
      'En materia migratoria, el manifiesto defiende la dignidad y el debido proceso de las familias venezolanas con trámites legales pendientes, rechazando la perfilación y la criminalización colectiva. Al mismo tiempo, convoca a articular una Red Global de Talento y relevo generacional para aportar capacidades técnicas a la reconstrucción institucional del país.',
    ],
    bodyEn: [
      'Organized Venezuelans abroad took a decisive step toward policy advocacy and civic auditing. Following the 3rd Summit of Venezuelan-American Organizations in Pennsylvania, diaspora delegates issued the Philadelphia Manifesto—a clear framework addressing Venezuela’s political crossroads and migration challenges.',
      'Refusing a passive bystander role, the organized diaspora calls for a deep democratic transition that dismantles authoritarian structures. The document demands a binding public electoral calendar, immediate release of all political prisoners, and unobstructed diaspora voting rights.',
      'On migration, the manifesto upholds dignity and due process for families with pending legal proceedings, rejecting collective criminalization. Simultaneously, it launches a Global Talent Network to mobilize diaspora expertise for institutional reconstruction.',
    ],
  },
  {
    id: 'ejes-vigilancia',
    slug: 'el-nuevo-reto-de-la-sociedad-civil-cambiar-los-ejes-de-vigilancia',
    category: 'Opinión',
    categoryEn: 'Opinion',
    date: '1 de septiembre de 2026',
    dateEn: 'September 1, 2026',
    readTime: '6 min de lectura',
    readTimeEn: '6 min read',
    author: 'Ana Julia Jatar',
    location: 'Análisis Cívico',
    title: 'El nuevo reto de la sociedad civil: cambiar los ejes de vigilancia',
    titleEn: 'Civil society’s new challenge: Shifting the axes of oversight',
    excerpt:
      'Ante un escenario donde las decisiones sobre la transición se comparten más allá de Caracas, la sociedad civil venezolana debe articular cuatro ejes de transparencia y rendición de cuentas.',
    excerptEn:
      'In a shifting landscape where transition decisions extend beyond Caracas, Venezuelan civil society must establish four clear pillars of transparency and accountability.',
    image: '/src/assets/mcvm/news/vigilancia.jpg',
    imageCaption: 'Vigilancia cívica y control ciudadano por la transparencia institucional.',
    imageCaptionEn: 'Civic oversight and citizen accountability for institutional transparency.',
    pullQuote:
      'El principio de transparencia y rendición de cuentas abre una nueva y fértil área para el trabajo organizado de la sociedad civil venezolana.',
    pullQuoteEn:
      'The principles of transparency and public accountability open a vital new frontier for organized Venezuelan civil society.',
    keyPoints: [
      'Eje 1: Vigilancia sobre el ejercicio del poder económico y transparencia en los ingresos petroleros.',
      'Eje 2: Control ciudadano sobre los mecanismos administrativos y acuerdos internacionales.',
      'Eje 3: Protección jurídica de las libertades públicas y documentación independiente.',
      'Eje 4: Articulación estratégica entre la sociedad civil interna y la diáspora organizada.',
    ],
    keyPointsEn: [
      'Axis 1: Oversight of economic power and public accounting of petroleum revenues.',
      'Axis 2: Citizen scrutiny of administrative mechanisms and international agreements.',
      'Axis 3: Legal protection of civil liberties and independent documentation.',
      'Axis 4: Strategic coordination between domestic civil society and the organized diaspora.',
    ],
    body: [
      'Durante años los venezolanos tuvimos claro quién era el adversario. En ese contexto de represión, la sociedad civil aprendió a documentar abusos, denunciar violaciones de derechos humanos, organizarse y resistir. Esa constancia permitió construir la abrumadora mayoría política que se expresó el 28 de julio de 2024.',
      'Hoy el escenario es distinto y exige respuestas a la altura. El desplazamiento del centro de gravedad de las decisiones impone actualizar el eje de nuestra vigilancia ciudadana, aplicando estándares estrictos de transparencia y rendición de cuentas sobre toda decisión que comprometa el patrimonio o el futuro político de la nación.',
      'El primer eje fundamental consiste en vigilar el ejercicio del poder económico: exigir claridad pública sobre los ingresos petroleros, sus mecanismos de administración y su destino efectivo en beneficio de los venezolanos. La vigilancia democrática no descansa; evoluciona para proteger el interés público.',
    ],
    bodyEn: [
      'For years Venezuelans knew exactly where power sat. Under repression, civil society learned to document abuses, denounce human rights violations, organize, and build the overwhelming democratic majority expressed on July 28, 2024.',
      'Today’s landscape requires updated civic tools. As decision-making gravity shifts across borders, civil society must adapt its oversight axes—insisting on rigorous transparency and public accountability for every decision affecting national resources and constitutional rights.',
      'The first core axis is economic oversight: demanding verifiable public accounting of petroleum revenues, their administrative mechanisms, and their real allocation for the Venezuelan people. Democratic vigilance never retires; it evolves to safeguard the public interest.',
    ],
  },
  {
    id: 'pronunciamiento-marco-rubio',
    slug: 'pronunciamiento-marco-rubio',
    category: 'Comunicados',
    categoryEn: 'Statements',
    date: '7 de septiembre de 2026',
    dateEn: 'September 7, 2026',
    readTime: '4 min de lectura',
    readTimeEn: '4 min read',
    location: 'Miami, Florida',
    title: 'Pronunciamiento del MCVM al Secretario de Estado Marco Rubio',
    titleEn: 'MCVM Statement to U.S. Secretary of State Marco Rubio',
    excerpt:
      'Carta abierta solicitando que la política exterior hacia Venezuela se rija por la legitimidad democrática, la transparencia constitucional sobre los recursos nacionales y el respeto al Estado de Derecho.',
    excerptEn:
      'Open letter urging that foreign policy toward Venezuela uphold democratic legitimacy, constitutional transparency over national resources, and the rule of law.',
    image: '/src/assets/mcvm/news/rubio.jpeg',
    imageCaption: 'Comunicado institucional dirigido a la Secretaría de Estado de EE.UU.',
    imageCaptionEn: 'Institutional statement addressed to the U.S. Secretary of State.',
    pullQuote:
      'Los recursos naturales de Venezuela pertenecen a la nación venezolana y todo acuerdo estratégico debe sujetarse a la Constitución y a la transparencia en un Estado de Derecho.',
    pullQuoteEn:
      'Venezuela’s natural resources belong to the Venezuelan nation, and every strategic agreement must be bound by the Constitution and transparent rule of law.',
    keyPoints: [
      'Exigencia de legitimidad democrática previa frente a cualquier acuerdo político o económico.',
      'Defensa de la soberanía constitucional sobre los recursos estratégicos de la nación.',
      'Reafirmación de que la estabilidad económica duradera requiere institucionalidad democrática.',
    ],
    keyPointsEn: [
      'Democratic legitimacy must precede long-term political or economic commitments.',
      'Constitutional sovereignty and transparency over strategic national resources.',
      'Lasting economic recovery and international investment require restored democratic institutions.',
    ],
    body: [
      'El Movimiento Ciudadano Venezolanos en el Mundo dirigió una carta abierta al Secretario de Estado de los Estados Unidos, Marco Rubio, apelando a los principios históricos de defensa de la democracia, los derechos humanos y el orden constitucional.',
      'El comunicado subraya que la esperanza de los venezolanos radica en una verdadera transición democrática y no en acuerdos celebrados al margen de la voluntad popular. Cualquier compromiso sobre recursos estratégicos de la nación debe someterse a la Constitución y a controles transparentes.',
      'MCVM reafirma que la estabilidad económica y la inversión internacional son indispensables para la reconstrucción venezolana, pero solo serán sostenibles sobre la base firme del Estado de Derecho y la legitimidad ciudadana.',
    ],
    bodyEn: [
      'MCVM addressed an open letter to U.S. Secretary of State Marco Rubio appealing to shared foundational principles of democracy, human rights, and constitutional order.',
      'The statement emphasizes that Venezuelans aspire to a genuine democratic transition rather than opaque arrangements divorced from popular sovereignty. Any commitment involving strategic national resources must abide by constitutional transparency.',
      'MCVM affirms that economic stability and international investment are indispensable for rebuilding Venezuela—and can only endure when anchored in the rule of law and democratic legitimacy.',
    ],
  },
  {
    id: 'foro-reconstruccion',
    slug: 'invitacion-al-foro-virtual-la-reconstruccion-de-venezuela-un-reto-de-todos',
    category: 'Comunicados',
    categoryEn: 'Statements',
    date: '22 de octubre de 2025',
    dateEn: 'October 22, 2025',
    readTime: '3 min de lectura',
    readTimeEn: '3 min read',
    location: 'Foro Internacional · En línea',
    title: 'Foro Virtual: “La Reconstrucción de Venezuela: Un Reto de Todos”',
    titleEn: 'Virtual Forum: “Rebuilding Venezuela: A Challenge for All”',
    excerpt:
      'Encuentro de análisis con Magalli Meda, Gustavo García y Laura Cristina Dib sobre escenarios de transición democrática, planes económicos y el rol estratégico de la diáspora.',
    excerptEn:
      'Policy forum featuring Magalli Meda, Gustavo García, and Laura Cristina Dib examining transition scenarios, economic recovery plans, and the diaspora’s strategic role.',
    image: '/src/assets/mcvm/posts/foro-reconstruccion.jpg',
    imageCaption: 'Encuentro ciudadano internacional de la diáspora venezolana.',
    imageCaptionEn: 'International civic gathering of the Venezuelan diaspora.',
    pullQuote:
      'La reconstrucción institucional y económica de Venezuela convoca el talento, la preparación y la articulación de cada ciudadano dentro y fuera del país.',
    pullQuoteEn:
      'Rebuilding Venezuela’s institutions and economy calls for the talent, preparation, and coordination of citizens both inside the country and abroad.',
    keyPoints: [
      'Participación de Magalli Meda, Gustavo García (ex economista en jefe fiscal del BID) y Laura Cristina Dib (directora del Programa de Venezuela en WOLA).',
      'Evaluación de escenarios de transición política y recuperación institucional.',
      'Hoja de ruta para la articulación cívica de la diáspora venezolana.',
    ],
    keyPointsEn: [
      'Featured speakers: Magalli Meda, Gustavo García (former IDB Chief Fiscal Economist), and Laura Cristina Dib (WOLA Venezuela Program Director).',
      'Analysis of democratic transition scenarios and institutional recovery plans.',
      'Action framework for organized diaspora participation.',
    ],
    body: [
      'El Movimiento Ciudadano Venezolanos en el Mundo convocó a periodistas, líderes comunitarios, integrantes de la diáspora y ciudadanos al foro virtual “La Reconstrucción de Venezuela: Un Reto de Todos”.',
      'El panel reunió a destacados especialistas: Magalli Meda, activista política y jefa de campaña; Gustavo García, académico y ex economista en jefe de la División Fiscal del BID; y Laura Cristina Dib, directora del Programa de Venezuela en WOLA.',
      'Durante la jornada se analizaron los escenarios de transición hacia la democracia, las prioridades de recuperación económica y social, y el papel concreto de los capítulos de la diáspora para acompañar la reconstrucción nacional.',
    ],
    bodyEn: [
      'MCVM convened journalists, community leaders, diaspora members, and citizens for the virtual forum “Rebuilding Venezuela: A Challenge for All.”',
      'The panel featured Magalli Meda, political strategist; Gustavo García, economist and former Chief Fiscal Economist at the Inter-American Development Bank; and Laura Cristina Dib, Director of the Venezuela Program at WOLA.',
      'Discussions examined democratic transition scenarios, economic and social stabilization priorities, and how diaspora chapters can actively contribute to national recovery.',
    ],
  },
  {
    id: 'nobel-2025',
    slug: 'nobel-peace-prize-2025',
    category: 'Comunicados',
    categoryEn: 'Statements',
    date: '13 de octubre de 2025',
    dateEn: 'October 13, 2025',
    readTime: '2 min de lectura',
    readTimeEn: '2 min read',
    location: 'Oslo · Comunicado Institucional',
    title: 'Premio Nobel de la Paz 2025: reconocimiento a la lucha democrática de Venezuela',
    titleEn: '2025 Nobel Peace Prize: Recognition of Venezuela’s democratic struggle',
    excerpt:
      'El Premio Nobel de la Paz 2025 fue otorgado a María Corina Machado por su incansable labor en la promoción de los derechos democráticos y la transición pacífica en Venezuela.',
    excerptEn:
      'The 2025 Nobel Peace Prize was awarded to María Corina Machado for her tireless defense of democratic rights and a peaceful transition in Venezuela.',
    image: '/src/assets/mcvm/news/maria-corina-machado.jpg',
    imageCaption: 'María Corina Machado — Premio Nobel de la Paz 2025.',
    imageCaptionEn: 'María Corina Machado — 2025 Nobel Peace Prize Laureate.',
    pullQuote:
      'Un reconocimiento internacional a la perseverancia cívica de millones de venezolanos comprometidos con una transición justa y pacífica hacia la democracia.',
    pullQuoteEn:
      'An international recognition of the civic perseverance of millions of Venezuelans committed to a just and peaceful transition to democracy.',
    keyPoints: [
      'Reconocimiento otorgado por el Comité Nobel a María Corina Machado (participación 1/1).',
      'Destaca la defensa pacífica de los derechos políticos y ciudadanos del pueblo venezolano.',
      'Visibiliza a escala global la causa democrática venezolana.',
    ],
    keyPointsEn: [
      'Awarded by the Norwegian Nobel Committee to María Corina Machado (full share 1/1).',
      'Highlights the peaceful defense of democratic rights for the Venezuelan people.',
      'Elevates Venezuela’s civic cause on the global stage.',
    ],
    body: [
      'El Movimiento Ciudadano Venezolanos en el Mundo celebra el otorgamiento del Premio Nobel de la Paz 2025 a María Corina Machado, reconocido por el Comité Nobel “por su incansable trabajo promoviendo los derechos democráticos del pueblo de Venezuela y por su lucha para lograr una transición justa y pacífica de la dictadura a la democracia”.',
      'Este galardón honra la determinación cívica de millones de ciudadanos dentro de Venezuela y en cada país de acogida que han mantenido viva la exigencia de libertad, elecciones transparentes y respeto a los derechos humanos.',
    ],
    bodyEn: [
      'MCVM celebrates the awarding of the 2025 Nobel Peace Prize to María Corina Machado, cited by the Nobel Committee “for her tireless work promoting democratic rights for the people of Venezuela and for her struggle to achieve a just and peaceful transition from dictatorship to democracy.”',
      'This distinction honors the civic determination of millions of citizens across Venezuela and the global diaspora who continue advocating for freedom, transparent elections, and human rights.',
    ],
  },
];

export const CHAPTERS: Chapter[] = [
  {
    id: 'usa',
    country: 'Estados Unidos',
    countryEn: 'United States',
    region: 'Norteamérica',
    regionEn: 'North America',
    email: 'usa@venezolanosenelmundo.org',
    hubCity: 'Miami-Dade, FL · Washington, D.C.',
    focus:
      'Sede legal (501c Florida), incidencia ante el Congreso de EE.UU. y defensa del debido proceso migratorio.',
    focusEn:
      'Legal headquarters (Florida nonprofit), U.S. Congressional advocacy, and migrant due process defense.',
    x: 255,
    y: 195,
  },
  {
    id: 'mexico',
    country: 'México',
    countryEn: 'Mexico',
    region: 'Norteamérica',
    regionEn: 'North America',
    email: 'mexico@venezolanosenelmundo.org',
    hubCity: 'Ciudad de México · Monterrey',
    focus:
      'Orientación comunitaria, derechos de identidad y articulación cultural de la diáspora en México.',
    focusEn: 'Community guidance, identity rights, and cultural outreach across Mexico.',
    x: 205,
    y: 250,
  },
  {
    id: 'colombia',
    country: 'Colombia',
    countryEn: 'Colombia',
    region: 'Sudamérica',
    regionEn: 'South America',
    email: 'colombia@venezolanosenelmundo.org',
    hubCity: 'Bogotá · Barranquilla · Medellín',
    focus:
      'Integración socioeconómica, redes de apoyo local y coordinación con organizaciones aliadas.',
    focusEn:
      'Socioeconomic integration, local support networks, and coalition work with regional allies.',
    x: 292,
    y: 318,
  },
  {
    id: 'peru',
    country: 'Perú',
    countryEn: 'Peru',
    region: 'Sudamérica',
    regionEn: 'South America',
    email: 'peru@venezolanosenelmundo.org',
    hubCity: 'Lima · Arequipa',
    focus: 'Asesoría cívica, regularización migratoria y capacitación ciudadana en comunidad.',
    focusEn: 'Civic guidance, migration regularization, and community capacity building.',
    x: 280,
    y: 374,
  },
  {
    id: 'bolivia',
    country: 'Bolivia',
    countryEn: 'Bolivia',
    region: 'Sudamérica',
    regionEn: 'South America',
    email: 'bolivia@venezolanosenelmundo.org',
    hubCity: 'La Paz · Santa Cruz',
    focus: 'Acompañamiento comunitario, enlaces consulares ciudadanos y actividades educativas.',
    focusEn: 'Community support, citizen networks, and civic education activities.',
    x: 326,
    y: 398,
  },
  {
    id: 'chile',
    country: 'Chile',
    countryEn: 'Chile',
    region: 'Sudamérica',
    regionEn: 'South America',
    email: 'chile@venezolanosenelmundo.org',
    hubCity: 'Santiago · Valparaíso',
    focus:
      'Participación cívica, defensa de derechos de identidad y vínculo con la sociedad chilena.',
    focusEn: 'Civic engagement, identity rights advocacy, and integration initiatives in Chile.',
    x: 304,
    y: 462,
  },
  {
    id: 'espana',
    country: 'España',
    countryEn: 'Spain',
    region: 'Europa',
    regionEn: 'Europe',
    email: 'espana@venezolanosenelmundo.org',
    hubCity: 'Madrid · Barcelona · Valencia',
    focus:
      'Enlace con instituciones europeas, derechos políticos en el exterior y red profesional iberoamericana.',
    focusEn:
      'European institutional outreach, overseas voting advocacy, and professional diaspora networks.',
    x: 562,
    y: 174,
  },
];

export const PILLARS: Pillar[] = [
  {
    number: '01',
    title: 'Defensa de Derechos Fundamentales',
    titleEn: 'Defense of Fundamental Rights',
    summary:
      'Protección integral de derechos humanos, civiles, políticos, económicos, sociales y culturales.',
    summaryEn:
      'Comprehensive advocacy for human, civil, political, economic, social, and cultural rights.',
    detail:
      'Actuamos conforme al ordenamiento jurídico aplicable y a los tratados internacionales, respaldando el derecho a la identidad, al debido proceso y a la participación política de los venezolanos dentro y fuera del país.',
    detailEn:
      'We act in accordance with applicable legal frameworks and international treaties, championing identity rights, due process, and political participation for Venezuelans worldwide.',
    scope: 'Tratados Internacionales · Identidad · Voto Exterior',
    scopeEn: 'International Treaties · Identity · Overseas Voting',
  },
  {
    number: '02',
    title: 'Educación Cívica y Asesoría',
    titleEn: 'Civic Education & Advisory',
    summary: 'Capacitación, orientación institucional y actividades cívicas y benéficas.',
    summaryEn: 'Training, institutional guidance, and civic programs tailored to diaspora communities.',
    detail:
      'Asesoramos a personas e instituciones mediante foros públicos, documentos técnicos y espacios de formación que fortalecen el liderazgo ciudadano en cada país de acogida.',
    detailEn:
      'We advise individuals and institutions through public forums, policy briefs, and training workshops that strengthen citizen leadership in every host country.',
    scope: 'Foros · Formación · Orientación Institucional',
    scopeEn: 'Forums · Training · Institutional Guidance',
  },
  {
    number: '03',
    title: 'Democracia, Justicia y Pluralismo',
    titleEn: 'Democracy, Justice & Pluralism',
    summary:
      'Promoción activa de la libertad, la paz, la igualdad, la dignidad humana y el Estado de Derecho.',
    summaryEn:
      'Active promotion of liberty, peace, equality, human dignity, and constitutional rule of law.',
    detail:
      'Movilizamos a la comunidad internacional para impulsar una transición democrática genuina en Venezuela, exigiendo transparencia y rendición de cuentas sin impunidad.',
    detailEn:
      'We mobilize international partners to support a genuine democratic transition in Venezuela, insisting on transparency and accountability without impunity.',
    scope: 'Incidencia Internacional · Auditoría Cívica',
    scopeEn: 'International Advocacy · Civic Auditing',
  },
  {
    number: '04',
    title: 'Articulación Global de la Diáspora',
    titleEn: 'Global Diaspora Coordination',
    summary: 'Cooperación con organizaciones aliadas y crecimiento de capítulos ciudadanos.',
    summaryEn: 'Coalition building with allied organizations and expansion of local chapters worldwide.',
    detail:
      'Impulsamos la participación ciudadana organizada conectando capítulos nacionales, redes profesionales y organizaciones de objetivos compatibles en América y Europa.',
    detailEn:
      'We foster organized civic participation by linking national chapters, professional networks, and like-minded civil society organizations across the Americas and Europe.',
    scope: '7 Países · Red de Aliados · Voluntariado',
    scopeEn: '7 Countries · Allied Network · Volunteering',
  },
];

export const LEADERSHIP: LeadershipMember[] = [
  {
    name: 'Humberto Calderón Berti',
    role: 'Presidente',
    roleEn: 'President',
    group: 'ejecutivo',
    initials: 'HC',
    photo: '/src/assets/mcvm/board/humberto-calderon.jpg',
  },
  {
    name: 'Ana Julia Jatar',
    role: 'Vicepresidenta',
    roleEn: 'Vice President',
    group: 'ejecutivo',
    initials: 'AJ',
    photo: '/src/assets/mcvm/board/anajulia.png',
  },
  {
    name: 'Liliana Ponce García',
    role: 'Tesorera',
    roleEn: 'Treasurer',
    group: 'ejecutivo',
    initials: 'LP',
    photo: '/src/assets/mcvm/board/liliana.png',
  },
  {
    name: 'Pilin León',
    role: 'Secretaria',
    roleEn: 'Secretary',
    group: 'ejecutivo',
    initials: 'PL',
    photo: '/src/assets/mcvm/board/pilin.png',
  },
  {
    name: 'María Carmela Rodríguez Yárnoz',
    role: 'Directora General',
    roleEn: 'Executive Director',
    group: 'ejecutivo',
    initials: 'MR',
    photo: '/src/assets/mcvm/board/carmela.jpg',
  },
  {
    name: 'Nancy H. Arellano Suárez',
    role: 'Directiva',
    roleEn: 'Board Member',
    group: 'directiva',
    initials: 'NA',
    photo: '/src/assets/mcvm/board/nancy.png',
  },
  {
    name: 'María Alejandra Aristeguieta',
    role: 'Directiva',
    roleEn: 'Board Member',
    group: 'directiva',
    initials: 'MA',
    photo: '/src/assets/mcvm/board/maria.jpeg',
  },
  {
    name: 'Luis Augusto Colmenares Gilly',
    role: 'Directivo',
    roleEn: 'Board Member',
    group: 'directiva',
    initials: 'LC',
    photo: '/src/assets/mcvm/board/colmenares.png',
  },
  {
    name: 'Luis Felipe Corona',
    role: 'Directivo',
    roleEn: 'Board Member',
    group: 'directiva',
    initials: 'LF',
    photo: '/src/assets/mcvm/board/corona.png',
  },
  {
    name: 'Ana Gil García',
    role: 'Directiva',
    roleEn: 'Board Member',
    group: 'directiva',
    initials: 'AG',
    photo: '/src/assets/mcvm/board/anagil.jpeg',
  },
  {
    name: 'Francisca Gil',
    role: 'Directiva',
    roleEn: 'Board Member',
    group: 'directiva',
    initials: 'FG',
    photo: '/src/assets/mcvm/board/francisca.png',
  },
  {
    name: 'Braulio Jatar Alonso',
    role: 'Directivo',
    roleEn: 'Board Member',
    group: 'directiva',
    initials: 'BJ',
    photo: '/src/assets/mcvm/board/braulio-jatar.jpg',
  },
  {
    name: 'Ildemaro Martínez',
    role: 'Directivo',
    roleEn: 'Board Member',
    group: 'directiva',
    initials: 'IM',
    photo: '/src/assets/mcvm/board/ildemaro.png',
  },
  {
    name: 'Paciano Padrón',
    role: 'Directivo',
    roleEn: 'Board Member',
    group: 'directiva',
    initials: 'PP',
    photo: '/src/assets/mcvm/board/paciano.png',
  },
  {
    name: 'Ricardo Pinza Spinatelli',
    role: 'Directivo',
    roleEn: 'Board Member',
    group: 'directiva',
    initials: 'RP',
    photo: '/src/assets/mcvm/board/ricardo.png',
  },
  {
    name: 'Eddie A. Ramírez Serfaty',
    role: 'Directivo',
    roleEn: 'Board Member',
    group: 'directiva',
    initials: 'ER',
    photo: '/src/assets/mcvm/board/eddie.jpg',
  },
];

export const ALLIES: Ally[] = [
  {
    name: 'Sin Mordaza',
    shortMark: 'SM',
    logo: '/src/assets/mcvm/allies/sinmordaza.png',
    url: 'https://unmundosinmordaza.org',
    focus: 'Derechos humanos y libertad de expresión',
    focusEn: 'Human rights & freedom of expression',
  },
  {
    name: 'VenAmérica',
    shortMark: 'VA',
    logo: '/src/assets/mcvm/allies/venamerica.png',
    url: 'https://venamerica.org',
    focus: 'Integración de venezolanos en Norteamérica',
    focusEn: 'Venezuelan integration in North America',
  },
  {
    name: 'VeneActiva',
    shortMark: 'VN',
    logo: '/src/assets/mcvm/allies/veneactiva.png',
    url: 'https://veneactiva.org',
    focus: 'Inclusión social y apoyo a migrantes',
    focusEn: 'Social inclusion & migrant support',
  },
  {
    name: 'Venezuelan American Alliance',
    shortMark: 'VAA',
    logo: '/src/assets/mcvm/allies/vaa.png',
    url: 'https://venezuelanamericanalliance.org',
    focus: 'Incidencia cívica y política en EE.UU.',
    focusEn: 'Civic & policy advocacy in the U.S.',
  },
  {
    name: 'Venezolanos en Barranquilla',
    shortMark: 'VB',
    logo: '/src/assets/mcvm/allies/barranquilla.png',
    url: 'https://venezolanosenbarranquilla.org',
    focus: 'Atención comunitaria en el Caribe colombiano',
    focusEn: 'Community support in northern Colombia',
  },
  {
    name: 'Creemos Alianza Ciudadana',
    shortMark: 'CAC',
    logo: '/src/assets/mcvm/allies/creemos.png',
    url: 'https://creemosalianzaciudadana.org',
    focus: 'Red cívica y reconstrucción democrática',
    focusEn: 'Civic network & democratic rebuilding',
  },
];

export const PARTICIPATION_PATHS: ParticipationPath[] = [
  {
    id: 'voluntariado',
    number: '01',
    title: 'Voluntariado Ciudadano',
    titleEn: 'Citizen Volunteering',
    subtitle: 'Aporta tu tiempo y talento profesional',
    subtitleEn: 'Contribute your time and professional skills',
    description:
      'Súmate a nuestras mesas de trabajo en comunicación, asesoría legal, educación cívica o articulación comunitaria desde cualquier ciudad del mundo.',
    descriptionEn:
      'Join working groups in communications, legal guidance, civic education, or local outreach from anywhere in the world.',
    actionHint: 'Indícanos tu país, área de experiencia y disponibilidad.',
    actionHintEn: 'Tell us your country, area of expertise, and availability.',
    directContact: 'info@venezolanosenelmundo.org',
    contactLabel: 'info@venezolanosenelmundo.org',
  },
  {
    id: 'capitulos',
    number: '02',
    title: 'Únete o Crea un Capítulo',
    titleEn: 'Join or Launch a Chapter',
    subtitle: 'Organiza a la comunidad en tu país',
    subtitleEn: 'Organize the diaspora in your country',
    description:
      'Contamos con capítulos activos en 7 países y seguimos creciendo. Conéctate con el equipo local o propón la apertura de un nuevo capítulo en tu región.',
    descriptionEn:
      'We have active chapters across 7 countries and continue expanding. Connect with your local team or propose launching a chapter in your region.',
    actionHint: 'Selecciona tu país de residencia o indica la nueva ciudad.',
    actionHintEn: 'Select your country of residence or propose a new city.',
    directContact: 'info@venezolanosenelmundo.org',
    contactLabel: 'Directorio de 7 países',
  },
  {
    id: 'apoyos',
    number: '03',
    title: 'Apoyos y Alianzas',
    titleEn: 'Support & Partnerships',
    subtitle: 'Fortalece la defensa de nuestros derechos',
    subtitleEn: 'Strengthen the defense of our rights',
    description:
      'Somos un movimiento civil sin fines de lucro sostenido por el compromiso ciudadano. Si representas una organización o deseas aportar recursos o servicios, conversemos.',
    descriptionEn:
      'We are a citizen-led nonprofit movement. If you represent an organization or wish to contribute resources or pro-bono services, let us connect.',
    actionHint: 'Cuéntanos qué tipo de colaboración institucional o apoyo deseas ofrecer.',
    actionHintEn: 'Share how you or your organization would like to collaborate.',
    directContact: 'info@venezolanosenelmundo.org',
    contactLabel: 'info@venezolanosenelmundo.org',
  },
  {
    id: 'inspira',
    number: '04',
    title: 'Campaña Inspira',
    titleEn: 'Inspira Campaign',
    subtitle: 'Comparte tu voz desde la diáspora',
    subtitleEn: 'Share your voice from abroad',
    description:
      'Envía una foto y un mensaje desde el país donde te encuentras para visibilizar la historia de los venezolanos en el mundo y construir esperanza compartida.',
    descriptionEn:
      'Send a message and photograph from your host country to highlight the stories of Venezuelans worldwide and inspire collective hope.',
    actionHint: 'También puedes etiquetarnos directamente en Instagram @mc.venezolanosenelmundo.',
    actionHintEn: 'You can also tag us directly on Instagram @mc.venezolanosenelmundo.',
    directContact: 'https://www.instagram.com/mc.venezolanosenelmundo/',
    contactLabel: '@mc.venezolanosenelmundo',
  },
];

export const SOCIAL_DISPATCHES: SocialDispatch[] = [
  {
    id: 's1',
    network: 'X',
    handle: '@mcvm_oficial',
    topic: 'Derechos Humanos',
    topicEn: 'Human Rights',
    headline:
      'OVP denuncia nueva muerte bajo custodia en el centro penitenciario El Marite y exige atención médica urgente.',
    headlineEn:
      'OVP denounces a new death in custody at El Marite prison and calls for urgent medical attention.',
    url: 'https://x.com/mcvm_oficial',
  },
  {
    id: 's2',
    network: 'Instagram',
    handle: '@mc.venezolanosenelmundo',
    topic: 'Sociedad',
    topicEn: 'Society',
    headline:
      'Paro nacional en escuelas, universidades y hospitales ante exigencias de salarios y condiciones dignas.',
    headlineEn:
      'Nationwide walkout across schools, universities, and hospitals demanding dignified wages.',
    url: 'https://www.instagram.com/mc.venezolanosenelmundo/',
  },
  {
    id: 's3',
    network: 'X',
    handle: '@mcvm_oficial',
    topic: 'Institucionalidad',
    topicEn: 'Institutions',
    headline:
      'Juan Miguel Matheus: el cronograma electoral debe ceñirse a la Constitución y requiere reformas profundas.',
    headlineEn:
      'Juan Miguel Matheus: the electoral calendar must follow the Constitution and deep institutional reform.',
    url: 'https://x.com/mcvm_oficial',
  },
  {
    id: 's4',
    network: 'Instagram',
    handle: '@mc.venezolanosenelmundo',
    topic: 'Comunidad',
    topicEn: 'Community',
    headline:
      'Venezuela se consagra campeona del Mundial de Béisbol Sub-23 tras vencer a Australia en Managua.',
    headlineEn:
      'Venezuela wins the U-23 Baseball World Cup after defeating Australia in Managua.',
    url: 'https://www.instagram.com/mc.venezolanosenelmundo/',
  },
];

export const X_OFFICIAL_POSTS: XPost[] = [
  {
    id: '2122390309799862419',
    authorName: 'Movimiento Ciudadano Venezolanos en el Mundo',
    handle: '@mcvm_oficial',
    topic: 'Derechos Humanos',
    topicEn: 'Human Rights',
    text: 'OVP denuncia nueva muerte bajo custodia: recluso Blas Federico Mendoza Gallardo fallece por complicaciones de salud en la cárcel de El Marite.',
    textEn:
      'OVP denounces a new death in custody: inmate Blas Federico Mendoza Gallardo dies from health complications at El Marite prison.',
    image: '/src/assets/mcvm/social/p1.webp',
    url: 'https://x.com/mcvm_oficial/status/2122390309799862419',
  },
  {
    id: '2122363783058534846',
    authorName: 'Movimiento Ciudadano Venezolanos en el Mundo',
    handle: '@mcvm_oficial',
    topic: 'Orgullo Nacional',
    topicEn: 'National Pride',
    text: '¡Orgullo nacional! Venezuela se consagra campeona del Mundial de Béisbol Sub-23 tras vencer a Australia en Managua.',
    textEn:
      'National pride! Venezuela is crowned champion of the U-23 Baseball World Cup after defeating Australia in Managua.',
    image: '/src/assets/mcvm/social/p2.webp',
    url: 'https://x.com/mcvm_oficial/status/2122363783058534846',
  },
  {
    id: '2122363162481820139',
    authorName: 'Movimiento Ciudadano Venezolanos en el Mundo',
    handle: '@mcvm_oficial',
    topic: 'Sociedad',
    topicEn: 'Society',
    text: 'Paro nacional paraliza escuelas, universidades y hospitales en Venezuela ante exigencias de salarios y aguinaldos dignos.',
    textEn:
      'Nationwide strike halts schools, universities, and hospitals across Venezuela amid demands for dignified wages and year-end bonuses.',
    image: '/src/assets/mcvm/social/p3.webp',
    url: 'https://x.com/mcvm_oficial/status/2122363162481820139',
  },
  {
    id: '2122342218728079837',
    authorName: 'Movimiento Ciudadano Venezolanos en el Mundo',
    handle: '@mcvm_oficial',
    topic: 'Institucionalidad',
    topicEn: 'Institutions',
    text: 'Juan Miguel Matheus: el cronograma electoral se fijará según lo que establezca la Constitución y exige reformas profundas del sistema.',
    textEn:
      'Juan Miguel Matheus: the electoral calendar will be set strictly under the Constitution and requires deep systemic reforms.',
    image: '/src/assets/mcvm/social/p4.webp',
    url: 'https://x.com/mcvm_oficial/status/2122342218728079837',
  },
  {
    id: 'mcvm-x-5',
    authorName: 'Movimiento Ciudadano Venezolanos en el Mundo',
    handle: '@mcvm_oficial',
    topic: 'Presos Políticos',
    topicEn: 'Political Prisoners',
    text: 'David Alandete y la liberación de presos políticos en Venezuela: seguimiento a las gestiones internacionales por derechos humanos y justicia.',
    textEn:
      'David Alandete on the release of political prisoners in Venezuela: tracking international advocacy for human rights and justice.',
    image: '/src/assets/mcvm/social/p5.webp',
    url: 'https://x.com/mcvm_oficial',
  },
];

