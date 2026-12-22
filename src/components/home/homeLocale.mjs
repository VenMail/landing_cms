import { useEffect, useState } from 'react';

export const homeLocale = Object.freeze({
  en: {
    lang: 'en', marketLabel: 'Language and region', headline: 'Mail and more.',
    accent: 'Work better.',
    description: 'Business email for humans and AI agents — you@yourteam.com, from first message to follow-up.',
    audienceLabel: 'For growth-focused founders', heroProof: 'Powering 8,000+ email accounts · Business $20/mo for up to 30 mailboxes',
    demo: 'Launch demo', plans: 'View plans', signup: 'Create account', personalSignup: 'Get a free email for your agent @venia.cloud (offer ends Jan 12, 2027)', copyAgentPrompt: 'Copy agent prompt', agentPromptCopied: 'Agent prompt copied', dismissOffer: 'Dismiss offer',
    pricingHeading: 'More possibilities. Less cost.', pricingSubheading: 'Plans start at $1 per mailbox — $5/month for 5 mailboxes, $20/month for 30, then $1/month for each extra, less 10% per block of 50 additional mailboxes.', perMonth: '/month', mailboxesIncluded: 'mailboxes included', choose: 'Choose', compare: 'Compare all plans', planCondition: 'Account creation is free. Custom-domain activation requires a verified domain and a paid plan.',
    pricingNote: 'Prices are shown in USD. The amount and currency at checkout apply; your bank may charge conversion fees.',
    growthHeading: 'Growing past 30 mailboxes?', growthFormula: 'Business includes 30 mailboxes for $20/month. Each additional mailbox starts at $1/month, dropping 10% for every block of 50 additional mailboxes down to $0.50, and adds 5 GB of pooled storage. That is $40/month at 50 mailboxes, $88 at 100, and $169 at 200.', growthIncluded: 'included', growthAdditional: 'additional', growthPerMailbox: 'per mailbox', growthPooled: 'GB pooled storage', growthEnterprise: 'Larger organizations that need custom terms can talk to our team', growthMoreHeading: 'Need more than 200 mailboxes?', growthMoreBody: '200 mailboxes is $169/month on Business. For larger teams, talk to us about volume pricing, migration and custom terms.', growthTalk: 'Talk to us',
    mezaLabel: 'Email and AI', mezaHeading: 'Email, AI and your work.', mezaDescription: 'Read, draft and follow up with Meza.', mezaDomain: 'Professional company email address at your domain.', mezaDelivery: 'SPF and DKIM setup for your domain.', mezaFollowup: 'Follow-up suggestions and conversation insights.', mezaExplore: 'Explore business email', learnMore: 'Learn more', trustHeading: 'Migration, delivery and storage',
    migrationTitle: 'Migration', migrationBody: 'Guided mailbox migration and DNS setup. Timing depends on your provider and mail volume.',
    deliveryTitle: 'Delivery', deliveryBody: 'Check SPF, DKIM, DMARC and estimated domain and IP signals. Recipient providers decide inbox placement.',
    storageTitle: 'Storage', storageBody: 'Supported plans can connect S3 or SFTP storage; availability and setup vary.',
    supportTitle: 'Support', supportBody: 'Migration and setup support: hello@venmail.io.',
    suggestion: 'View in English',
  },
  'en-IN': {
    lang: 'en-IN', marketLabel: 'Language and region', headline: 'Mail and more.',
    accent: 'Work better.',
    description: 'Business email for humans and AI agents — you@yourteam.com, from first message to follow-up.',
    audienceLabel: 'For growth-focused founders', heroProof: 'Powering 8,000+ email accounts · Business $20/mo for up to 30 mailboxes',
    demo: 'Launch demo', plans: 'View plans', signup: 'Create account', personalSignup: 'Get a free email for your agent @venia.cloud (offer ends Jan 12, 2027)', copyAgentPrompt: 'Copy agent prompt', agentPromptCopied: 'Agent prompt copied', dismissOffer: 'Dismiss offer',
    pricingHeading: 'More possibilities. Less cost.', pricingSubheading: 'Plans start at $1 per mailbox — $5/month for 5 mailboxes, $20/month for 30, then $1/month for each extra, less 10% per block of 50 additional mailboxes.', perMonth: '/month', mailboxesIncluded: 'mailboxes included', choose: 'Choose', compare: 'Compare all plans', planCondition: 'Account creation is free. Custom-domain activation requires a verified domain and a paid plan.',
    pricingNote: 'Prices are shown in USD. The amount and currency at checkout apply; your bank may charge conversion fees.',
    growthHeading: 'Growing past 30 mailboxes?', growthFormula: 'Business includes 30 mailboxes for $20/month. Each additional mailbox starts at $1/month, dropping 10% for every block of 50 additional mailboxes down to $0.50, and adds 5 GB of pooled storage. That is $40/month at 50 mailboxes, $88 at 100, and $169 at 200.', growthIncluded: 'included', growthAdditional: 'additional', growthPerMailbox: 'per mailbox', growthPooled: 'GB pooled storage', growthEnterprise: 'Larger organizations that need custom terms can talk to our team', growthMoreHeading: 'Need more than 200 mailboxes?', growthMoreBody: '200 mailboxes is $169/month on Business. For larger teams, talk to us about volume pricing, migration and custom terms.', growthTalk: 'Talk to us',
    mezaLabel: 'Email and AI', mezaHeading: 'Email, AI and your work.', mezaDescription: 'Read, draft and follow up with Meza.', mezaDomain: 'Professional company email address at your domain.', mezaDelivery: 'SPF and DKIM setup for your domain.', mezaFollowup: 'Follow-up suggestions and conversation insights.', mezaExplore: 'Explore business email', learnMore: 'Learn more', trustHeading: 'Migration, delivery and storage',
    migrationTitle: 'Migration', migrationBody: 'Guided mailbox migration and DNS setup. Timing depends on your provider and mail volume.',
    deliveryTitle: 'Delivery', deliveryBody: 'Check SPF, DKIM, DMARC and estimated domain and IP signals. Recipient providers decide inbox placement.',
    storageTitle: 'Storage', storageBody: 'Supported plans can connect S3 or SFTP storage; availability and setup vary.',
    supportTitle: 'Support', supportBody: 'Migration and setup support: hello@venmail.io.',
    suggestion: 'View for India',
  },
  'hi-IN': {
    lang: 'hi-IN', marketLabel: 'भाषा और क्षेत्र', headline: 'मेल और भी बहुत कुछ।',
    accent: 'बेहतर काम करें।',
    description: 'मनुष्यों और AI एजेंटों के लिए व्यावसायिक ईमेल — you@yourteam.com, पहले संदेश से फ़ॉलो-अप तक।',
    audienceLabel: 'विकास-केंद्रित संस्थापकों के लिए', heroProof: '8,000+ ईमेल खाते संचालित · Business $20/माह में 30 मेलबॉक्स तक',
    demo: 'डेमो लॉन्च करें', plans: 'प्लान देखें', signup: 'खाता बनाएँ', personalSignup: 'अपने एजेंट के लिए मुफ़्त @venia.cloud ईमेल पाएँ (पेशकश समाप्त 12 जनवरी 2027)', copyAgentPrompt: 'एजेंट प्रॉम्प्ट कॉपी करें', agentPromptCopied: 'एजेंट प्रॉम्प्ट कॉपी किया गया', dismissOffer: 'ऑफ़र बंद करें',
    pricingHeading: 'अधिक संभावनाएँ। कम लागत।', pricingSubheading: 'योजनाएँ $1 प्रति मेलबॉक्स से शुरू होती हैं — 5 मेलबॉक्स के लिए $5/माह, 30 के लिए $20/माह, फिर हर अतिरिक्त के लिए $1/माह, हर 50 अतिरिक्त मेलबॉक्स के ब्लॉक पर 10% कम।', perMonth: '/माह', mailboxesIncluded: 'मेलबॉक्स शामिल', choose: 'चुनें', compare: 'सभी प्लान की तुलना करें', planCondition: 'खाता बनाना निःशुल्क है। कस्टम डोमेन के लिए सत्यापित डोमेन और भुगतान वाला प्लान आवश्यक है।',
    pricingNote: 'कीमतें USD में दिखाई गई हैं। चेकआउट पर दिखाई गई राशि और मुद्रा लागू होगी; आपका बैंक रूपांतरण शुल्क ले सकता है।',
    growthHeading: '30 मेलबॉक्स से आगे बढ़ रहे हैं?', growthFormula: 'Business में $20/माह में 30 मेलबॉक्स शामिल हैं। हर अतिरिक्त मेलबॉक्स $1/माह से शुरू होता है, हर 50 अतिरिक्त मेलबॉक्स के ब्लॉक पर 10% कम होकर $0.50 तक जाता है, और 5 GB पूल्ड स्टोरेज जोड़ता है। यानी 50 मेलबॉक्स पर $40/माह, 100 पर $88, और 200 पर $169।', growthIncluded: 'शामिल', growthAdditional: 'अतिरिक्त', growthPerMailbox: 'प्रति मेलबॉक्स', growthPooled: 'GB पूल्ड स्टोरेज', growthEnterprise: 'कस्टम शर्तें चाहने वाले बड़े संगठन हमारी टीम से बात कर सकते हैं', growthMoreHeading: '200 से अधिक मेलबॉक्स चाहिए?', growthMoreBody: 'Business पर 200 मेलबॉक्स $169/माह हैं। बड़ी टीमों के लिए, वॉल्यूम प्राइसिंग, माइग्रेशन और कस्टम शर्तों के बारे में हमसे बात करें।', growthTalk: 'हमसे बात करें',
    mezaLabel: 'ईमेल और AI', mezaHeading: 'ईमेल, AI और आपका काम।', mezaDescription: 'Meza की मदद से पढ़ें, ड्राफ़्ट लिखें और फ़ॉलो-अप करें।', mezaDomain: 'आपके डोमेन पर पेशेवर कंपनी ईमेल पता।', mezaDelivery: 'आपके डोमेन के लिए SPF और DKIM सेटअप।', mezaFollowup: 'फ़ॉलो-अप सुझाव और बातचीत की जानकारी।', mezaExplore: 'व्यावसायिक ईमेल देखें', learnMore: 'अधिक जानें', trustHeading: 'माइग्रेशन, डिलीवरी और स्टोरेज',
    migrationTitle: 'माइग्रेशन', migrationBody: 'मेलबॉक्स माइग्रेशन और DNS सेटअप में मार्गदर्शन। समय आपके प्रदाता और मेल की मात्रा पर निर्भर करता है।',
    deliveryTitle: 'डिलीवरी', deliveryBody: 'SPF, DKIM, DMARC और डोमेन व IP के अनुमानित संकेत जाँचें। इनबॉक्स प्लेसमेंट का निर्णय प्राप्तकर्ता का प्रदाता करता है।',
    storageTitle: 'स्टोरेज', storageBody: 'समर्थित प्लान में S3 या SFTP स्टोरेज जोड़ा जा सकता है; उपलब्धता और सेटअप अलग हो सकते हैं।',
    supportTitle: 'सहायता', supportBody: 'माइग्रेशन और सेटअप सहायता: hello@venmail.io।',
    suggestion: 'हिन्दी में देखें',
  },
  'pt-BR': {
    lang: 'pt-BR', marketLabel: 'Idioma e região', headline: 'E-mail e muito mais.',
    accent: 'Trabalhe melhor.',
    description: 'E-mail empresarial para humanos e agentes de IA — you@yourteam.com, da primeira mensagem ao acompanhamento.',
    audienceLabel: 'Para fundadores focados em crescimento', heroProof: 'Mais de 8.000 contas de e-mail · Business $20/mês para até 30 caixas de correio',
    demo: 'Abrir demonstração', plans: 'Ver planos', signup: 'Criar conta', personalSignup: 'Tenha um e-mail @venia.cloud grátis para o seu agente (oferta termina 12 de janeiro de 2027)', copyAgentPrompt: 'Copiar prompt do agente', agentPromptCopied: 'Prompt do agente copiado', dismissOffer: 'Dispensar oferta',
    pricingHeading: 'Mais possibilidades. Menos custo.', pricingSubheading: 'Planos a partir de $1 por caixa de correio — $5/mês para 5 caixas, $20/mês para 30, depois $1/mês por caixa adicional, com 10% menos a cada bloco de 50 caixas adicionais.', perMonth: '/mês', mailboxesIncluded: 'caixas de e-mail incluídas', choose: 'Escolher', compare: 'Comparar planos', planCondition: 'A criação da conta é gratuita. Para ativar um domínio personalizado, é necessário verificar o domínio e contratar um plano pago.',
    pricingNote: 'Os preços são exibidos em USD. Valem o valor e a moeda do checkout; seu banco pode cobrar pela conversão.',
    growthHeading: 'Passando de 30 caixas de correio?', growthFormula: 'O Business inclui 30 caixas por $20/mês. Cada caixa adicional começa em $1/mês, caindo 10% a cada bloco de 50 caixas adicionais até $0,50, e adiciona 5 GB de armazenamento compartilhado. Isso dá $40/mês com 50 caixas, $88 com 100 e $169 com 200.', growthIncluded: 'incluídas', growthAdditional: 'adicionais', growthPerMailbox: 'por caixa', growthPooled: 'GB de armazenamento compartilhado', growthEnterprise: 'Organizações maiores que precisam de condições personalizadas podem falar com nossa equipe', growthMoreHeading: 'Precisa de mais de 200 caixas?', growthMoreBody: '200 caixas custam $169/mês no Business. Para equipes maiores, fale conosco sobre preços por volume, migração e condições personalizadas.', growthTalk: 'Fale conosco',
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
