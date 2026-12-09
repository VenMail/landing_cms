import { useEffect, useState } from 'react';

export const homeLocale = Object.freeze({
  en: {
    lang: 'en', marketLabel: 'Language and region', headline: 'Business email for your team.',
    accent: 'From first message to follow-up.',
    description: 'Professional custom domain email for your company, with AI-assisted replies and follow-ups.',
    demo: 'Launch demo', plans: 'View plans', signup: 'Create account', personalSignup: 'Get a free @venia.cloud email (offer ends Jan 12, 2027)',
    pricingHeading: 'More possibilities. Less cost.', perMonth: '/month', upTo: 'Up to', mailboxes: 'mailboxes', choose: 'Choose', compare: 'Compare all plans', planCondition: 'Account creation is free. Custom-domain activation requires a verified domain and a paid plan.',
    pricingNote: 'Prices are shown in USD. The amount and currency at checkout apply; your bank may charge conversion fees.',
    mezaLabel: 'Email and AI', mezaHeading: 'Email, AI and your work.', mezaDescription: 'Read, draft and follow up with Meza.', mezaDomain: 'Professional company email address at your domain.', mezaDelivery: 'SPF and DKIM setup for your domain.', mezaFollowup: 'Follow-up suggestions and conversation insights.', mezaExplore: 'Explore business email', learnMore: 'Learn more', trustHeading: 'Migration, delivery and storage',
    migrationTitle: 'Migration', migrationBody: 'Guided mailbox migration and DNS setup. Timing depends on your provider and mail volume.',
    deliveryTitle: 'Delivery', deliveryBody: 'Check SPF, DKIM, DMARC and estimated domain and IP signals. Recipient providers decide inbox placement.',
    storageTitle: 'Storage', storageBody: 'Supported plans can connect S3 or SFTP storage; availability and setup vary.',
    supportTitle: 'Support', supportBody: 'Migration and setup support: hello@venmail.io.',
    suggestion: 'View in English',
  },
  'en-IN': {
    lang: 'en-IN', marketLabel: 'Language and region', headline: 'Business email for your team.',
    accent: 'From first message to follow-up.',
    description: 'Professional custom domain email for your company, with AI-assisted replies and follow-ups.',
    demo: 'Launch demo', plans: 'View plans', signup: 'Create account', personalSignup: 'Get a free @venia.cloud email (offer ends Jan 12, 2027)',
    pricingHeading: 'More possibilities. Less cost.', perMonth: '/month', upTo: 'Up to', mailboxes: 'mailboxes', choose: 'Choose', compare: 'Compare all plans', planCondition: 'Account creation is free. Custom-domain activation requires a verified domain and a paid plan.',
    pricingNote: 'Prices are shown in USD. The amount and currency at checkout apply; your bank may charge conversion fees.',
    mezaLabel: 'Email and AI', mezaHeading: 'Email, AI and your work.', mezaDescription: 'Read, draft and follow up with Meza.', mezaDomain: 'Professional company email address at your domain.', mezaDelivery: 'SPF and DKIM setup for your domain.', mezaFollowup: 'Follow-up suggestions and conversation insights.', mezaExplore: 'Explore business email', learnMore: 'Learn more', trustHeading: 'Migration, delivery and storage',
    migrationTitle: 'Migration', migrationBody: 'Guided mailbox migration and DNS setup. Timing depends on your provider and mail volume.',
    deliveryTitle: 'Delivery', deliveryBody: 'Check SPF, DKIM, DMARC and estimated domain and IP signals. Recipient providers decide inbox placement.',
    storageTitle: 'Storage', storageBody: 'Supported plans can connect S3 or SFTP storage; availability and setup vary.',
    supportTitle: 'Support', supportBody: 'Migration and setup support: hello@venmail.io.',
    suggestion: 'View for India',
  },
  'hi-IN': {
    lang: 'hi-IN', marketLabel: 'भाषा और क्षेत्र', headline: 'आपकी टीम के लिए व्यावसायिक ईमेल।',
    accent: 'पहले संदेश से फ़ॉलो-अप तक।',
    description: 'अपने डोमेन पर पेशेवर कंपनी ईमेल, जवाब और फ़ॉलो-अप में AI की मदद के साथ।',
    demo: 'डेमो लॉन्च करें', plans: 'प्लान देखें', signup: 'खाता बनाएँ', personalSignup: 'मुफ़्त @venia.cloud ईमेल पाएँ (पेशकश समाप्त 12 जनवरी 2027)',
    pricingHeading: 'अधिक संभावनाएँ। कम लागत।', perMonth: '/माह', upTo: 'अधिकतम', mailboxes: 'मेलबॉक्स', choose: 'चुनें', compare: 'सभी प्लान की तुलना करें', planCondition: 'खाता बनाना निःशुल्क है। कस्टम डोमेन के लिए सत्यापित डोमेन और भुगतान वाला प्लान आवश्यक है।',
    pricingNote: 'कीमतें USD में दिखाई गई हैं। चेकआउट पर दिखाई गई राशि और मुद्रा लागू होगी; आपका बैंक रूपांतरण शुल्क ले सकता है।',
    mezaLabel: 'ईमेल और AI', mezaHeading: 'ईमेल, AI और आपका काम।', mezaDescription: 'Meza की मदद से पढ़ें, ड्राफ़्ट लिखें और फ़ॉलो-अप करें।', mezaDomain: 'आपके डोमेन पर पेशेवर कंपनी ईमेल पता।', mezaDelivery: 'आपके डोमेन के लिए SPF और DKIM सेटअप।', mezaFollowup: 'फ़ॉलो-अप सुझाव और बातचीत की जानकारी।', mezaExplore: 'व्यावसायिक ईमेल देखें', learnMore: 'अधिक जानें', trustHeading: 'माइग्रेशन, डिलीवरी और स्टोरेज',
    migrationTitle: 'माइग्रेशन', migrationBody: 'मेलबॉक्स माइग्रेशन और DNS सेटअप में मार्गदर्शन। समय आपके प्रदाता और मेल की मात्रा पर निर्भर करता है।',
    deliveryTitle: 'डिलीवरी', deliveryBody: 'SPF, DKIM, DMARC और डोमेन व IP के अनुमानित संकेत जाँचें। इनबॉक्स प्लेसमेंट का निर्णय प्राप्तकर्ता का प्रदाता करता है।',
    storageTitle: 'स्टोरेज', storageBody: 'समर्थित प्लान में S3 या SFTP स्टोरेज जोड़ा जा सकता है; उपलब्धता और सेटअप अलग हो सकते हैं।',
    supportTitle: 'सहायता', supportBody: 'माइग्रेशन और सेटअप सहायता: hello@venmail.io।',
    suggestion: 'हिन्दी में देखें',
  },
  'pt-BR': {
    lang: 'pt-BR', marketLabel: 'Idioma e região', headline: 'E-mail profissional para sua equipe.',
    accent: 'Da primeira mensagem ao acompanhamento.',
    description: 'E-mail profissional com domínio próprio da sua empresa, com ajuda de IA para respostas e acompanhamentos.',
    demo: 'Abrir demonstração', plans: 'Ver planos', signup: 'Criar conta', personalSignup: 'Tenha um e-mail @venia.cloud grátis (oferta termina 12 de janeiro de 2027)',
    pricingHeading: 'Mais possibilidades. Menos custo.', perMonth: '/mês', upTo: 'Até', mailboxes: 'caixas de e-mail', choose: 'Escolher', compare: 'Comparar planos', planCondition: 'A criação da conta é gratuita. Para ativar um domínio personalizado, é necessário verificar o domínio e contratar um plano pago.',
    pricingNote: 'Os preços são exibidos em USD. Valem o valor e a moeda do checkout; seu banco pode cobrar pela conversão.',
    mezaLabel: 'E-mail e IA', mezaHeading: 'E-mail, IA e seu trabalho.', mezaDescription: 'Leia, redija e acompanhe conversas com o Meza.', mezaDomain: 'Endereço de e-mail profissional da empresa no seu domínio.', mezaDelivery: 'Configuração de SPF e DKIM para seu domínio.', mezaFollowup: 'Sugestões de acompanhamento e informações sobre conversas.', mezaExplore: 'Conheça o e-mail profissional', learnMore: 'Saiba mais', trustHeading: 'Migração, entrega e armazenamento',
    migrationTitle: 'Migração', migrationBody: 'Orientação para migrar caixas de e-mail e configurar o DNS. O prazo depende do provedor e do volume de mensagens.',
    deliveryTitle: 'Entrega', deliveryBody: 'Confira SPF, DKIM, DMARC e sinais estimados de domínio e IP. O provedor destinatário decide a classificação na caixa de entrada.',
    storageTitle: 'Armazenamento', storageBody: 'Planos compatíveis podem conectar armazenamento S3 ou SFTP; a disponibilidade e a configuração variam.',
    supportTitle: 'Suporte', supportBody: 'Suporte para migração e configuração: hello@venmail.io.',
    suggestion: 'Ver em português (Brasil)',
  },
});

