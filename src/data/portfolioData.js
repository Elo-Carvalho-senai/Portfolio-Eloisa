import iotWorkbench from '../assets/projects/iot-workbench.jpg'
import festivalGastronomy from '../assets/projects/festival-gastronomy.jpg'
import sistemaNotificacoes from '../assets/projects/sistema-notificacoes.jpg'
import apiEtching from '../assets/projects/api-etching.jpg'

export const HERO_DATA = {
  name: 'Eloisa Carvalho',
  tagline:
    'Tecnologia, engenharia e inovação — da robótica educacional ao desenvolvimento de software e Internet das Coisas.',
}

export const NAV_ITEMS = [
  { id: 'inicio', label: 'Início' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'conhecimentos', label: 'Conhecimentos' },
  { id: 'sobre', label: 'Sobre mim' },
  { id: 'contato', label: 'Contato' },
]

export const PROJECTS_DATA = [
  {
    id: 'projetos-iot',
    number: '01',
    category: 'IoT & Arduino',
    filterGroup: 'iot',
    title: '1. Projetos de Internet das Coisas (IoT)',
    image: iotWorkbench,
    imageAlt:
      'Fotografia em preto e branco de um microcontrolador Arduino conectado a uma protoboard com cabos, potenciômetro, LEDs e sensores sobre bancada de engenharia.',
    summary:
      'Conjunto de atividades práticas desenvolvidas durante meus estudos, utilizando programação em C++ e componentes eletrônicos com Arduino. Os experimentos envolvem a interação entre código, sensores e componentes físicos.',
    contributionSummary:
      'Projeto final: sistema de estacionamento, explorando a aplicação de componentes eletrônicos e programação para uma solução automatizada.',
    highlights: ['C++', 'Arduino', 'Sensor DHT11', 'Potenciômetro'],
    sections: [
      {
        heading: 'O que são:',
        paragraphs: [
          'Conjunto de atividades práticas desenvolvidas durante meus estudos, utilizando programação em C++ e componentes eletrônicos com Arduino. Os experimentos envolvem a interação entre código, sensores e componentes físicos.',
        ],
      },
      {
        heading: 'O que desenvolvi:',
        items: [
          'Controle de LED utilizando botão.',
          'Monitoramento de temperatura e umidade com sensor DHT11.',
          'Controle da frequência de piscagem de LED utilizando potenciômetro.',
          'Projeto final: sistema de estacionamento, explorando a aplicação de componentes eletrônicos e programação para uma solução automatizada.',
        ],
      },
      {
        heading: 'Tecnologias e componentes:',
        items: ['C++', 'Arduino', 'Sensor DHT11', 'LEDs, botões e potenciômetro'],
        inlineList: true,
      },
      {
        heading: 'O que aprendi:',
        paragraphs: [
          'Essas atividades me permitiram explorar entradas e saídas digitais, leitura de sensores, sinais analógicos e controle de componentes por meio da programação. É uma das áreas que mais despertam meu interesse, principalmente pela integração entre software e hardware.',
        ],
      },
    ],
    links: [
      {
        label: 'Código',
        url: 'https://github.com/Elo-Carvalho-senai/IoT',
      },
    ],
  },
  {
    id: 'festival-sabores',
    number: '02',
    category: 'Front-End',
    filterGroup: 'web',
    title: '2. Festival Sabores da Alta Paulista — Landing Page',
    image: festivalGastronomy,
    imageAlt:
      'Fotografia em preto e branco em filme 35mm de uma mesa coletiva de festival gastronômico artesanal ao ar livre, com pratos de cerâmica, pães e ervas frescas.',
    summary:
      'Landing page desenvolvida para apresentar um festival gastronômico fictício, reunindo informações sobre o evento, programação, atrações e inscrições.',
    contributionSummary:
      '96/100 no Lighthouse. Nenhuma violação identificada na análise automatizada do axe DevTools.',
    highlights: ['React', 'JavaScript', 'Vite', 'Tailwind CSS'],
    sections: [
      {
        heading: 'O que é:',
        paragraphs: [
          'Landing page desenvolvida para apresentar um festival gastronômico fictício, reunindo informações sobre o evento, programação, atrações e inscrições.',
        ],
      },
      {
        heading: 'Minha contribuição:',
        paragraphs: [
          'Desenvolvi a interface da aplicação, organizei o conteúdo em componentes e trabalhei na identidade visual. Também implementei melhorias de acessibilidade, incluindo navegação por teclado, indicadores de foco, link para acessar diretamente o conteúdo principal e perguntas frequentes interativas.',
        ],
      },
      {
        heading: 'Tecnologias:',
        items: ['React', 'JavaScript', 'Vite', 'Tailwind CSS'],
        inlineList: true,
      },
      {
        heading: 'Resultados da avaliação de acessibilidade:',
        items: [
          '96/100 no Lighthouse.',
          'Nenhuma violação identificada na análise automatizada do axe DevTools.',
        ],
      },
    ],
    links: [
      {
        label: 'Código',
        url: 'https://github.com/Elo-Carvalho-senai/lp-evento-eloisa',
      },
    ],
  },
  {
    id: 'sistema-notificacoes',
    number: '03',
    category: 'Full Stack',
    filterGroup: 'web',
    title: '3. Sistema de Notificações — Projeto em grupo',
    image: sistemaNotificacoes,
    imageAlt:
      'Fotografia em preto e branco de mãos trabalhando em notebook com código e caderno quadriculado com diagramas de arquitetura de sistemas sob luz natural.',
    summary:
      'Aplicação desenvolvida em equipe durante o curso Técnico em Desenvolvimento de Sistemas do SENAI. O projeto consiste em uma plataforma de gerenciamento de eventos, com cadastro de participantes, controle de inscrições e envio de notificações automáticas por e-mail.',
    contributionSummary:
      'No desenvolvimento Front-End, trabalhei na integração com a API, conectando a interface às funcionalidades do sistema e realizando o consumo de dados.',
    highlights: ['React', 'Node.js', 'MySQL', 'Sequelize'],
    sections: [
      {
        heading: 'O que é:',
        paragraphs: [
          'Aplicação desenvolvida em equipe durante o curso Técnico em Desenvolvimento de Sistemas do SENAI. O projeto consiste em uma plataforma de gerenciamento de eventos, com cadastro de participantes, controle de inscrições e envio de notificações automáticas por e-mail.',
          'A aplicação possui uma interface Front-End integrada a uma API Back-End, responsável pelo processamento das informações e comunicação com o banco de dados.',
        ],
      },
      {
        heading: 'Minha contribuição:',
        paragraphs: [
          'No desenvolvimento Front-End, trabalhei na integração com a API, conectando a interface às funcionalidades do sistema e realizando o consumo de dados.',
          'No Back-End, minha contribuição foi voltada ao banco de dados, trabalhando na estrutura e organização das informações utilizadas pela aplicação.',
        ],
      },
      {
        heading: 'Tecnologias:',
        groups: [
          {
            label: 'Front-End:',
            items: ['React', 'JavaScript', 'Vite'],
          },
          {
            label: 'Back-End:',
            items: ['Node.js', 'Express', 'MySQL', 'Sequelize', 'Nodemailer', 'Swagger'],
          },
        ],
      },
    ],
    links: [
      {
        label: 'Front-End',
        url: 'https://github.com/Elo-Carvalho-senai/notificacoes-frontend-grupo3',
      },
      {
        label: 'Back-End',
        url: 'https://github.com/Elo-Carvalho-senai/notificacoes-api-grupo3',
      },
    ],
  },
  {
    id: 'api-notificacoes',
    number: '04',
    category: 'API & Testes',
    filterGroup: 'web',
    title: '4. Atividade de desenvolvimento de API — Notificações',
    image: apiEtching,
    imageAlt:
      'Ilustração monocromática em pontilhismo e gravura científica sobre papel claro representando nós de sinal, ondas de eventos e roteamento do padrão Observer.',
    summary:
      'Atividade de estudo voltada ao desenvolvimento de uma API REST para o envio de notificações por e-mail em uma plataforma de gerenciamento de eventos.',
    contributionSummary:
      'Eventos e processamento utilizando EventEmitter. Envio de e-mails com Nodemailer. Organização de testes automatizados com Jest. Padrão Observer.',
    highlights: ['Node.js', 'EventEmitter', 'Nodemailer', 'Jest'],
    sections: [
      {
        heading: 'O que é:',
        paragraphs: [
          'Atividade de estudo voltada ao desenvolvimento de uma API REST para o envio de notificações por e-mail em uma plataforma de gerenciamento de eventos.',
        ],
      },
      {
        heading: 'Conceitos trabalhados:',
        items: [
          'Programação com Node.js.',
          'Eventos e processamento utilizando EventEmitter.',
          'Envio de e-mails com Nodemailer.',
          'Organização de testes automatizados com Jest.',
          'Padrão Observer.',
        ],
      },
    ],
    links: [
      {
        label: 'Código',
        url: 'https://github.com/Elo-Carvalho-senai/notificacoes-api',
      },
    ],
  },
]

