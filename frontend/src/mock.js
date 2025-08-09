// Mock data for Koletividade Business

export const mockTestimonials = [
  {
    id: 1,
    name: "Paulo Braga",
    company: "BY3 comunicação+design",
    role: "Empresário",
    content: "A plataforma, mudou a forma como a BY3 comunicação+design encontra novas parcerias. É incrível ter acesso a um mapeamento tão preciso de demandas. Conseguimos rapidamente identificar empresas que precisam dos nossos serviços de branding e design, gerando conexões de negócio que antes seriam muito mais difíceis de alcançar. Uma ferramenta essencial para expandir nossa atuação!"
  },
  {
    id: 2,
    name: "Carolina Christine", 
    company: "TrisFX",
    role: "Empresária Fundadora",
    content: "Como fundadora da TrisFX, a Koletividade Business se tornou nossa principal fonte de prospecção qualificada. A plataforma não só nos coloca no radar de empresas que buscam criação e edição de vídeos cinematográficos de alta qualidade, como também nos permite encontrar fornecedores e colaboradores para nossas demandas específicas. É um gerador de negócios orgânico e muito eficiente para o nosso setor criativo."
  },
  {
    id: 3,
    name: "Jean Manhães",
    company: "Prysma Solutions", 
    role: "Empresário",
    content: "A Prysma Solutions já colhe frutos desde que assinou a plataforma. A capacidade de mapear ofertas e demandas é um diferencial enorme. Conseguimos não apenas apresentar nossas soluções em gamificação e desenvolvimento de jogos para o público certo, mas também encontrar parceiros para projetos complexos. É uma ferramenta inteligente que simplifica a busca por oportunidades e nos mantém conectados ao mercado."
  }
];

export const mockFAQs = [
  {
    id: 1,
    question: "Qual é o custo do serviço?",
    answer: "Oferecemos o cadastro gratuito da sua empresa, ofertas e demandas. Assim levando visibilidade e possibilidades de negócios. Você também pode assinar nosso plano anual para ter acesso ao mapeamento e interface gerencial, assim como nosso algoritmo gerador de oportunidades e cruzamento de ofertas e demandas."
  },
  {
    id: 2,
    question: "Como faço para me cadastrar?",
    answer: "O cadastro é simples e rápido! Clique no botão 'Cadastro' no canto superior direito da página e siga as instruções."
  },
  {
    id: 3,
    question: "Vocês oferecem suporte ao cliente?",
    answer: "Com certeza! Temos uma equipe de suporte dedicada disponível via e-mail e telefone para ajudar com qualquer dúvida ou problema."
  }
];

export const mockBenefits = [
  {
    id: 1,
    title: "Eficiência Garantida",
    description: "Agilize seus processos e ganhe mais tempo para o que realmente importa, com ferramentas intuitivas."
  },
  {
    id: 2,
    title: "Resultados Comprovados", 
    description: "Milhares de usuários já transformaram seus negócios e vidas com nossa metodologia exclusiva."
  },
  {
    id: 3,
    title: "Suporte Dedicado",
    description: "Conte com uma equipe de especialistas pronta para ajudar em cada etapa da sua jornada."
  },
  {
    id: 4,
    title: "Inovação Constante",
    description: "Estamos sempre evoluindo, trazendo as últimas tendências e tecnologias para você."
  }
];

export const mockSteps = [
  {
    id: 1,
    number: "1",
    title: "Cadastre-se e Crie seu Perfil", 
    description: "É rápido e fácil! Seja para divulgar sua oferta ou registrar sua demanda."
  },
  {
    id: 2,
    number: "2",
    title: "Ganhe Visibilidade na Rede",
    description: "Seu perfil estará acessível para assinantes que buscam parcerias e soluções."
  },
  {
    id: 3,
    number: "3", 
    title: "Assine para Acesso Total (Opcional)",
    description: "Desbloqueie o acesso à plataforma, mapeamento e ferramentas de prospecção."
  },
  {
    id: 4,
    number: "4",
    title: "Gere Conexões e Cresça",
    description: "Use insights e filtros para encontrar e contatar as melhores oportunidades de negócio."
  }
];

export const mockFeatures = [
  "Mapeamento Inteligente de Empresas",
  "Cruzamento de Ofertas e Demandas", 
  "Download de Relatórios",
  "Gerador de oportunidades"
];

export const mockPricingFeatures = [
  "Cadastro da sua empresa no radar de negócios",
  "Gerenciamento completo do perfil da empresa",
  "Mapeamento inteligente de ofertas e demandas", 
  "Acesso total ao nosso gerador de negócios",
  "Download de relatórios detalhados de oportunidades",
  "Suporte prioritário via chat e e-mail"
];

// Mock functions for interactions
export const mockRegister = () => {
  console.log("Mock: Redirecting to registration...");
  alert("Redirecionando para o cadastro...");
};

export const mockLogin = () => {
  console.log("Mock: Redirecting to login...");
  alert("Redirecionando para o login...");
};

export const mockSubscribe = () => {
  console.log("Mock: Redirecting to subscription...");
  alert("Redirecionando para a assinatura...");
};