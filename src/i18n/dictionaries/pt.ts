import type { Dictionary } from "../types";

// Portuguese — verbatim from the approved design (Nascente Landing).
const pt: Dictionary = {
  landing: {
    eyebrow: "Bíblia offline",
    title: "A Palavra, com toda a calma que ela merece.",
    intro: "Leia a Bíblia offline, explore traduções gratuitas e estude no seu ritmo com o Nascente.",
    download: "Baixar na App Store",
    android: "Android em breve",
    features: [
      ["Leia offline", "As traduções da Bíblia vêm no aplicativo, prontas para ler sem conexão."],
      ["Destaques e notas", "Com o Pro, destaque versículos, salve marcadores e escreva notas pessoais."],
      [
        "Estudo e planos de leitura",
        "Explore planos e ferramentas de estudo com IA no Pro. A geração com IA requer internet."
      ]
    ],
    light: "TEMA 01 · CLARO",
    dark: "TEMA 02 · ESCURO",
    verse: "No princípio era o Verbo, e o Verbo estava com Deus.",
    lightCaption: "Uma leitura clara durante o dia",
    darkCaption: "Uma leitura tranquila à noite",
    faqLabel: "Perguntas e respostas",
    faqTitle: "Tudo o que você quer saber.",
    contact: "Ainda tem dúvidas?",
    contactLink: "Escreva para nós",
    faq: [
      [
        "O Nascente é gratuito?",
        "A leitura, a busca e todas as traduções incluídas são gratuitas. O Pro adiciona destaques, notas, marcadores, planos e estudo com IA."
      ],
      [
        "Meus destaques ficam salvos offline?",
        "Destaques, marcadores e notas são salvos no aparelho e sincronizados quando você entra na conta e está online."
      ],
      ["Está disponível para iPhone e Android?", "Disponível para iPhone. A versão para Android chegará em breve."]
    ],
    close: "Comece a ler hoje, com calma.",
    closeSub: "Leitura gratuita · Acesso offline",
    featuresLabel: "Recursos",
    themesLabel: "Temas de leitura",
    languageLabel: "Idioma",
    contactLabel: "Contato",
    carousel: {
      title: "Conheça o aplicativo",
      slides: ["Início", "Bíblia", "Planos", "Estudo"],
      language: "Telas em inglês",
      descriptions: [
        "Tela inicial com versículo do dia e progresso de leitura",
        "Leitor da Bíblia mostrando o início de Gênesis",
        "Planos de leitura e progresso",
        "Versículos destacados na área de estudo"
      ]
    }
  },
  meta: {
    title: "Nascente — A Bíblia para ler com calma",
    description:
      "Uma Bíblia feita para ler de verdade: tipografia cuidada, leitura totalmente offline e seus destaques, notas e planos sincronizados em todos os aparelhos.",
    localeName: "Português"
  },
  nav: {
    features: "Recursos",
    themes: "Temas",
    faq: "Perguntas",
    download: "Baixar"
  },
  hero: {
    eyebrow: "Bíblia offline · Português e Espanhol",
    title: "A Palavra, com toda a calma que ela merece.",
    subtitle:
      "Uma Bíblia feita para ler de verdade: tipografia cuidada, leitura totalmente offline e seus destaques, notas e planos sincronizados em todos os aparelhos.",
    appStoreSmall: "Baixar na",
    appStore: "App Store",
    googlePlaySmall: "Disponível no",
    googlePlay: "Google Play",
    rating: "4,9 na App Store · mais de 3 mil avaliações"
  },
  valueProp: {
    eyebrow: "Por que Nascente",
    title: "Feito para quem lê todos os dias.",
    body: "Sem anúncios, sem feed social, sem culpa. Só você e o texto — com as ferramentas certas quando precisar delas."
  },
  reading: {
    eyebrow: "Leitura",
    title: "Uma página, não uma tela de app.",
    body: "Literata, uma fonte pensada para leitura longa. Ajuste o tamanho do texto, escolha o tema e leia por horas sem cansar os olhos. A Bíblia é a protagonista — o resto se afasta.",
    tags: ["Tamanho ajustável", "Sem anúncios", "Versículos por baseline"]
  },
  features: [
    {
      icon: "offline",
      title: "Leitura offline",
      body: "Baixe uma tradução uma vez e leia em qualquer lugar, sem conexão e sem pressa."
    },
    {
      icon: "book",
      title: "Várias traduções",
      body: "Leia em português, espanhol e inglês — Bíblia Livre, Almeida, Reina-Valera 1909, Nueva Traducción BibliaTodo, KJV e mais, tudo de graça. Troque com um único toque."
    },
    {
      icon: "highlight",
      title: "Destaques e notas",
      body: "Marque versículos por cor e escreva suas anotações direto ao lado do texto."
    },
    {
      icon: "plans",
      title: "Planos de leitura",
      body: "Salmos em 30 dias, Provérbios e planos que você mesmo cria, no seu ritmo."
    },
    {
      icon: "sync",
      title: "Sincronização segura",
      body: "Tudo é salvo primeiro no aparelho — nada se perde, mesmo offline. Entre na sua conta e sincroniza entre os aparelhos."
    },
    {
      icon: "themes",
      title: "Três temas",
      body: "Claro, sépia e escuro — para a manhã, a tarde e a leitura antes de dormir."
    }
  ],
  themes: {
    eyebrow: "Três temas",
    title: "Uma leitura confortável a qualquer hora do dia.",
    reference: "João 1",
    verseNumber: "1",
    verse: "No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.",
    light: "Claro",
    sepia: "Sépia",
    dark: "Escuro"
  },
  faq: {
    eyebrow: "Perguntas frequentes",
    title: "Tudo o que você quer saber.",
    contactPrefix: "Ainda com dúvidas? Escreva para",
    contactEmail: "info@nascente.app",
    items: [
      {
        q: "O Nascente é gratuito?",
        a: "Sim. A leitura, a busca e todas as traduções da Bíblia são gratuitas. O Nascente Pro adiciona destaques, notas, marcadores, planos de leitura e estudo com IA — mas nunca interrompe a sua leitura."
      },
      {
        q: "Funciona sem internet?",
        a: "Sim. Baixe uma tradução uma única vez e leia offline para sempre. Seus destaques e notas são salvos no aparelho e sincronizados quando você voltar a ficar online."
      },
      {
        q: "Quais traduções estão disponíveis?",
        a: "Todas gratuitas. Português: Bíblia Livre, Almeida 1911 e Nova Bíblia Viva. Espanhol: Nueva Traducción BibliaTodo, Reina-Valera 1909, Nueva Biblia Viva e Sagradas Escrituras 1569. Inglês: World English Bible, KJV e American Standard Version. Todas embarcadas e totalmente offline."
      },
      {
        q: "Meus destaques ficam salvos?",
        a: "Sim — tudo é salvo primeiro no aparelho, então funciona totalmente offline e nada se perde. Crie uma conta gratuita e seus destaques, notas e planos também sincronizam entre os seus aparelhos."
      },
      {
        q: "Tem versão para Android e iPhone?",
        a: "Sim, para iOS e Android, com a mesma experiência de leitura e sincronização entre os dois."
      },
      {
        q: "O que vem no Nascente Pro?",
        a: "Destaques, notas e marcadores, planos de leitura e estudo com IA (explicações, resumos de capítulo e devocionais)."
      }
    ]
  },
  closing: {
    title: "Comece a ler hoje, com calma.",
    body: "Gratuito para começar. Baixe o Nascente e leve a Palavra com você — onde estiver, com ou sem internet."
  },
  footer: {
    tagline: "Uma Bíblia para ler com calma.",
    site: "nascente.app",
    productTitle: "Produto",
    product: [
      { label: "Recursos", href: "#recursos" },
      { label: "Temas de leitura", href: "#temas" },
      { label: "Nascente Pro", href: "#baixar" },
      { label: "Novidades", href: "#baixar" }
    ],
    supportTitle: "Suporte",
    support: [
      { label: "Perguntas frequentes", href: "#perguntas" },
      { label: "Contato", href: "mailto:info@nascente.app" }
    ],
    legalTitle: "Legal",
    legal: {
      privacy: "Privacidade",
      terms: "Termos de uso",
      deletion: "Excluir conta"
    },
    copyright: "© 2026 Nascente · Feito com cuidado para leitores."
  },
  legal: {
    backHome: "Voltar ao Nascente",
    updated: "Última atualização: 19 de julho de 2026",
    privacy: {
      title: "Política de Privacidade",
      updated: "Última atualização em 26 de dezembro de 2026",
      intro:
        "A Andradee Apps desenvolve o Nascente. Você pode ler a Bíblia offline sem criar uma conta. Esta política explica quais dados ficam no seu dispositivo e quais tratamos quando você se conecta.",
      sections: [
        {
          heading: "Leitura e sincronização",
          body: [
            "As traduções da Bíblia ficam no dispositivo. No modo visitante, não sincronizamos seu progresso nem sua sequência entre dispositivos. A análise de uso ainda pode registrar capítulos lidos e marcos de leitura consecutiva. Ao entrar na conta, sincronizamos progresso, planos de leitura, destaques, notas e marcadores entre dispositivos. Esses dados podem revelar interesses religiosos."
          ]
        },
        {
          heading: "Sua conta",
          body: [
            "Nossa API e nosso banco de dados PostgreSQL ficam na Hetzner. Usamos o Better Auth para o acesso com e-mail e senha, Apple ou Google. Tratamos o identificador da conta, e-mail, nome, idioma, dados da sessão e informações de perfil compartilhadas pelo provedor de login. As fotos de perfil são opcionais e ficam em armazenamento privado no Cloudflare R2, com acesso por links assinados temporários."
          ]
        },
        {
          heading: "Análise de uso e gravações de sessão",
          body: [
            "Usamos o PostHog para entender o uso do Nascente e diagnosticar falhas, inclusive no modo visitante. Ele pode receber identificadores de dispositivo e sessão, versões do app, relatórios de falhas, telas visitadas e ações como abrir um livro, capítulo ou tradução. Ao entrar na conta, vinculamos os eventos ao seu identificador de usuário.",
            "O PostHog pode gravar interações para reproduzir sessões. Configuramos a ferramenta para ocultar campos de texto e imagens. Outros textos visíveis, inclusive conteúdos de estudo, podem aparecer nas gravações."
          ]
        },
        {
          heading: "Segurança e atualizações",
          body: [
            "A Cloudflare ajuda a proteger o tráfego de rede. Usamos o Hot Updater para distribuir atualizações. Esses serviços podem tratar endereços IP, identificadores de instalação, versões e eventos de atualização."
          ]
        },
        {
          heading: "Ferramentas de estudo com IA",
          body: [
            "Quando você solicita conteúdo de IA, enviamos ao Google Gemini a passagem ou referência relevante e o tema que você digitar para um plano. Evite incluir dados pessoais nos pedidos. Podemos armazenar o conteúdo gerado em cache e registrar o uso para controlar limites e custos."
          ]
        },
        {
          heading: "Pagamentos",
          body: [
            "A Apple ou o Google processa os pagamentos. A RevenueCat usa identificadores da conta, registros de compras e restaurações e o estado da assinatura para gerenciar o acesso Pro. Não recebemos dados do seu cartão nem vendemos seus dados pessoais."
          ]
        },
        {
          heading: "E-mails",
          body: [
            "A Resend envia mensagens de verificação e redefinição de senha. Podemos convidar você a dar sua opinião com base no plano e no tempo de uso. Registramos os convites enviados e as recusas. O link de cancelamento interrompe apenas os e-mails de pesquisa. As mensagens da conta continuam."
          ]
        },
        {
          heading: "Retenção e exclusão",
          body: [
            "Mantemos os dados sincronizados para oferecer os recursos da conta. Destaques, notas e marcadores excluídos podem ser removidos definitivamente após 90 dias para permitir a sincronização das exclusões. Planos privados de IA inativos podem ser removidos após 30 dias. Cópias de segurança e a cópia temporária da migração no Supabase podem conservar dados após a exclusão até que essas cópias sejam removidas.",
            "Para excluir sua conta e o conteúdo sincronizado, acesse Configurações → Perfil → Excluir conta. Cópias locais podem permanecer em outros dispositivos. Cancele a assinatura separadamente na loja. Lojas e prestadores de serviços podem manter registros de transações."
          ]
        },
        {
          heading: "Seus direitos e contato",
          body: [
            "Para solicitar acesso, correção ou exclusão de dados ou tirar dúvidas sobre gravações, escreva para support@nascente.app. Para outras questões de privacidade, use info@nascente.app. O Nascente não se destina a menores de 13 anos e não coletamos intencionalmente dados de conta dessas crianças. Atualizamos a data acima quando esta política muda."
          ]
        }
      ]
    },
    terms: {
      title: "Termos de Uso",
      intro:
        "Estes termos regem o uso do Nascente. Leia-os junto com nossa Política de Privacidade, que explica quais dados coletamos e por quê.",
      sections: [
        {
          heading: "Aceitação destes termos",
          body: [
            "Ao baixar ou usar o Nascente, você concorda com estes termos. Se não concordar, por favor não use o app."
          ]
        },
        {
          heading: "O serviço",
          body: [
            "A leitura da Bíblia, a busca e a navegação básica são gratuitas, ilimitadas e disponíveis offline assim que uma tradução é baixada — isso nunca vai mudar nem exigir assinatura.",
            "O Nascente Pro é uma assinatura paga que libera a camada de estudo e organização: destaques, notas, marcadores, planos de leitura, a sincronização desses dados entre aparelhos e as ferramentas de estudo com IA."
          ]
        },
        {
          heading: "Contas",
          body: [
            "Uma conta é opcional para leitura, e obrigatória para sincronizar seus dados entre aparelhos ou assinar o Pro. Você pode entrar com e-mail e senha, Google Sign-In ou Apple Sign-In.",
            "Você é responsável por manter as credenciais da sua conta em segurança."
          ]
        },
        {
          heading: "Assinaturas e cobrança",
          body: [
            "O Nascente Pro é oferecido como assinatura mensal ou anual com renovação automática. O pagamento é processado pela Apple App Store ou pelo Google Play, dependendo de onde você assinou — o Nascente não processa nem armazena dados de pagamento diretamente.",
            "As assinaturas renovam automaticamente, a menos que sejam canceladas com pelo menos 24 horas de antecedência do fim do período atual. Gerencie ou cancele sua assinatura nas configurações da sua conta Apple ID ou Google Play, não no app.",
            "Reembolsos são tratados de acordo com as políticas da Apple e do Google, e não diretamente pelo Nascente."
          ]
        },
        {
          heading: "Recursos de IA e limites de uso",
          body: [
            'As ferramentas de estudo com IA (Explicar, resumos de capítulo, devocionais, orações sugeridas e o gerador de planos de leitura com IA) estão disponíveis para assinantes Pro e são limitadas para evitar abuso: atualmente até 100 explicações, 50 perguntas de aprofundamento ("ir mais fundo") e 10 planos de leitura gerados por IA a cada ciclo de 30 dias da assinatura, além de um limite geral de uso. Esses limites podem ser ajustados ao longo do tempo.',
            "O conteúdo gerado por IA (explicações, resumos, devocionais e planos de leitura gerados) é produzido por um modelo de linguagem automatizado. Ele é oferecido para apoiar o estudo e a reflexão pessoal, e não substitui orientação pastoral, aconselhamento profissional ou autoridade teológica. Use sempre o seu próprio discernimento e consulte fontes ou líderes de confiança em questões de doutrina ou orientação pessoal.",
            "Planos de leitura privados gerados por IA que ficarem sem uso — removidos, concluídos ou inativos — por 30 dias são excluídos automática e permanentemente. Planos que você está usando ativamente não são afetados."
          ]
        },
        {
          heading: "Uso aceitável",
          body: [
            "Não use o Nascente para tentar interromper o serviço, acessar dados de outros usuários ou usar indevidamente os recursos de IA para gerar conteúdo sem relação com o estudo bíblico."
          ]
        },
        {
          heading: "Conteúdo e traduções",
          body: [
            "O Nascente inclui traduções da Bíblia que são de domínio público ou disponibilizadas sob licenças abertas (como Creative Commons). A atribuição das traduções de licença aberta é apresentada na tela de Créditos do app.",
            "O design do app, a marca e o software do Nascente são propriedade do Nascente e não podem ser copiados ou redistribuídos sem autorização."
          ]
        },
        {
          heading: "Isenções de responsabilidade",
          body: [
            'O Nascente é fornecido "como está", sem garantias de qualquer tipo. Trabalhamos para manter o app confiável e seus dados seguros, mas não garantimos um serviço ininterrupto ou livre de erros.',
            "Na máxima extensão permitida por lei, o Nascente não é responsável por danos indiretos, incidentais ou consequenciais decorrentes do uso do app."
          ]
        },
        {
          heading: "Encerramento",
          body: [
            "Você pode parar de usar o Nascente e excluir sua conta a qualquer momento. Podemos suspender ou encerrar o acesso de contas que violem estes termos."
          ]
        },
        {
          heading: "Lei aplicável",
          body: [
            'O Nascente é operado por Laila Rejane dos Reis Flausino, profissional autônomo ("autónomo") com sede na Espanha. Estes termos são regidos pela lei espanhola, sem considerar suas regras de conflito de leis, e qualquer disputa será submetida aos tribunais da Espanha, exceto quando a legislação de proteção ao consumidor obrigatória garantir a você o direito de acionar os tribunais do seu próprio país de residência.',
            "Se você é consumidor na UE/EEE ou no Reino Unido, nada nestes termos retira as proteções às quais você tem direito segundo as leis obrigatórias de proteção ao consumidor do país onde você reside."
          ]
        },
        {
          heading: "Alterações nestes termos",
          body: [
            "Se fizermos mudanças relevantes nestes termos, atualizaremos a data abaixo e, quando apropriado, avisaremos você no app."
          ]
        },
        {
          heading: "Contato",
          body: ["Dúvidas sobre estes termos? Escreva para info@nascente.app."]
        }
      ]
    },
    deletion: {
      updated: "Última atualização em 26 de dezembro de 2026",
      title: "Excluir sua conta e seus dados",
      intro:
        "O Nascente, desenvolvido por Andradee Apps, permite que você exclua sua conta e todos os dados associados a ela diretamente no aplicativo, a qualquer momento. Esta página explica como fazer isso, o que é excluído e o que fazer se você não tiver mais o app instalado.",
      sections: [
        {
          heading: "Como excluir sua conta pelo app",
          body: [
            "1. Abra o Nascente no seu aparelho.",
            "2. Toque na aba Ajustes.",
            "3. Toque em Perfil.",
            "4. Toque em Eliminar conta.",
            "5. Leia o aviso de confirmação e toque em Eliminar definitivamente.",
            "A exclusão é imediata e permanente. Não é possível desfazê-la, e não há período de espera para recuperar a conta."
          ]
        },
        {
          heading: "Se você não tem mais o app instalado",
          body: [
            "Se você desinstalou o Nascente, perdeu o acesso ao seu aparelho ou não consegue entrar na sua conta, escreva para support@nascente.app usando o mesmo endereço de e-mail cadastrado na conta, pedindo a exclusão.",
            "Respondemos em até 7 dias e concluímos a exclusão em até 30 dias após confirmarmos que o pedido veio da pessoa titular da conta."
          ]
        },
        {
          heading: "Dados que são excluídos",
          body: [
            "Sua conta e as informações de perfil: e-mail, nome e foto de perfil.",
            "Todo o seu conteúdo de estudo sincronizado: destaques, notas e marcadores.",
            "Seus planos de leitura: inscrições, progresso, dias concluídos e quaisquer planos gerados por IA que pertençam a você.",
            "Seu status de assinatura e os contadores de uso dos recursos de IA.",
            "Removemos a conta do banco de dados ativo quando a exclusão é concluída. A foto de perfil entra na fila de remoção."
          ]
        },
        {
          heading: "Dados que permanecem",
          body: [
            "Cópias de segurança e a cópia temporária da migração no Supabase podem conservar dados após a exclusão até que essas cópias sejam removidas.",
            "Podem permanecer cópias nos dispositivos. Para remover os dados locais, exclua o app e seus dados de cada dispositivo.",
            "Registros de cobrança: se você assinou o Nascente Pro, a Apple, o Google e nosso parceiro de cobrança RevenueCat mantêm os registros da transação pelo prazo exigido pela legislação fiscal e contábil. Esses registros ficam com eles, não conosco, e o cancelamento da assinatura é feito na sua conta Apple ID ou Google Play.",
            "Registros de uso e diagnóstico podem permanecer no PostHog. Para solicitar ajuda com a exclusão, escreva para support@nascente.app."
          ]
        },
        {
          heading: "Cancelar a assinatura antes de excluir",
          body: [
            "Excluir sua conta no Nascente não cancela automaticamente uma assinatura ativa do Nascente Pro, porque a cobrança é gerenciada pela loja onde você assinou.",
            "Se você tem uma assinatura ativa, cancele-a primeiro nas configurações da sua conta Apple ID ou Google Play e só depois exclua a conta."
          ]
        },
        {
          heading: "Contato",
          body: ["Dúvidas sobre a exclusão de conta ou de dados? Escreva para support@nascente.app."]
        }
      ]
    }
  },
  unsubscribe: {
    title: "Cancelar e-mails de pesquisa",
    intro:
      "Confirme abaixo para parar de receber os e-mails de pesquisa do Nascente. Você continuará recebendo apenas os e-mails essenciais da sua conta, como confirmação e redefinição de senha.",
    confirm: "Não quero mais receber",
    confirming: "Cancelando...",
    success: "Pronto! Você não receberá mais e-mails de pesquisa do Nascente. Que Deus te abençoe.",
    error: "Não foi possível concluir agora. Tente novamente em instantes ou escreva para info@nascente.app.",
    invalid: "Este link é inválido ou está incompleto. Se precisar de ajuda, escreva para info@nascente.app."
  }
};

export default pt;
