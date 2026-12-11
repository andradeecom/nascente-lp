import type { Dictionary } from "../types";

// Portuguese — verbatim from the approved design (Nascente Landing).
const pt: Dictionary = {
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
      intro:
        "O Nascente foi feito para funcionar totalmente offline, sem precisar de conta. Esta página explica o que acontece nas partes do app que usam a internet: entrar na conta, sincronizar seus dados de estudo, os recursos de IA e as assinaturas.",
      sections: [
        {
          heading: "Leitura sem conta",
          body: [
            "Você pode ler a Bíblia no Nascente sem nunca criar uma conta. As traduções embarcadas ficam no seu aparelho, e seu progresso de leitura e sequência de dias são salvos localmente — nada é enviado a lugar nenhum.",
            "Uma conta só é necessária para sincronizar seus dados entre aparelhos ou para assinar o Nascente Pro."
          ]
        },
        {
          heading: "Informações que coletamos",
          body: [
            "Informações da conta: se você entra na sua conta, coletamos seu e-mail e informações básicas de perfil do método escolhido — e-mail e senha, Google Sign-In ou Apple Sign-In — por meio do nosso provedor de autenticação, o Supabase.",
            "Conteúdo sincronizado: se você está com a conta ativa, seus destaques, notas, marcadores, planos de leitura e progresso são armazenados nos servidores do Supabase para sincronizar entre os seus aparelhos. Esse conteúdo é vinculado à sua conta e não é visível para outros usuários.",
            "Dados enviados para a IA: quando você usa um recurso de IA (Explicar, resumo de capítulo, devocional, oração sugerida ou o gerador de planos com IA), o trecho bíblico correspondente e, no caso do gerador de planos, o tema que você digitou são enviados ao nosso provedor de IA para gerar a resposta. Não enviamos seus destaques, notas ou dados da conta ao provedor de IA.",
            "Status da assinatura: seu nível (Pro ou gratuito) é armazenado no nosso banco de dados e mantido sincronizado com o nosso parceiro de cobrança, a RevenueCat, para que sua compra seja reconhecida em todos os seus aparelhos."
          ]
        },
        {
          heading: "Como usamos suas informações",
          body: [
            "Para oferecer o serviço que você está usando: autenticar sua conta, sincronizar seus dados de estudo entre aparelhos, gerar conteúdo de estudo com IA e reconhecer sua assinatura Pro.",
            "Não vendemos seus dados, e não usamos rastreadores de publicidade nem SDKs de análise de terceiros no Nascente."
          ]
        },
        {
          heading: "Terceiros com quem trabalhamos",
          body: [
            "Supabase — hospeda nosso banco de dados e cuida da autenticação (e-mail/senha, Google Sign-In, Apple Sign-In) e da sincronização dos seus destaques, notas, marcadores e planos de leitura.",
            "Google (API Gemini) — processa o texto bíblico (e, no gerador de planos com IA, o tema que você digitou) necessário para gerar o conteúdo de estudo com IA. Não enviamos a ele seus destaques, notas ou identidade.",
            "RevenueCat — gerencia o status da assinatura e vincula sua compra à sua conta.",
            "Apple App Store / Google Play — processam o pagamento da sua assinatura diretamente. O Nascente nunca recebe nem armazena os dados do seu cartão de pagamento."
          ]
        },
        {
          heading: "Retenção de dados",
          body: [
            "Destaques, notas e marcadores excluídos ficam guardados por até 90 dias (para permitir que a exclusão sincronize em todos os seus aparelhos) antes de serem removidos permanentemente.",
            "Planos de leitura privados gerados por IA que forem removidos, concluídos ou ficarem inativos por 30 dias são excluídos permanentemente por um processo automático. Planos que você está usando ativamente nunca são excluídos dessa forma.",
            "Se você excluir sua conta, seus destaques, notas, marcadores, planos de leitura e progresso sincronizados são apagados dos nossos servidores. Conteúdo já baixado em um aparelho onde você não está com a conta ativa, ou que nunca foi sincronizado, não é afetado por isso."
          ]
        },
        {
          heading: "Seus direitos",
          body: [
            "Você pode excluir sua conta e todos os dados associados a ela diretamente no app, a qualquer momento, em Ajustes → Perfil → Eliminar conta. A exclusão é imediata e permanente, e remove seus dados sincronizados conforme descrito acima.",
            "Se você não tem mais o app instalado, ou quer solicitar acesso ou correção dos seus dados, escreva para support@nascente.app. Os passos completos, o que é excluído e os prazos de retenção estão descritos na página de exclusão de conta: nascente.app/pt/delete-account.",
            "Como a leitura em si não exige conta, você também pode simplesmente parar de entrar na sua conta — seus dados no aparelho continuam locais e nada mais é sincronizado."
          ]
        },
        {
          heading: "Crianças",
          body: [
            "O Nascente não é direcionado a crianças menores de 13 anos, e não coletamos intencionalmente informações de conta pertencentes a elas."
          ]
        },
        {
          heading: "Alterações nesta política",
          body: [
            "Se fizermos mudanças relevantes nesta política, atualizaremos a data abaixo e, quando apropriado, avisaremos você no app."
          ]
        },
        {
          heading: "Contato",
          body: ["Dúvidas sobre esta política? Escreva para info@nascente.app."]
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
            "Esses dados são removidos dos nossos servidores imediatamente, no momento em que você confirma a exclusão."
          ]
        },
        {
          heading: "Dados que permanecem",
          body: [
            "Cópias de segurança: nossos backups criptografados de banco de dados são mantidos por até 7 dias antes de serem sobrescritos automaticamente. Durante esse período, seus dados podem existir apenas nesses backups, dos quais não são restaurados para uso.",
            "Seu progresso de leitura e sequência de dias salvos localmente no aparelho não estão vinculados à sua conta e continuam funcionando mesmo sem conta — por isso não são apagados pela exclusão. Para removê-los, desinstale o aplicativo.",
            "Registros de cobrança: se você assinou o Nascente Pro, a Apple, o Google e nosso parceiro de cobrança RevenueCat mantêm os registros da transação pelo prazo exigido pela legislação fiscal e contábil. Esses registros ficam com eles, não conosco, e o cancelamento da assinatura é feito na sua conta Apple ID ou Google Play.",
            "Registros técnicos sem identificação pessoal, usados para segurança e diagnóstico, podem ser mantidos por até 30 dias."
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
          body: [
            "Dúvidas sobre a exclusão de conta ou de dados? Escreva para support@nascente.app."
          ]
        }
      ]
    }
  },
  unsubscribe: {
    title: "Cancelar e-mails de pesquisa",
    intro: "Confirme abaixo para parar de receber os e-mails de pesquisa do Nascente. Você continuará recebendo apenas os e-mails essenciais da sua conta, como confirmação e redefinição de senha.",
    confirm: "Não quero mais receber",
    confirming: "Cancelando...",
    success: "Pronto! Você não receberá mais e-mails de pesquisa do Nascente. Que Deus te abençoe.",
    error: "Não foi possível concluir agora. Tente novamente em instantes ou escreva para info@nascente.app.",
    invalid: "Este link é inválido ou está incompleto. Se precisar de ajuda, escreva para info@nascente.app."
  }
};

export default pt;