export function validHomeLocale(value) {
  return typeof value === 'string' && Object.hasOwn(homeLocale, value) ? value : null;
}

export function suggestHomeLocale(languages) {
  if (!Array.isArray(languages)) return null;
  const language = languages.find(value => typeof value === 'string' && value.trim());
  if (!language) return null;
  const tag = language.toLowerCase();
  if (tag === 'pt-br') return 'pt-BR';
  if (tag === 'hi' || tag.startsWith('hi-')) return 'hi-IN';
  if (tag === 'en-in') return 'en-IN';
  return null;
}

export const LOCALE_STORAGE_KEY = 'venmail.home.market-language';

export function useLocale() {
  const [locale, setLocaleState] = useState(() => {
    let saved = null;
    try { saved = validHomeLocale(localStorage.getItem(LOCALE_STORAGE_KEY)); } catch { /* Storage is optional. */ }
    return saved || suggestHomeLocale(Array.from(navigator.languages || [navigator.language])) || 'en';
  });

  useEffect(() => {
    try { localStorage.setItem(LOCALE_STORAGE_KEY, locale); } catch { /* Preference lasts for this visit. */ }
  }, [locale]);

  const setLocale = (next) => {
    const selected = validHomeLocale(next);
    if (selected) setLocaleState(selected);
  };

  return { locale, setLocale, copy: homeLocale[locale] };
}
