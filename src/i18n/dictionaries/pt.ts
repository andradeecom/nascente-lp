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
      body: "Leia de graça em português, espanhol e inglês, com clássicas como Almeida e Reina-Valera no Pro. Troque com um único toque."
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
        a: "Sim. A leitura completa nas traduções gratuitas e os recursos essenciais são gratuitos. O Nascente Pro adiciona as traduções clássicas, destaques, notas, planos de leitura e estudo com IA — mas nunca interrompe a sua leitura."
      },
      {
        q: "Funciona sem internet?",
        a: "Sim. Baixe uma tradução uma única vez e leia offline para sempre. Seus destaques e notas são salvos no aparelho e sincronizados quando você voltar a ficar online."
      },
      {
        q: "Quais traduções estão disponíveis?",
        a: "Grátis: a Nova Bíblia Viva (Open, em português e espanhol) e a American Standard Version (inglês). O Pro libera as clássicas — Almeida 1911 e Bíblia Livre, Reina-Valera 1909 e Sagradas Escrituras 1569, e a KJV e a World English Bible. Todas embarcadas e totalmente offline."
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
        a: "As traduções clássicas, destaques, notas e marcadores, planos de leitura e estudo com IA (explicações, resumos de capítulo e devocionais)."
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
      { label: "Contato", href: "mailto:info@nascente.app" },
      { label: "Status", href: "#" }
    ],
    legalTitle: "Legal",
    legal: [
      { label: "Privacidade", href: "#" },
      { label: "Termos de uso", href: "#" }
    ],
    copyright: "© 2026 Nascente · Feito com cuidado para leitores."
  }
};

export default pt;
