import type { Localized } from '@/src/lib/i18n'

export type CaseCategory = 'dados-ia' | 'full-stack' | 'automacao'

export interface BlueprintNode {
  id: string
  label: Localized
  sub?: Localized
  col: 0 | 1 | 2
  row: number
  accent?: boolean
}

export interface BlueprintEdge {
  from: string
  to: string
}

export interface Blueprint {
  nodes: BlueprintNode[]
  edges: BlueprintEdge[]
}

export type CoverMark = 'databricks' | 'linktree' | 'openai'
export type CoverGlyph = 'route' | 'book' | 'phone' | 'people'
/** Code-drawn editorial cover used when the case has no photograph. */
export type CoverPreview = 'sentinel'
export type CaseLinkKey = 'demo' | 'github'

export interface CaseCoverMeta {
  /** Production slot: replace `public/images/cases/<slug>.jpg` to swap the cover photo. */
  image?: string
  /** Code-drawn backdrop layered under the cover typography. */
  preview?: CoverPreview
  /** Recognisable technology mark rendered over the photo. */
  mark?: CoverMark
  /** Minimal glyph for editorial covers without a third-party mark. */
  glyph?: CoverGlyph
  /** Large identity word rendered on the cover. */
  wordmark: Localized
  /** Secondary one-line descriptor. */
  line: Localized
}

export interface PortfolioCase {
  slug: string
  title: Localized
  org: Localized
  period: Localized
  category: CaseCategory
  role: Localized
  context: Localized
  nda: boolean
  summary: Localized
  body: Localized[]
  deliverables: Localized[]
  stack: string[]
  blueprint: Blueprint
  /** Live demonstration, when the project is public. */
  demo?: string
  /** Public source repository, when available. */
  github?: string
  /** Public link slots kept visible in the dossier before URLs are supplied. */
  pendingLinks?: CaseLinkKey[]
  cover: CaseCoverMeta
}

export const PROFILE = {
  name: 'Caio Henrique da Silva Macedo',
  shortName: 'Caio Henrique',
  role: {
    pt: 'IA aplicada, automação de processos e inteligência preditiva para negócios',
    en: 'Applied AI, process automation and predictive intelligence for business',
  },
  location: 'Lins, São Paulo, Brazil',
  email: 'caiohenriquemacedo01@gmail.com',
  phone: '(14) 99863-7630',
  phoneHref: 'tel:+5514998637630',
  linkedin: 'https://www.linkedin.com/in/caio-henrique-0a91b0291?trk=contact-info',
  github: 'https://github.com/CaioHenriqueMacedo',
} as const

