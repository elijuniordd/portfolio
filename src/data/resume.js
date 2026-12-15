// Conteúdo exclusivo do currículo. Experiências, projetos e certificações
// vêm dos outros arquivos de src/data, para não repetir informação.
const resume = {
  title: {
    pt: 'Desenvolvedor Salesforce · Apex, LWC, Flows, SOQL · Java e Spring Boot',
    en: 'Salesforce Developer · Apex, LWC, Flows, SOQL · Java and Spring Boot',
  },
  summary: {
    pt: 'Desenvolvedor Salesforce na Framework Digital, atuando com Apex, Flows, SOQL, LWC e Data Loader no catálogo de produtos de um grande cliente do varejo farmacêutico, em time ágil e com contato direto com o cliente. Estudante de Engenharia de Software na PUC Minas, com experiência anterior em C#, ASP.NET e OutSystems e projetos em Java, Spring Boot, MongoDB e React, como o Reban.io. Trailhead Ranger, me preparando para as certificações Platform Foundations e Platform Developer I.',
    en: 'Salesforce Developer at Framework Digital, working with Apex, Flows, SOQL, LWC and Data Loader on the product catalog of a large pharmacy retail client, on an agile team in direct contact with the client. Software Engineering student at PUC Minas, with previous experience in C#, ASP.NET and OutSystems and projects in Java, Spring Boot, MongoDB and React, such as Reban.io. Trailhead Ranger, preparing for the Platform Foundations and Platform Developer I certifications.',
  },
  education: [
    {
      school: 'PUC Minas',
      degree: { pt: 'Bacharelado em Engenharia de Software', en: "Bachelor's in Software Engineering" },
      period: '2025 – 2028',
    },
    {
      school: 'CEFET-MG',
      degree: { pt: 'Ensino Médio Técnico · Robótica e Modelagem 3D', en: 'Technical High School · Robotics and 3D Modeling' },
      period: '2021 – 2023',
    },
  ],
  skills: [
    { group: { pt: 'Salesforce', en: 'Salesforce' }, items: ['Apex', 'SOQL', 'Lightning Web Components', 'Flow', 'Data Loader', 'Change Sets', 'Salesforce CLI'] },
    { group: { pt: 'Linguagens', en: 'Languages' }, items: ['Java', 'C#', 'JavaScript', 'TypeScript', 'SQL'] },
    { group: { pt: 'Frameworks', en: 'Frameworks' }, items: ['Spring Boot (Web, Data JPA, Validation)', 'React', 'ASP.NET', 'Node.js', 'OutSystems'] },
    { group: { pt: 'Ferramentas', en: 'Tools' }, items: ['Git', 'Docker', 'MySQL', 'PostgreSQL', 'MongoDB', 'Vite', 'Scrum'] },
  ],
  languages: [
    { name: { pt: 'Português', en: 'Portuguese' }, level: { pt: 'Nativo', en: 'Native' } },
    { name: { pt: 'Inglês', en: 'English' }, level: { pt: 'Intermediário avançado (B2)', en: 'Upper intermediate (B2)' } },
  ],
  // Nomes dos projetos (de projects.js) que entram no currículo, nesta ordem
  projects: ['CoffeeTrack Minas', 'Reban.io', 'TP Hospedagem', 'ClimaAPI'],
}

export default resume
