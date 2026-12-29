import { asset } from "../utils/asset";

export const projetos = [
  {
    titulo: "Rede social ArtiSphere",
    descricaoCurta:
      "Rede Social completa, desenvolvida para artistas postarem os seus desenhos e se conectarem",
    descricaoDetalhada:
      "Projeto fullstack de rede social voltado para a comunidade de artistas, permitindo o compartilhamento de publicações, interação entre usuários e uma experiência social completa, com autenticação e diferentes níveis de acesso (artistas, usuários e administradores), além de funcionalidades como curtidas, comentários, sistema de seguidores e troca de mensagens em tempo real via WebSockets, focado em oferecer uma interface moderna, responsiva e uma experiência fluida de interação entre criadores e consumidores de conteúdo.",
    imagem: asset("proj1.png"),
    imagens: [
      asset("proj1.png"),
      asset("proj1-2.png"),
      asset("proj1-3.png"),
      asset("proj1-4.png"),
    ],
    tags: ["React", "Spring Boot", "Type-script"],
    tipo: "ANDAMENTO",
    linksProjeto: [
      {
        label: "Aplicação principal",
        descricao: "Sem deploy no momento",
      },
    ],
    linksGit: [
      {
        label: "Frontend",
        descricao: "Repositório React do projeto",
        href: "https://github.com/filipeavila7/artisphere-front.git",
      },
      {
        label: "Backend",
        descricao: "API Spring Boot do projeto",
        href: "https://github.com/filipeavila7/rede-social-java.git",
      },
    ],
  },
  {
    titulo: "Nulvora - Ecommerce geek",
    descricaoCurta:
      "Uma loja virtual do universo geek, com mangás, figures e games, oferecendo uma experiência de compra completa, atendimento inteligente com IA e uma área exclusiva para administração de pedidos e vendas.",
    descricaoDetalhada:
      "E-commerce geek desenvolvido com Java e Spring Boot, com foco em gerenciamento de pedidos, controle de estoque com reserva temporária e segurança baseada em JWT e Spring Security. Possui área administrativa dedicada ao gerenciamento e processamento de pedidos, além do Nulvora AI, um assistente virtual integrado com Spring AI e Google Gemini, capaz de utilizar ferramentas do backend para realizar buscas inteligentes no catálogo e auxiliar os clientes em suas decisões de compra. Conta também com integração ao Stripe para processamento de pagamentos, Melhor Envio para cálculo de fretes e rastreamento de pedidos, e ViaCEP para facilitar o preenchimento de endereços.",
    imagem: asset("proj14.png"),
    imagens: [
      asset("proj14.png"),
      asset("proj14-2.png"),
      asset("proj14-3.png"),
      asset("proj14-4.png"),
    ],
    tags: ["Spring AI", "Spring Boot", "Type-script"],
    tipo: "ANDAMENTO",
    linksProjeto: [
      {
        label: "Aplicação principal",
        descricao: "Sem deploy no momento",
      },
    ],
    linksGit: [
      {
        label: "Frontend",
        descricao: "Repositório React do projeto",
        href: "https://github.com/filipeavila7/Ecommerce-Nulvora-front.git",
      },
      {
        label: "Backend",
        descricao: "API Spring Boot do projeto",
        href: "https://github.com/filipeavila7/Ecommerce-Nulvora-api.git",
      },
    ],
  },
  {
    titulo: "Ametisty - Gerenciador de gastos",
    descricaoCurta:
      "Gerenciador de gastos para famílias com controle financeiro compartilhado ",
    descricaoDetalhada:
      "O Gerenciador de Gastos para Famílias é uma aplicação web voltada para o controle financeiro compartilhado. O sistema permite cadastrar produtos reutilizáveis organizados por categorias, criar listas de compras, registrar compras e receitas, além de gerar automaticamente transações de despesas ao finalizar uma compra. Também oferece gráficos com a distribuição dos gastos por mês, categoria e produto, facilitando a análise financeira. Além disso, possui um sistema de compartilhamento familiar, permitindo que vários membros participem da mesma família e acompanhem as informações financeiras em conjunto. O projeto foi desenvolvido com Java, Spring Boot, Spring Security, JWT, JPA/Hibernate e MySQL no backend, e React, TypeScript e CSS no frontend.",
    imagem: asset("proj12.png"),
    imagens: [
      asset("proj12.png"),
      asset("proj12-2.png"),
      asset("proj12-3.png"),
      asset("proj12-4.png"),
    ],
    tags: ["Type-script", "Spring Boot", "React"],
    tipo: "FULL",
    linksProjeto: [
      {
        label: "Aplicação principal",
        descricao: "Sem deploy no momento",
      },
    ],
    linksGit: [
      {
        label: "Frontend",
        descricao: "Repositório React do projeto",
        href: "https://github.com/filipeavila7/front-gerenciador.git",
      },
      {
        label: "Backend",
        descricao: "API Spring Boot do projeto",
        href: "https://github.com/filipeavila7/api-gerenciador-de-gastos.git",
      },
    ],
  },
  {
    titulo: "Chat bot",
    descricaoCurta:
      "Sistema de chat bot utilizando a API do Gemini para geração de respostas",
    descricaoDetalhada:
      "Aplicação fullstack de chatbot com foco em conversação assistida por inteligência artificial, integrando uma interface web simples com processamento de perguntas e respostas em tempo real, utilizando um backend em Python com Flask e comunicação com APIs externas de IA, como o Google Gemini, com suporte para alternância entre diferentes provedores de modelo, oferecendo flexibilidade na escolha da inteligência artificial utilizada e uma experiência leve e funcional para o usuário.",
    imagem: asset("proj2.jpeg"),
    imagens: [
      asset("proj2.jpeg"),
      asset("proj2-2.png"),
    ],
    tags: ["Gemini Api", "Flask", "Java-Script"],
    tipo: "FULL",
    linksProjeto: [
      {
        label: "Chat principal",
        descricao: "Sem deploy no momento",
      },
    ],
    linksGit: [
      {
        label: "FullStack",
        descricao: "Repositório da aplicação completa",
        href: "https://github.com/filipeavila7/chatbot.git",
      },
    ],
  },
  {
    titulo: "Pokedex",
    descricaoCurta:
      "Sistema de Pokedex com painel administrativo para controle completo",
    descricaoDetalhada:
      "Projeto de catálogo de Pokémons com interface interativa, incluindo painel administrativo para gerenciamento de dados e funcionalidades de busca e organização de informações, proporcionando uma experiência dinâmica de navegação e exploração dos registros, com foco em usabilidade, estruturação de dados e facilidade de manutenção.",
    imagem: asset("proj13.png"),
    imagens: [
      asset("proj13.png"),
      asset("proj13-2.png"),
      asset("proj13-3.png"),
      asset("proj13-4.png"),
    ],
    tags: ["React", "Spring Boot", "JWT"],
    tipo: "FULL",
    linksProjeto: [
      {
        label: "Pokedex online",
        descricao: "Sem deploy no momento",
      },
    ],
    linksGit: [
      {
        label: "Frontend",
        descricao: "Repositório React da Pokedex",
        href: "https://github.com/filipeavila7/pokedex-front.git",
      },
      {
        label: "Backend",
        descricao: "API Spring Boot da Pokedex",
        href: "https://github.com/filipeavila7/pokedex.git",
      },
    ],
  },
  {
    titulo: "Jogo da cobrinha",
    descricaoCurta: "Classico jogo da cobrinha com logica Java-Script",
    descricaoDetalhada:
      "Jogo da cobrinha desenvolvido em página web utilizando JavaScript para toda a lógica do jogo, com foco na manipulação de eventos, controle de movimento e detecção de colisões, proporcionando uma experiência simples e interativa baseada no clássico jogo Snake.",
    imagem: asset("proj4.jpeg"),
    imagens: [
      asset("proj4.jpeg"),

    ],
    tags: ["Java-Script"],
    tipo: "PAGINA",
    linksProjeto: [
      {
        label: "Jogo online",
        descricao: "Versao jogavel no navegador - disponível",
        href: "https://filipeavila7.github.io/cobrinha-js/",
      },
    ],
    linksGit: [
      {
        label: "Codigo principal",
        descricao: "Repositório da versao final",
        href: "https://github.com/filipeavila7/cobrinha-js.git",
      },
    ],
  },
  {
    titulo: "Landing Page EcoPlanet",
    descricaoCurta:
      "Página web voltada a conscientização e demonstração de práticas sustentáveis.",
    descricaoDetalhada:
      "Landing page desenvolvida como projeto de curso técnico para apresentar uma proposta visual impactante sobre práticas sustentáveis voltadas ao meio ambiente, com foco em storytelling, organização clara das seções e experiência de navegação intuitiva, buscando conscientizar o usuário por meio de um design moderno e conteúdo educativo.",
    imagem: asset("proj5.jpeg"),
    imagens: [
      asset("proj5.jpeg"),
      asset("proj5-2.png"),
    ],
    tags: ["Java-Script", "HTML", "CSS"],
    tipo: "PAGINA",
    linksProjeto: [
      {
        label: "Landing page",
        descricao: "Versao principal publicada - disponível",
        href: "https://filipeavila7.github.io/projeto-front-teste",
      },
    ],
    linksGit: [
      {
        label: "Codigo principal",
        descricao: "Repositório da landing page",
        href: "https://github.com/filipeavila7/projeto-front-teste.git",
      },
    ],
  },
  {
    titulo: "ONG Lar Amigo",
    descricaoCurta:
      "Página desenvolvida para uma ONG de resgate de cães e gatos, com foco em apresentar informações sobre adoção.",
    descricaoDetalhada:
      "Projeto desenvolvido como trabalho da faculdade para uma ONG de resgate de cães e gatos, com o objetivo de criar uma presença digital organizada e acessível para divulgação da causa animal, apresentando informações sobre adoção, resgates, formas de apoio e conscientização, utilizando uma interface intuitiva, navegação simples e uma proposta visual acolhedora voltada à conexão entre a organização e o público.",
    imagem: asset("proj11.png"),
    imagens: [
      asset("proj11.png"),

    ],
    tags: ["Java-Script", "HTML", "CSS"],
    tipo: "PAGINA",
    linksProjeto: [
      {
        label: "Landing page",
        descricao: "Sem deploy no momento",
      },
    ],
    linksGit: [
      {
        label: "Codigo principal",
        descricao: "Repositório da landing page",
        href: "https://github.com/filipeavila7/ONG-Filipe-Pereira-Viana-Avila.git",
      },
    ],
  },
  {
    titulo: "Sistema de irrigação",
    descricaoCurta:
      "Sistema de monitoramento de irrigação inteligente utilizando Arduíno para controle e automação da umidade do solo",
    descricaoDetalhada:
      "Projeto integrando software e hardware para monitoramento agrícola, desenvolvido como projeto do curso técnico do SENAI, com foco em automação de processos, utilização de sensores e acompanhamento de dados em tempo real, permitindo a coleta e análise de informações para auxiliar na tomada de decisões e otimizar o controle de recursos no ambiente agrícola.",
    imagem: asset("proj6.jpeg"),
    imagens: [
      asset("proj6.jpeg"),

    ],
    tags: ["Java-Script", "Flask", "C++"],
    tipo: "FULL",
    linksProjeto: [
      {
        label: "Dashboard",
        descricao: "Sem deploy no momento",
      },
    ],
    linksGit: [
      {
        label: "Software web",
        descricao: "Repositório privado",
      },
    ],
  },
  {
    titulo: "Site Pet Amigos",
    descricaoCurta:
      "Site para petshop com área administrativa para gerenciamento completo de pets e produtos cadastrados",
    descricaoDetalhada:
      "Projeto de sistema para petshop com foco no gerenciamento de produtos, cadastro e acompanhamento de animais, além de uma área administrativa para controle de informações e organização dos processos internos, proporcionando uma experiência prática e eficiente para administração do estabelecimento.",
    imagem: asset("proj7.jpeg"),
    imagens: [
      asset("proj7.jpeg"),

    ],
    tags: ["Java-Script", "Flask"],
    tipo: "FULL",
    linksProjeto: [
      {
        label: "Pet Amigos",
        descricao: "Sem deploy no momento",
      },
    ],
    linksGit: [
      {
        label: "FullStack",
        descricao: "Repositório Flask do sistema",
        href: "https://github.com/filipeavila7/site-petshop.git",
      },
    ],
  },
  {
    titulo: "Api barbearia",
    descricaoCurta:
      "API desenvolvida para controle de agendamentos, cortes e gerenciamento de clientes em uma barbearia.",
    descricaoDetalhada:
      "API desenvolvida como projeto do curso técnico do SENAI, pensada para atender o fluxo de uma barbearia, realizando o gerenciamento de horários, serviços, clientes e da área administrativa do negócio, com foco na organização dos processos, estruturação de dados e comunicação eficiente entre sistema e banco de dados.",
    imagem: asset("proj8.jpeg"),
    imagens: [
      asset("proj8.jpeg"),

    ],
    tags: ["Python", "Flask"],
    tipo: "API",
    linksProjeto: [
      {
        label: "Api",
        descricao: "Sem deploy no momento",
      },
    ],
    linksGit: [
      {
        label: "API principal",
        descricao: "Repositório da API Flask",
        href: "https://github.com/filipeavila7/sgu.git",
      },
    ],
  },
  {
    titulo: "TodoList mobile",
    descricaoCurta:
      "Simples TodoList completo para mobile, utilizando o framework Flet",
    descricaoDetalhada:
      "Aplicação mobile de gerenciamento de tarefas desenvolvida como projeto do curso técnico do SENAI e um dos meus primeiros aplicativos, utilizando Python com o framework Flet para criação da interface multiplataforma, com foco em organização pessoal, navegação simples e experiência prática no desenvolvimento de aplicações mobile integradas a interface gráfica e manipulação de dados.",
    imagem: asset("proj9.jpeg"),
    imagens: [
      asset("proj9.jpeg"),

    ],
    tags: ["Python", "Flet"],
    tipo: "FULL",
    linksProjeto: [
      {
        label: "Apresentacao do app",
        descricao: "Sem deploy no momento",
      },
    ],
    linksGit: [
      {
        label: "Aplicativo",
        descricao: "Repositório principal em Flet",
        href: "https://github.com/filipeavila7/todolist_final.git",
      },
    ],
  },

];