export const cases: PortfolioCase[] = [
  {
    slug: 'triunfo-transbrasiliana',
    title: { pt: 'Suíte operacional BR-153', en: 'BR-153 Operations Suite' },
    org: { pt: 'Triunfo Transbrasiliana', en: 'Triunfo Transbrasiliana' },
    period: { pt: '08/2026 – Atual', en: '08/2026 – Present' },
    category: 'automacao',
    role: {
      pt: 'Auxiliar Administrativo & Sistemas Operacionais',
      en: 'Administrative Assistant & Operations Systems',
    },
    context: {
      pt: 'Conservação viária · BR-153 · Lins, SP',
      en: 'Highway maintenance · BR-153 · Lins, SP',
    },
    nda: true,
    summary: {
      pt: 'Suíte Google AppSheet para conservação viária (Roçada e Apoio), diários de serviço, controle de produção, checklists de frota, relatórios PDF/Google Docs, auditoria de transações e imagens de pedágio, veículos isentos e gestão de OS e notas fiscais.',
      en: 'Google AppSheet suite for highway maintenance (Mowing and Support), service logs, production control, fleet checklists, PDF/Google Docs reporting, toll transaction and image audits, exempt vehicles, and work-order and invoice management.',
    },
    body: [
      {
        pt: 'Concebi e mantenho uma suíte de aplicativos em Google AppSheet que substituiu planilhas soltas e formulários em papel pela operação diária de conservação da BR-153. O conjunto cobre as frentes de Roçada e Apoio, com diários de serviço digitalizados, controle de produção por equipe e checklists de frota preenchidos em campo.',
        en: 'I designed and maintain a Google AppSheet suite that replaced scattered spreadsheets and paper forms across the daily maintenance of the BR-153 highway. It covers the Mowing and Support crews with digital service logs, per-team production tracking and fleet checklists completed in the field.',
      },
      {
        pt: 'A suíte também centraliza a auditoria de transações e imagens de pedágio, o controle de veículos isentos e a gestão de ordens de serviço e notas fiscais, gerando relatórios em PDF e Google Docs a partir de uma única base operacional.',
        en: 'The suite also centralises toll transaction and image audits, exempt-vehicle control, and work-order and invoice management, producing PDF and Google Docs reports from a single operational source of record.',
      },
    ],
    deliverables: [
      { pt: 'Diários de serviço — Roçada e Apoio', en: 'Service logs for Mowing and Support crews' },
      { pt: 'Controle de produção por equipe', en: 'Per-team production control' },
      { pt: 'Checklists de frota preenchidos em campo', en: 'Field fleet checklists' },
      { pt: 'Relatórios em PDF e Google Docs', en: 'PDF and Google Docs reporting' },
      { pt: 'Auditoria de transações e imagens de pedágio', en: 'Toll transaction and image audits' },
      { pt: 'Veículos isentos, ordens de serviço e notas fiscais', en: 'Exempt vehicles, work orders and invoices' },
    ],
    stack: ['Google AppSheet', 'Google Sheets', 'Google Docs', 'PDF'],
    cover: {
      image: '/images/cases/triunfo-transbrasiliana.jpg',
      glyph: 'route',
      wordmark: { pt: 'BR-153', en: 'BR-153' },
      line: { pt: 'Diários de serviço · AppSheet', en: 'Service logs · AppSheet' },
    },
    blueprint: {
      nodes: [
        { id: 'campo', col: 0, row: 0, label: { pt: 'Roçada & Apoio', en: 'Mowing & Support' }, sub: { pt: 'Registro em campo', en: 'Field capture' } },
        { id: 'diarios', col: 0, row: 1, label: { pt: 'Diários de serviço', en: 'Service logs' }, sub: { pt: 'AppSheet', en: 'AppSheet' } },
        { id: 'frota', col: 0, row: 2, label: { pt: 'Checklists de frota', en: 'Fleet checklists' }, sub: { pt: 'Inspeção', en: 'Inspection' } },
        { id: 'base', col: 1, row: 1, accent: true, label: { pt: 'Base operacional', en: 'Operations base' }, sub: { pt: 'Fonte única', en: 'Single source' } },
        { id: 'pedagio', col: 2, row: 0, label: { pt: 'Pedágio & isentos', en: 'Toll & exemptions' }, sub: { pt: 'Transações e imagens', en: 'Transactions & images' } },
        { id: 'relatorios', col: 2, row: 1, label: { pt: 'Relatórios PDF / Docs', en: 'PDF & Docs reports' }, sub: { pt: 'Gestão e fiscalização', en: 'Management & audit' } },
        { id: 'os', col: 2, row: 2, label: { pt: 'OS & notas fiscais', en: 'Work orders & invoices' }, sub: { pt: 'Controle documental', en: 'Document control' } },
      ],
      edges: [
        { from: 'campo', to: 'base' },
        { from: 'diarios', to: 'base' },
        { from: 'frota', to: 'base' },
        { from: 'base', to: 'pedagio' },
        { from: 'base', to: 'relatorios' },
        { from: 'base', to: 'os' },
      ],
    },
  },
  {
    slug: 'wstech-dashhcm',
    title: { pt: 'DashHCM', en: 'DashHCM' },
    org: { pt: 'WSTech', en: 'WSTech' },
    period: { pt: '03/2026 – 06/2026', en: '03/2026 – 06/2026' },
    category: 'dados-ia',
    role: {
      pt: 'Desenvolvedor de Software & Projetos de Dados — PJ',
      en: 'Software Developer & Data Projects — Contractor',
    },
    context: {
      pt: 'Dashboard corporativo de RH · Databricks',
      en: 'Corporate HR dashboard · Databricks',
    },
    nda: true,
    summary: {
      pt: 'DashHCM, dashboard corporativo de RH: autenticação, refatoração de aplicação e integração de pipelines de dados com Databricks.',
      en: 'DashHCM, a corporate HR dashboard: authentication, application refactoring and data pipeline integration with Databricks.',
    },
    body: [
      {
        pt: 'Atuação como pessoa jurídica no desenvolvimento do DashHCM, dashboard corporativo de Recursos Humanos que reúne indicadores de pessoas em uma única superfície de leitura. Fui responsável pela autenticação, pela refatoração de rotas e componentes e pela integração das telas aos pipelines de dados.',
        en: 'Worked as a contractor on DashHCM, a corporate Human Resources dashboard that brings people metrics onto a single reading surface. I was responsible for authentication, for refactoring routes and components, and for integrating the screens with the data pipelines.',
      },
      {
        pt: 'No lado de dados, refatorei pipelines e integrei fluxos no Databricks, organizando transformações, catálogo e consumo para que a entrega ao RH fosse previsível e governável.',
        en: 'On the data side, I refactored pipelines and integrated flows in Databricks, organising transformations, catalog and consumption so that delivery to HR was predictable and governed.',
      },
    ],
    deliverables: [
      { pt: 'Desenvolvimento do DashHCM', en: 'DashHCM development' },
      { pt: 'Autenticação e controle de sessão', en: 'Authentication and session control' },
      { pt: 'Refatoração de front-end e rotas', en: 'Front-end and routing refactor' },
      { pt: 'Integração de pipelines com Databricks', en: 'Databricks pipeline integration' },
      { pt: 'Modelagem e organização de dados de RH', en: 'HR data modelling and organisation' },
    ],
    stack: ['Databricks Lakehouse', 'Delta Lake', 'Unity Catalog', 'Lakebase Postgres', 'Databricks Apps', 'REST APIs'],
    cover: {
      image: '/images/cases/wstech-dashhcm.jpg',
      mark: 'databricks',
      wordmark: { pt: 'Databricks', en: 'Databricks' },
      line: { pt: 'Lakehouse · Unity Catalog', en: 'Lakehouse · Unity Catalog' },
    },
    blueprint: {
      nodes: [
        { id: 'fontes', col: 0, row: 0, label: { pt: 'Fontes de RH', en: 'HR sources' }, sub: { pt: 'Folha, ponto, cadastro', en: 'Payroll, time, records' } },
        { id: 'lakehouse', col: 0, row: 1, label: { pt: 'Databricks Lakehouse', en: 'Databricks Lakehouse' }, sub: { pt: 'Delta Lake', en: 'Delta Lake' } },
        { id: 'lakebase', col:0, row: 2, label: { pt: 'Lakebase Postgres', en: 'Lakebase Postgres' }, sub: { pt: 'Serviço de dados', en: 'Data service' } },
        { id: 'unity', col: 1, row: 0, label: { pt: 'Unity Catalog', en: 'Unity Catalog' }, sub: { pt: 'Governança', en: 'Governance' } },
        { id: 'pipelines', col: 1, row: 1, accent: true, label: { pt: 'Pipelines de dados', en: 'Data pipelines' }, sub: { pt: 'Refatoração e integração', en: 'Refactor & integration' } },
        { id: 'auth', col: 1, row: 2, label: { pt: 'Autenticação', en: 'Authentication' }, sub: { pt: 'Sessão e acesso', en: 'Session & access' } },
        { id: 'dashhcm', col: 2, row: 0, label: { pt: 'DashHCM', en: 'DashHCM' }, sub: { pt: 'Dashboard de RH', en: 'HR dashboard' } },
        { id: 'apps', col: 2, row: 2, label: { pt: 'Databricks Apps', en: 'Databricks Apps' }, sub: { pt: 'Publicação gerenciada', en: 'Managed delivery' } },
      ],
      edges: [
        { from: 'fontes', to: 'pipelines' },
        { from: 'lakehouse', to: 'pipelines' },
        { from: 'lakebase', to: 'pipelines' },
        { from: 'unity', to: 'pipelines' },
        { from: 'pipelines', to: 'dashhcm' },
        { from: 'auth', to: 'dashhcm' },
        { from: 'pipelines', to: 'apps' },
      ],
    },
  },
  {
    slug: 'fitmind',
    title: { pt: 'FitMind', en: 'FitMind' },
    org: { pt: 'Plataforma SaaS de fitness com IA', en: 'AI fitness SaaS platform' },
    period: { pt: '2026', en: '2026' },
    category: 'dados-ia',
    role: {
      pt: 'Desenvolvedor Full-Stack & Produto de IA',
      en: 'Full-Stack Developer & AI Product',
    },
    context: {
      pt: 'SaaS de fitness · Next.js + OpenAI',
      en: 'Fitness SaaS · Next.js + OpenAI',
    },
    nda: false,
    summary: {
      pt: 'Plataforma SaaS de fitness com IA: treinos personalizados, AI Coach, evolução física e nutrição.',
      en: 'AI-powered fitness SaaS: personalised workouts, an AI Coach, physical progress and nutrition.',
    },
    body: [
      {
        pt: 'FitMind gera treinos personalizados a partir do perfil e da evolução de cada pessoa. O AI Coach acompanha o histórico de treinos e responde em linguagem natural, enquanto o painel de evolução física e os planos de nutrição fecham o ciclo de acompanhamento.',
        en: 'FitMind generates personalised workouts from each person’s profile and progress. The AI Coach follows training history and answers in natural language, while the physical progress dashboard and nutrition plans close the coaching loop.',
      },
      {
        pt: 'Construído com Next.js App Router, o app chama a OpenAI API no servidor, isola os dados de cada usuário com Supabase Row Level Security, valida contratos com Zod e entrega continuamente na Vercel.',
        en: 'Built with the Next.js App Router, the app calls the OpenAI API on the server, isolates each user’s data with Supabase Row Level Security, validates contracts with Zod and ships continuously on Vercel.',
      },
    ],
    deliverables: [
      { pt: 'Treinos personalizados gerados por IA', en: 'AI-generated personalised workouts' },
      { pt: 'AI Coach com histórico de treinos', en: 'AI Coach with training history' },
      { pt: 'Acompanhamento de evolução física', en: 'Physical progress tracking' },
      { pt: 'Planos de nutrição', en: 'Nutrition plans' },
      { pt: 'Supabase com RLS para dados por usuário', en: 'Supabase RLS for per-user data' },
      { pt: 'OpenAI API com validação Zod', en: 'OpenAI API with Zod validation' },
    ],
    stack: ['Next.js App Router', 'OpenAI API', 'Supabase RLS', 'Zod', 'Vercel'],
    demo: 'https://v0-apple-style-scroll-animation-3-jet-three.vercel.app/',
    cover: {
      image: '/images/cases/fitmind.jpg',
      mark: 'openai',
      wordmark: { pt: 'OpenAI', en: 'OpenAI' },
      line: { pt: 'AI Coach · Next.js · Supabase', en: 'AI Coach · Next.js · Supabase' },
    },
    blueprint: {
      nodes: [
        { id: 'perfil', col: 0, row: 0, label: { pt: 'Perfil & objetivos', en: 'Profile & goals' }, sub: { pt: 'Anamnese', en: 'Assessment' } },
        { id: 'historico', col: 0, row: 1, label: { pt: 'Histórico de treinos', en: 'Training history' }, sub: { pt: 'Evolução física', en: 'Physical progress' } },
        { id: 'nutricao', col: 0, row: 2, label: { pt: 'Nutrição', en: 'Nutrition' }, sub: { pt: 'Planos alimentares', en: 'Meal plans' } },
        { id: 'zod', col: 1, row: 0, label: { pt: 'Zod', en: 'Zod' }, sub: { pt: 'Contratos validados', en: 'Validated contracts' } },
        { id: 'coach', col: 1, row: 1, accent: true, label: { pt: 'AI Coach & treinos', en: 'AI Coach & workouts' }, sub: { pt: 'OpenAI API', en: 'OpenAI API' } },
        { id: 'rls', col: 1, row: 2, label: { pt: 'Supabase RLS', en: 'Supabase RLS' }, sub: { pt: 'Dados por usuário', en: 'Per-user data' } },
        { id: 'app', col: 2, row: 0, label: { pt: 'App Next.js', en: 'Next.js app' }, sub: { pt: 'App Router', en: 'App Router' } },
        { id: 'vercel', col: 2, row: 2, label: { pt: 'Vercel', en: 'Vercel' }, sub: { pt: 'Deploy contínuo', en: 'Continuous deploy' } },
      ],
      edges: [
        { from: 'perfil', to: 'coach' },
        { from: 'historico', to: 'coach' },
        { from: 'nutricao', to: 'coach' },
        { from: 'zod', to: 'coach' },
        { from: 'coach', to: 'app' },
        { from: 'rls', to: 'app' },
        { from: 'app', to: 'vercel' },
      ],
    },
  },
  {
    slug: 'prefeitura-lins',
    title: { pt: 'Relatórios e processos administrativos', en: 'Administrative reporting & processes' },
    org: { pt: 'Prefeitura Municipal de Lins', en: 'Lins City Hall' },
    period: { pt: '01/2024 – 12/2025', en: '01/2024 – 12/2025' },
    category: 'automacao',
    role: {
      pt: 'Estagiário em Gestão de Documentos & Suporte Técnico',
      en: 'Document Management & Technical Support Intern',
    },
    context: {
      pt: 'Setor público · Gestão documental',
      en: 'Public sector · Document management',
    },
    nda: false,
    summary: {
      pt: 'Relatórios analíticos em Excel, notas de empenho, comunicações oficiais e suporte técnico de hardware e impressoras.',
      en: 'Analytical Excel reports, commitment notes, official communications and technical support for hardware and printers.',
    },
    body: [
      {
        pt: 'Organizei e acompanhei o fluxo de documentos administrativos, transformando controles dispersos em relatórios analíticos em Excel usados na leitura de demandas, prazos e movimentações financeiras.',
        en: 'I organised and tracked the flow of administrative documents, turning scattered controls into analytical Excel reports used to read demands, deadlines and financial movements.',
      },
      {
        pt: 'Emiti e conferi notas de empenho, redigi comunicações oficiais e prestei suporte técnico a servidores — manutenção de hardware, configuração de impressoras e resolução de incidentes no dia a dia dos setores.',
        en: 'I issued and verified commitment notes, drafted official communications and provided technical support to staff — hardware maintenance, printer setup and day-to-day incident resolution across departments.',
      },
    ],
    deliverables: [
      { pt: 'Relatórios analíticos em Excel', en: 'Analytical Excel reports' },
      { pt: 'Notas de empenho e conferência de dados', en: 'Commitment notes and data verification' },
      { pt: 'Comunicações e documentos oficiais', en: 'Official communications and documents' },
      { pt: 'Suporte técnico de hardware e impressoras', en: 'Hardware and printer technical support' },
    ],
    stack: ['Excel', 'Documents', 'Hardware support'],
    cover: {
      image: '/images/cases/prefeitura-lins.jpg',
      glyph: 'people',
      wordmark: { pt: 'Recursos Humanos', en: 'Human Resources' },
      line: { pt: 'Gestão documental · Excel', en: 'Document management · Excel' },
    },
    blueprint: {
      nodes: [
        { id: 'documentos', col: 0, row: 0, label: { pt: 'Documentos & processos', en: 'Documents & processes' }, sub: { pt: 'Entrada', en: 'Intake' } },
        { id: 'empenhos', col: 0, row: 1, label: { pt: 'Notas de empenho', en: 'Commitment notes' }, sub: { pt: 'Conferência', en: 'Verification' } },
        { id: 'ti', col: 0, row: 2, label: { pt: 'Demandas de TI', en: 'IT requests' }, sub: { pt: 'Hardware e impressoras', en: 'Hardware & printers' } },
        { id: 'rotina', col: 1, row: 1, accent: true, label: { pt: 'Rotina administrativa', en: 'Administrative routine' }, sub: { pt: 'Excel & documentos', en: 'Excel & documents' } },
        { id: 'relatorios', col: 2, row: 0, label: { pt: 'Relatórios analíticos', en: 'Analytical reports' }, sub: { pt: 'Leitura de dados', en: 'Data reading' } },
        { id: 'oficios', col: 2, row: 1, label: { pt: 'Comunicações oficiais', en: 'Official communications' }, sub: { pt: 'Documentos públicos', en: 'Public documents' } },
        { id: 'suporte', col: 2, row: 2, label: { pt: 'Suporte técnico', en: 'Technical support' }, sub: { pt: 'Atendimento', en: 'On-site support' } },
      ],
      edges: [
        { from: 'documentos', to: 'rotina' },
        { from: 'empenhos', to: 'rotina' },
        { from: 'rotina', to: 'relatorios' },
        { from: 'rotina', to: 'oficios' },
        { from: 'ti', to: 'suporte' },
      ],
    },
  },
  {
    slug: 'biblioteca-web',
    title: { pt: 'Biblioteca Web', en: 'Library Web System' },
    org: { pt: 'Fatec Lins — Prof. Antonio Seabra', en: 'Fatec Lins — Prof. Antonio Seabra' },
    period: { pt: '2025', en: '2025' },
    category: 'full-stack',
    role: {
      pt: 'Projeto acadêmico · Desenvolvimento full-stack',
      en: 'Academic project · Full-stack development',
    },
    context: {
      pt: 'Sistema web de empréstimos · Java EE',
      en: 'Web lending system · Java EE',
    },
    nda: false,
    summary: {
      pt: 'Sistema web de empréstimos em Java, JSP, Servlets e JPA.',
      en: 'Web lending system built with Java, JSP, Servlets and JPA.',
    },
    body: [
      {
        pt: 'Sistema web de gestão de empréstimos de acervo bibliográfico desenvolvido na Fatec Lins. A aplicação organiza livros, leitores e movimentações de empréstimo e devolução, com interface renderizada no servidor via JSP.',
        en: 'A web system for managing library loans developed at Fatec Lins. The application organises books, readers and loan and return movements, with a server-rendered interface built in JSP.',
      },
      {
        pt: 'No back-end, Servlets controlam o fluxo das requisições e a camada JPA encapsula o mapeamento e a persistência das entidades em banco relacional.',
        en: 'On the back end, Servlets control request flow while the JPA layer encapsulates entity mapping and persistence in a relational database.',
      },
    ],
    deliverables: [
      { pt: 'Modelagem do acervo e dos empréstimos', en: 'Collection and loan modelling' },
      { pt: 'Interface em JSP renderizada no servidor', en: 'Server-rendered JSP interface' },
      { pt: 'Controladores em Servlets', en: 'Servlet controllers' },
      { pt: 'Persistência com JPA', en: 'JPA persistence' },
    ],
    stack: ['Java', 'JSP', 'Servlets', 'JPA', 'SQL'],
    cover: {
      image: '/images/cases/biblioteca-web.jpg',
      glyph: 'book',
      wordmark: { pt: 'Acervo', en: 'Acervo' },
      line: { pt: 'Java EE · JSP · JPA', en: 'Java EE · JSP · JPA' },
    },
    blueprint: {
      nodes: [
        { id: 'jsp', col: 0, row: 0, label: { pt: 'JSP & formulários', en: 'JSP & forms' }, sub: { pt: 'Camada de visão', en: 'View layer' } },
        { id: 'servlets', col: 1, row: 0, accent: true, label: { pt: 'Servlets', en: 'Servlets' }, sub: { pt: 'Controladores', en: 'Controllers' } },
        { id: 'regras', col: 1, row: 1, label: { pt: 'Regras de empréstimo', en: 'Loan rules' }, sub: { pt: 'Acervo, prazos, devolução', en: 'Collection, terms, returns' } },
        { id: 'jpa', col: 2, row: 0, label: { pt: 'JPA', en: 'JPA' }, sub: { pt: 'Entidades e mapeamento', en: 'Entities & mapping' } },
        { id: 'banco', col: 2, row: 1, label: { pt: 'Banco de dados', en: 'Database' }, sub: { pt: 'Persistência', en: 'Persistence' } },
      ],
      edges: [
        { from: 'jsp', to: 'servlets' },
        { from: 'servlets', to: 'regras' },
        { from: 'regras', to: 'jpa' },
        { from: 'jpa', to: 'banco' },
      ],
    },
  },
  {
    slug: 'android-quiz-app',
    title: { pt: 'Quiz Android', en: 'Android Quiz App' },
    org: { pt: 'Fatec Lins — Prof. Antonio Seabra', en: 'Fatec Lins — Prof. Antonio Seabra' },
    period: { pt: '2025', en: '2025' },
    category: 'full-stack',
    role: {
      pt: 'Projeto acadêmico · Aplicativo nativo',
      en: 'Academic project · Native application',
    },
    context: {
      pt: 'Aplicativo mobile · Java & SQLite',
      en: 'Mobile application · Java & SQLite',
    },
    nda: false,
    summary: {
      pt: 'Aplicativo Android nativo em Java com SQLite.',
      en: 'Native Android application in Java with SQLite.',
    },
    body: [
      {
        pt: 'Aplicativo de perguntas e respostas nativo para Android, escrito em Java, com telas de quiz, apuração de respostas e histórico de resultados.',
        en: 'A native Android quiz application written in Java, with quiz screens, answer scoring and a results history.',
      },
      {
        pt: 'A persistência local usa SQLite, mantendo perguntas, pontuações e progresso disponíveis mesmo sem conexão.',
        en: 'Local persistence uses SQLite, keeping questions, scores and progress available even offline.',
      },
    ],
    deliverables: [
      { pt: 'Fluxo completo de quiz', en: 'End-to-end quiz flow' },
      { pt: 'Apuração e pontuação em Java', en: 'Scoring logic in Java' },
      { pt: 'Histórico de resultados offline', en: 'Offline results history' },
      { pt: 'Base local em SQLite', en: 'Local SQLite database' },
    ],
    stack: ['Java', 'Android', 'SQLite'],
    cover: {
      image: '/images/cases/android-quiz-app.jpg',
      glyph: 'phone',
      wordmark: { pt: 'Quiz', en: 'Quiz' },
      line: { pt: 'Android nativo · SQLite', en: 'Native Android · SQLite' },
    },
    blueprint: {
      nodes: [
        { id: 'telas', col: 0, row: 0, label: { pt: 'Telas de quiz', en: 'Quiz screens' }, sub: { pt: 'Android Views', en: 'Android Views' } },
        { id: 'entrada', col: 0, row: 1, label: { pt: 'Entrada do usuário', en: 'User input' }, sub: { pt: 'Toque e seleção', en: 'Tap & selection' } },
        { id: 'logica', col: 1, row: 0, accent: true, label: { pt: 'Lógica do quiz', en: 'Quiz logic' }, sub: { pt: 'Java', en: 'Java' } },
        { id: 'sqlite', col: 2, row: 0, label: { pt: 'SQLite', en: 'SQLite' }, sub: { pt: 'Perguntas e resultados', en: 'Questions & results' } },
        { id: 'historico', col: 2, row: 1, label: { pt: 'Histórico de resultados', en: 'Results history' }, sub: { pt: 'Offline', en: 'Offline' } },
      ],
      edges: [
        { from: 'telas', to: 'logica' },
        { from: 'entrada', to: 'logica' },
        { from: 'logica', to: 'sqlite' },
        { from: 'logica', to: 'historico' },
        { from: 'sqlite', to: 'historico' },
      ],
    },
  },
  {
    slug: 'linktree',
    title: { pt: 'Linktree', en: 'Linktree' },
    org: { pt: 'Projeto de produto · Hub de links & branding', en: 'Product project · Link hub & branding' },
    period: { pt: '2025 – 2026', en: '2025 – 2026' },
    category: 'full-stack',
    role: {
      pt: 'Front-end, UI & Branding de Produto',
      en: 'Front-end, UI & Product Branding',
    },
    context: {
      pt: 'Hub de links responsivo · Produto físico e digital',
      en: 'Responsive link hub · Physical and digital product',
    },
    nda: false,
    summary: {
      pt: 'Hub de links responsivo com módulo de avaliação de clientes e identidade visual aplicada ao rótulo do Tônico Capilar.',
      en: 'Responsive link hub with a customer review module and a visual identity carried through to the Tônico Capilar label.',
    },
    body: [
      {
        pt: 'Hub de links responsivo construído para concentrar canais, serviços e produtos em uma única página com leitura rápida no celular.',
        en: 'A responsive link hub built to gather channels, services and products onto a single page that reads quickly on mobile.',
      },
      {
        pt: 'Além do hub, desenvolvi o módulo de avaliação de clientes e o sistema de identidade visual e rótulo do Tônico Capilar, levando a marca consistente até o produto físico.',
        en: 'Beyond the hub, I built the customer review module and the visual identity and label system for Tônico Capilar, carrying a consistent brand through to the physical product.',
      },
    ],
    deliverables: [
      { pt: 'Hub de links responsivo', en: 'Responsive link hub' },
      { pt: 'Front-end responsivo', en: 'Responsive front end' },
      { pt: 'Módulo de avaliação de clientes', en: 'Customer review module' },
      { pt: 'Identidade visual e rótulo do Tônico Capilar', en: 'Tônico Capilar visual identity and label' },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Figma', 'Branding'],
    cover: {
      image: '/images/cases/linktree.jpg',
      mark: 'linktree',
      wordmark: { pt: 'Linktree', en: 'Linktree' },
      line: { pt: 'Hub de links · Branding', en: 'Link hub · Branding' },
    },
    blueprint: {
      nodes: [
        { id: 'marca', col: 0, row: 0, label: { pt: 'Identidade visual', en: 'Visual identity' }, sub: { pt: 'Direção de marca', en: 'Brand direction' } },
        { id: 'ui', col: 0, row: 1, label: { pt: 'Interface responsiva', en: 'Responsive interface' }, sub: { pt: 'Front-end', en: 'Front end' } },
        { id: 'site', col: 1, row: 0, accent: true, label: { pt: 'Hub de links', en: 'Link hub' }, sub: { pt: 'HTML · CSS · JavaScript', en: 'HTML · CSS · JavaScript' } },
        { id: 'avaliacoes', col: 1, row: 1, label: { pt: 'Módulo de avaliações', en: 'Review module' }, sub: { pt: 'Clientes', en: 'Customers' } },
        { id: 'rotulos', col: 2, row: 1, label: { pt: 'Rótulo do Tônico Capilar', en: 'Tônico Capilar label' }, sub: { pt: 'Identidade visual', en: 'Visual identity' } },
      ],
      edges: [
        { from: 'marca', to: 'site' },
        { from: 'ui', to: 'avaliacoes' },
        { from: 'site', to: 'avaliacoes' },
        { from: 'avaliacoes', to: 'rotulos' },
      ],
    },
  },
  {
    slug: 'sentinelai',
    title: { pt: 'SentinelAI', en: 'SentinelAI' },
    org: { pt: 'Console de referência client-side', en: 'Client-side reference console' },
    period: { pt: '2026', en: '2026' },
    category: 'dados-ia',
    role: {
      pt: 'Concepção, arquitetura e desenvolvimento',
      en: 'Concept, architecture and development',
    },
    context: {
      pt: 'IA Aplicada · AI Firewall & Governança LLM',
      en: 'Applied AI · LLM Firewall & Governance',
    },
    nda: false,
    summary: {
      pt: 'Console de referência client-side para inspeção pré e pós-LLM, combinando detecção de prompt injection, redação de PII e segredos, verificação de grounding (RAG), Red Team automatizado e trilha forense encadeada por SHA-256.',
      en: 'Browser-only reference console for pre- and post-LLM inspection, combining prompt-injection detection, PII and secret redaction, RAG grounding verification, automated red teaming, and a SHA-256 hash-chained audit log.',
    },
    body: [
      {
        pt: 'SentinelAI é um console de referência que roda inteiramente no navegador e inspeciona o tráfego de uma aplicação LLM antes e depois do modelo. O Pre-LLM Guardrail Engine atua em três camadas: detecção de prompt injection e jailbreak; redação de PII e segredos (CPF validado, e-mail, telefone, cartão, JWT, sk-…, AIza… e ghp_…); e política com FinOps (Strict, Balanced e Audit-Only), com decisões explícitas ALLOWED, REDACTED e BLOCKED e cálculo de economia em tokens e dólares a US$ 5 por 1M de tokens.',
        en: 'SentinelAI is a reference console that runs entirely in the browser and inspects an LLM application’s traffic before and after the model. The Pre-LLM Guardrail Engine works in three layers: prompt-injection and jailbreak detection; PII and secret redaction (validated CPF, email, phone, card, JWT, sk-…, AIza… and ghp_…); and policy with FinOps (Strict, Balanced and Audit-Only), with explicit ALLOWED, REDACTED and BLOCKED decisions and token and dollar savings calculated at US$ 5 per 1M tokens.',
      },
      {
        pt: 'O LLM Gateway oferece modo Sandbox sem configuração e modo Live API opcional, com endpoint compatível com OpenAI e chave de API de sessão protegida via Web Crypto AES-GCM. Depois do modelo, o Post-LLM Grounding Check cruza números, datas e termos com o contexto RAG autorizado para sinalizar desvios de preço e SLA. O controle fica por conta do Red Team Autopilot (cinco ataques automatizados e nota de resiliência de A+ a F), do Kill-Switch por cabeçalho e de um ledger SHA-256 encadeado (prevHash → blockHash) com Tamper Test e Restore. A interface tem PT-BR e EN, suporte a teclado e ARIA e respeita preferência por movimento reduzido.',
        en: 'The LLM Gateway offers a zero-config Sandbox mode and an optional Live API mode, with an OpenAI-compatible endpoint and a session-scoped API key protected through Web Crypto AES-GCM. After the model, the Post-LLM Grounding Check cross-checks numbers, dates and terms against the authorised RAG context to flag price and SLA drift. Controls are handled by Red Team Autopilot (five automated attacks and a resilience grade from A+ to F), a header Kill-Switch circuit breaker, and a SHA-256 hash-chained ledger (prevHash → blockHash) with Tamper Test and Restore. The interface ships in PT-BR and EN, with keyboard and ARIA support and reduced-motion respect.',
      },
      {
        pt: 'Escopo: as heurísticas client-side existem para demonstração e referência. Em produção, o mesmo desenho exige guardrails no servidor, gestão de segredos em Vault ou KMS e ancoragem externa dos hashes.',
        en: 'Scope: the client-side heuristics are for demonstration and reference only. In production, the same design requires server-side guardrails, secret management in Vault or KMS, and external anchoring of the hashes.',
      },
    ],
    deliverables: [
      {
        pt: 'Pre-LLM Guardrail Engine em três camadas: injection, redação e política',
        en: 'Three-layer Pre-LLM Guardrail Engine: injection, redaction and policy',
      },
      {
        pt: 'Detecção de prompt injection e jailbreak',
        en: 'Prompt-injection and jailbreak detection',
      },
      {
        pt: 'Redação de PII e segredos — CPF validado, e-mail, telefone, cartão, JWT, sk-…, AIza…, ghp_…',
        en: 'PII and secret redaction — validated CPF, email, phone, card, JWT, sk-…, AIza…, ghp_…',
      },
      {
        pt: 'Política & FinOps — Strict, Balanced, Audit-Only · ALLOWED / REDACTED / BLOCKED · economia em tokens e USD a US$ 5 / 1M',
        en: 'Policy & FinOps — Strict, Balanced, Audit-Only · ALLOWED / REDACTED / BLOCKED · token and USD savings at US$ 5 / 1M',
      },
      {
        pt: 'LLM Gateway — Sandbox sem configuração e Live API OpenAI-compatível com chave de sessão via Web Crypto AES-GCM',
        en: 'LLM Gateway — zero-config Sandbox and OpenAI-compatible Live API with a session key via Web Crypto AES-GCM',
      },
      {
        pt: 'Grounding pós-LLM — números, datas e termos contra o contexto RAG autorizado, sinalizando desvios de preço e SLA',
        en: 'Post-LLM grounding — numbers, dates and terms against authorised RAG context, flagging price and SLA drift',
      },
      {
        pt: 'Red Team Autopilot — 5 ataques automatizados e nota de resiliência de A+ a F',
        en: 'Red Team Autopilot — 5 automated attacks and a resilience grade from A+ to F',
      },
      {
        pt: 'Kill-Switch por cabeçalho e ledger SHA-256 (prevHash → blockHash) com Tamper Test / Restore',
        en: 'Header Kill-Switch and SHA-256 ledger (prevHash → blockHash) with Tamper Test / Restore',
      },
      {
        pt: 'Acessibilidade e escopo — PT-BR / EN, teclado e ARIA, movimento reduzido; heurísticas client-side para demonstração',
        en: 'Accessibility and scope — PT-BR / EN, keyboard and ARIA, reduced motion; client-side heuristics for demonstration',
      },
    ],
    stack: [
      'Single-File HTML/JS',
      'Web Crypto API (SHA-256 & AES-GCM)',
      'RAG Grounding',
      'Red Team',
      'PT-BR / EN',
      'MIT',
    ],
    pendingLinks: ['demo', 'github'],
    cover: {
      preview: 'sentinel',
      wordmark: { pt: 'Sentinel', en: 'Sentinel' },
      line: { pt: 'AI Firewall · Governança LLM', en: 'LLM Firewall & Governance' },
    },
    blueprint: {
      nodes: [
        { id: 'entrada', col: 0, row: 0, label: { pt: 'Entrada do prompt', en: 'Prompt input' }, sub: { pt: 'Requisição do app', en: 'App request' } },
        { id: 'injection', col: 0, row: 1, label: { pt: 'Injection & jailbreak', en: 'Injection & jailbreak' }, sub: { pt: 'Detecção', en: 'Detection' } },
        { id: 'redacao', col: 0, row: 2, label: { pt: 'PII & segredos', en: 'PII & secrets' }, sub: { pt: 'CPF · JWT · chaves', en: 'CPF · JWT · keys' } },
        { id: 'politica', col: 1, row: 0, label: { pt: 'Política & FinOps', en: 'Policy & FinOps' }, sub: { pt: 'Strict · Balanced · Audit-Only', en: 'Strict · Balanced · Audit-Only' } },
        { id: 'gateway', col: 1, row: 1, accent: true, label: { pt: 'LLM Gateway', en: 'LLM Gateway' }, sub: { pt: 'Sandbox · Live API', en: 'Sandbox · Live API' } },
        { id: 'ledger', col: 1, row: 2, label: { pt: 'Ledger SHA-256', en: 'SHA-256 ledger' }, sub: { pt: 'prevHash → blockHash', en: 'prevHash → blockHash' } },
        { id: 'redteam', col: 2, row: 0, label: { pt: 'Red Team Autopilot', en: 'Red Team Autopilot' }, sub: { pt: 'Ataques automatizados', en: 'Automated attacks' } },
        { id: 'grounding', col: 2, row: 1, label: { pt: 'Grounding (RAG)', en: 'Grounding (RAG)' }, sub: { pt: 'Números, datas, termos', en: 'Numbers, dates, terms' } },
        { id: 'saida', col: 2, row: 2, label: { pt: 'Saída inspecionada', en: 'Inspected output' }, sub: { pt: 'ALLOWED · REDACTED · BLOCKED', en: 'ALLOWED · REDACTED · BLOCKED' } },
      ],
      edges: [
        { from: 'entrada', to: 'injection' },
        { from: 'injection', to: 'politica' },
        { from: 'redacao', to: 'politica' },
        { from: 'politica', to: 'gateway' },
        { from: 'gateway', to: 'grounding' },
        { from: 'grounding', to: 'saida' },
        { from: 'gateway', to: 'ledger' },
        { from: 'redteam', to: 'gateway' },
      ],
    },
  },
]

export const categoryLabels: Record<CaseCategory, Localized> = {
  'dados-ia': { pt: 'Dados & IA', en: 'Data & AI' },
  'full-stack': { pt: 'Full-Stack', en: 'Full-Stack' },
  automacao: { pt: 'Automação', en: 'Automation' },
}

export interface StackGroup {
  title: Localized
  desc: Localized
  items: string[]
}

export const stackGroups: StackGroup[] = [
  {
    title: { pt: 'Linguagens & Web', en: 'Programming & Web' },
    desc: { pt: 'Interfaces, serviços e integrações.', en: 'Interfaces, services and integrations.' },
    items: ['HTML', 'CSS', 'JavaScript', 'Next.js', 'PHP', 'Java', 'Python', 'SQL', 'REST / SOAP APIs', 'Zod'],
  },
  {
    title: { pt: 'Dados & IA', en: 'Data & AI' },
    desc: { pt: 'Armazenamento, transformação e leitura analítica.', en: 'Storage, transformation and analytics.' },
    items: [
      'Databricks',
      'Lakehouse',
      'Delta Lake',
      'Lakebase Postgres',
      'Unity Catalog',
      'Databricks Apps',
      'OpenAI API',
      'MySQL',
      'PostgreSQL',
      'Power BI',
      'Streamlit',
    ],
  },
  {
    title: { pt: 'Automação & Plataformas', en: 'Automation & Platforms' },
    desc: { pt: 'Processos operacionais digitalizados de ponta a ponta.', en: 'End-to-end digital operations.' },
    items: ['Google AppSheet', 'Vercel', 'Supabase'],
  },
  {
    title: { pt: 'Ferramentas & Copilotos', en: 'Tools & Copilots' },
    desc: { pt: 'Versionamento, edição, design e desenvolvimento assistido por IA.', en: 'Version control, editing, design and AI-assisted development.' },
    items: ['Git', 'GitHub', 'VS Code', 'Cursor', 'Claude Code', 'Gemini CLI (Antigravity)', 'Codex', 'v0.dev', 'Figma', 'Canva'],
  },
]

export interface Education {
  kind: Localized
  title: Localized
  org: Localized
  status: Localized
}

export const education: Education[] = [
  {
    kind: { pt: 'Pós-graduação', en: 'Postgraduate' },
    title: {
      pt: 'Inteligência Artificial para a Gestão Estratégica de Negócios',
      en: 'Artificial Intelligence for Strategic Business Management',
    },
    org: { pt: 'UNINTER', en: 'UNINTER' },
    status: { pt: 'Em andamento · Prev. 2027', en: 'In progress · Expected 2027' },
  },
  {
    kind: { pt: 'Tecnólogo', en: 'Associate degree' },
    title: {
      pt: 'Tecnologia em Sistemas para a Internet',
      en: 'Technology in Internet Systems',
    },
    org: { pt: 'Fatec Lins — Prof. Antonio Seabra', en: 'Fatec Lins — Prof. Antonio Seabra' },
    status: {
      pt: 'Concluído · Colação 02/2026 · Diploma 05/2026',
      en: 'Completed · Graduation 02/2026 · Diploma 05/2026',
    },
  },
  {
    kind: { pt: 'Educação básica', en: 'Basic education' },
    title: { pt: 'Ensino Médio', en: 'High School' },
    org: { pt: 'ETL de Lins', en: 'ETL de Lins' },
    status: { pt: 'Concluído', en: 'Completed' },
  },
]

export interface Certificate {
  title: Localized
  org: Localized
  workload: string
  completed: Localized
  codeLabel: Localized
  code: string
}

export const certificates: Certificate[] = [
  {
    title: {
      pt: 'Inteligência Artificial para Pequenas e Médias Empresas',
      en: 'Artificial Intelligence for Small and Medium Enterprises',
    },
    org: {
      pt: 'Fundação Bradesco / Escola Virtual — Microsoft',
      en: 'Fundação Bradesco / Escola Virtual — Microsoft',
    },
    workload: '4h',
    completed: { pt: '03/03/2026', en: '03/03/2026' },
    codeLabel: { pt: 'cód.', en: 'code' },
    code: '5A6EF576-4EFC-475C-B1FB-FD9290D2EA1B',
  },
  {
    title: { pt: 'Python', en: 'Python' },
    org: { pt: 'Santander Open Academy', en: 'Santander Open Academy' },
    workload: '8h',
    completed: { pt: '01/04/2025', en: '01/04/2025' },
    codeLabel: { pt: 'série', en: 'series' },
    code: 'OA-2025-0401000963274',
  },
  {
    title: { pt: 'Inglês Intermediário', en: 'Intermediate English' },
    org: { pt: 'Prime Cursos do Brasil / ABED', en: 'Prime Cursos do Brasil / ABED' },
    workload: '50h',
    completed: { pt: '05/2025', en: '05/2025' },
    codeLabel: { pt: 'cód.', en: 'code' },
    code: '10091-16469415',
  },
]
