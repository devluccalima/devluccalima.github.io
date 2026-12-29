// Edite livremente: textos, tecnologias, links e badges de cada projeto.
export const projects = [
  {
    id: 'system-ia',
    name: 'System IA',
    tag: 'Projeto Principal',
    description:
      'Assistente pessoal de IA que roda localmente, sem enviar dados para fora. Responde em tempo real e guarda o histórico das conversas.',
    tech: ['FastAPI', 'Angular', 'TypeScript', 'PostgreSQL', 'Ollama', 'Docker'],
    github: 'https://github.com/devluccalima/system-ai-web',
    demo: '',
    status: 'Concluído',
    featured: true,
  },
  {
    id: 'scc',
    name: 'SCC - Sistema Controle de Combustível',
    tag: 'Sistema Web Corporativo',
    description:
      'Sistema em produção que substituiu planilhas na gestão financeira e operacional de uma frota de 10 veículos, com aprovações, dashboards e relatórios fiscais automáticos.',
    tech: ['Python', 'Flask', 'PostgreSQL', 'React', 'Docker', 'Nginx', 'GitHub Actions'],
    github: null, // repositório privado
    demo: null,
    status: 'Privado',
  },
  {
    id: 'automacao-m365',
    name: 'Automação do Microsoft 365',
    tag: 'Automação Corporativa',
    description:
      'Identifica contas de e-mail inativas, bloqueia o acesso e libera as licenças, com travas para não afetar contas em uso. Já recuperou mais de 60 licenças.',
    tech: ['Python', 'PowerShell', 'Pandas', 'Microsoft Graph API', 'Exchange Online'],
    github: null, // repositório privado
    demo: null,
    status: 'Privado',
  },
  {
    id: 'bingo-loot',
    name: 'Bingo Loot',
    tag: 'Aplicação Java',
    description:
      'BingoLoot é uma aplicação Full Stack que gamifica a organização financeira, transformando depósitos diários em desafios inspirados em RPGs, com sistema de raridade, progressão de rank e dashboard interativo.',
    tech: ['Java', 'Spring Boot', 'Angular', 'SCSS', 'REST API', 'SQLite'],
    github: 'https://github.com/devluccalima/bingoloot-fullstack',
    demo: '',
    status: 'Concluído',
  },
  {
    id: 'vynce',
    name: 'Vynce Finance',
    tag: 'Aplicação',
    description:
      'Vynce Finance é uma plataforma SaaS de controle financeiro pessoal que permite gerenciar receitas, despesas, parcelamentos e metas financeiras por meio de dashboards e relatórios em tempo real.',
    tech: ['TypeScript', 'React Native', 'Expo', 'Python', 'Flask', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/devluccalima/controle-financeiro-saas',
    demo: '',
    status: 'Em desenvolvimento',
  },
  
]
