// Ordem: mais recente primeiro
const experiences = [
  {
    company: 'Framework Digital',
    role: { pt: 'Salesforce Developer (Estágio)', en: 'Salesforce Developer (Intern)' },
    period: { pt: 'mar. 2026 — atual · Híbrido, BH', en: 'Mar 2026 — present · Hybrid, BH' },
    description: {
      pt: 'Salesforce Core no time de Catálogo/PIM de um cliente do varejo farmacêutico (Drogaria Araujo).',
      en: 'Salesforce Core on the Catalog/PIM team of a pharmacy retail client (Drogaria Araujo).',
    },
    skills: ['Apex', 'SOQL', 'LWC', 'Flow', 'Data Loader'],
    highlights: {
      pt: [
        'Triggers e classes Apex, consultas SOQL, Flows e Lightning Web Components.',
        'Correção de bugs e evolução das regras de cadastro de produtos (PIM).',
        'Cargas e atualizações de dados em massa com Data Loader.',
        'Deploys entre desenvolvimento, homologação e produção com Change Sets.',
        'Cerimônias ágeis e contato direto com o time do cliente.',
      ],
      en: [
        'Apex triggers and classes, SOQL queries, Flows and Lightning Web Components.',
        'Bug fixes and new product registration rules in the PIM.',
        'Bulk data loads and updates with Data Loader.',
        'Deployments across development, QA and production with Change Sets.',
        'Agile ceremonies and direct work with the client team.',
      ],
    },
  },
  {
    company: 'Framework Digital',
    role: { pt: 'Software Developer', en: 'Software Developer' },
    period: { pt: 'nov. 2025 — mar. 2026', en: 'Nov 2025 — Mar 2026' },
    description: {
      // TODO: descrever o que você fez nesse período
      pt: 'Desenvolvimento de aplicações com C#, ASP.NET e OutSystems.',
      en: 'Application development with C#, ASP.NET and OutSystems.',
    },
    skills: ['C#', 'ASP.NET', 'OutSystems'],
    highlights: {
      pt: ['Desenvolvimento de aplicações com C#, ASP.NET e OutSystems.'],
      en: ['Developed applications with C#, ASP.NET and OutSystems.'],
    },
  },
  {
    company: 'Grupo da Solidariedade',
    role: { pt: 'Professor de Programação (Estágio)', en: 'Programming Teacher (Intern)' },
    period: { pt: 'mai. 2023 — nov. 2023', en: 'May 2023 — Nov 2023' },
    description: {
      pt: 'Projeto social de ensino de programação para jovens.',
      en: 'Social project teaching programming to young people.',
    },
    skills: ['Lógica de programação', 'Didática'],
    highlights: {
      pt: [
        'Ensino de lógica de programação e fundamentos de desenvolvimento para jovens em projeto social.',
        'Planejamento de aulas e acompanhamento individual dos alunos.',
      ],
      en: [
        'Taught programming logic and development fundamentals to young people in a social project.',
        'Planned lessons and mentored students one-on-one.',
      ],
    },
  },
]

export default experiences