export const SKILLS_DATA = [
  {
    category: 'Linguagens de programação',
    items: ['Python', 'C++', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    category: 'Desenvolvimento',
    items: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express'],
  },
  {
    category: 'Banco de dados',
    items: ['MySQL', 'SQL', 'Sequelize'],
  },
  {
    category: 'Hardware e IoT',
    items: ['Arduino', 'Sensores e componentes eletrônicos'],
  },
  {
    category: 'Ferramentas',
    items: ['Git e GitHub', 'Visual Studio Code', 'Figma', 'Canva'],
  },
]

export const ABOUT_DATA = {
  title: 'Sobre mim',
  paragraphs: [
    'Sou estudante de Desenvolvimento de Sistemas pelo SENAI-SP e tenho interesse por tecnologia, engenharia e inovação. Minha trajetória nessa área começou com a robótica educacional, quando entrei para a equipe de robótica da minha escola. Desde então, tive a oportunidade de participar de projetos, desenvolver soluções e representar o Brasil em competições internacionais.',
    'A robótica despertou minha curiosidade por diferentes áreas da tecnologia, principalmente pela possibilidade de unir programação, criatividade e construção de soluções. Ao longo dessa experiência, também desenvolvi habilidades como pensamento crítico, autonomia, trabalho em equipe e resolução de problemas.',
    'Atualmente, estou ampliando meus conhecimentos em desenvolvimento de software, explorando áreas como programação, desenvolvimento web, banco de dados e Internet das Coisas (IoT). Gosto especialmente de projetos que envolvem a interação entre software e hardware, nos quais posso acompanhar a tecnologia funcionando na prática.',
  ],
}

export const CONTACT_DATA = {
  title: 'Contato',
  links: [
    {
      label: 'E-mail',
      display: 'maria.e.silva738@aluno.senai.br',
      href: 'mailto:maria.e.silva738@aluno.senai.br',
      external: false,
    },
    {
      label: 'GitHub',
      display: 'github.com/Elo-Carvalho-senai',
      href: 'https://github.com/Elo-Carvalho-senai',
      external: true,
    },
    {
      label: 'Lattes',
      display: 'busca-cv-lattes.cnpq.br/curriculo/3199164232991247',
      href: 'https://busca-cv-lattes.cnpq.br/curriculo/3199164232991247',
      external: true,
    },
  ],
}
