// Post-build prerender (batch 1, 2026-12-13).
// Injects static crawlable content inside #root of dist/index.html
// (React createRoot replaces it on mount) and generates per-locale
// copies dist/{zh,es,fr,de,ja}/index.html with localized lang/title/
// meta/OG, canonical + hreflang alternates, absolute asset URLs, and
// FAQPage JSON-LD generated from src/faq-data.js (single source).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { FAQ_ITEMS } from '../src/faq-data.js'
import { AI_RATE, COUNTRIES, COMPARISON } from '../src/pricing-config.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const SITE = 'https://voxcall.net'

const LOCALES = [
  { code: 'en', path: '/', dir: null, lang: 'en' },
  { code: 'zh-CN', path: '/zh/', dir: 'zh', lang: 'zh-CN' },
  { code: 'es', path: '/es/', dir: 'es', lang: 'es' },
  { code: 'fr', path: '/fr/', dir: 'fr', lang: 'fr' },
  { code: 'de', path: '/de/', dir: 'de', lang: 'de' },
  { code: 'ja', path: '/ja/', dir: 'ja', lang: 'ja' },
]

const COPY = {
  en: {
    title: 'Voxcall | AI Outbound for Finance & Gaming',
    desc: 'Voxcall: AI outbound calling for finance & gaming. Real multi-turn conversations in Bengali, Tagalog, Vietnamese, Spanish and more, emerging-market lines pre-connected, AI at $0.03/min.',
    h1: "The industries others won't take. The languages others can't call. AI outbound, done right.",
    hero: 'Real multi-turn conversations, not recordings; emerging-market lines pre-connected; AI at $0.03 per minute — roughly a third to a fifth of the typical Retell/Vapi all-in price. Finance and gaming, 30 languages supported, 7 in production.',
    sections: [
      ['Live demo', 'Talk to a production-style agent right now in your browser, no sign-up: finance collections and game invites in Chinese, English and Spanish. Interrupt it, go silent, change the subject.'],
      ['Products', 'AI outbound agents, realtime voice, smart call centre, mediation and voice analytics — start with the business job, not the technology.'],
      ['Use cases', 'Customer activation and reactivation, payment reminders, loan servicing, dispute mediation and player invites for finance and gaming teams.'],
      ['Deployment', 'Managed SaaS, dedicated tenant, or private deployment inside your approved infrastructure. One API key connects Voxcall to your systems and AI assistants.'],
    ],
    pricingH: 'Pricing',
    proofH: 'Voxcall in numbers',
    faqH: 'Frequently asked questions',
    contactH: 'Contact',
  },
  'zh-CN': {
    title: 'Voxcall | 金融与游戏 AI 外呼',
    desc: 'Voxcall：为金融与游戏打造的 AI 外呼。孟加拉语、他加禄语、越南语、西班牙语等多轮真对话，新兴市场线路预接通，AI 费 $0.03/分钟。',
    h1: '别人不接的行业，别人打不了的语言——AI 外呼，我们专做。',
    hero: '多轮真对话、非录播；新兴市场线路预接通，AI 费 $0.03/分钟，约为 Retell/Vapi 典型全包价的 1/3 到 1/5。金融与游戏，30 种语言可支持、7 种已生产交付。',
    sections: [
      ['实时演示', '无需注册，直接在浏览器里和生产级智能体对话：中文、英文、西班牙语的金融催收与游戏邀约。可以打断它、保持沉默、换话题。'],
      ['产品', 'AI 外呼智能体、实时语音、智能呼叫中心、调解与语音分析——从业务目标出发，而不是从技术出发。'],
      ['应用场景', '为金融与游戏团队提供客户激活与召回、还款提醒、贷款服务、纠纷调解和玩家邀约。'],
      ['部署方式', '托管 SaaS、专属租户，或在你批准的基础设施内私有化部署。一个 API Key 即可把 Voxcall 接到你的系统和 AI 助手上。'],
    ],
    pricingH: '定价',
    proofH: 'Voxcall 数字一览',
    faqH: '常见问题',
    contactH: '联系我们',
  },
  es: {
    title: 'Voxcall | Llamadas salientes con IA para finanzas y gaming',
    desc: 'Voxcall: llamadas salientes con IA para finanzas y gaming. Conversaciones reales de varios turnos en bengalí, tagalo, vietnamita, español y más, líneas de mercados emergentes preconectadas, IA a $0.03/min.',
    h1: 'Las industrias que otros no aceptan. Los idiomas que otros no pueden llamar.',
    hero: 'Llamadas salientes con IA, bien hechas: conversaciones reales de varios turnos, no grabaciones; líneas de mercados emergentes preconectadas; IA a $0.03 por minuto. Finanzas y gaming, 30 idiomas compatibles, 7 en producción.',
    sections: [
      ['Demo en vivo', 'Habla ahora con un agente de nivel producción en tu navegador, sin registro: cobranza financiera e invitaciones de juego en chino, inglés y español.'],
      ['Productos', 'Agentes salientes con IA, voz en tiempo real, centro de llamadas inteligente, mediación y analítica de voz.'],
      ['Casos de uso', 'Activación y reactivación de clientes, recordatorios de pago, gestión de préstamos, mediación de disputas e invitaciones de jugadores.'],
      ['Despliegue', 'SaaS gestionado, tenant dedicado o despliegue privado en tu infraestructura aprobada. Una clave API conecta Voxcall con tus sistemas y asistentes de IA.'],
    ],
    pricingH: 'Precios', proofH: 'Voxcall en cifras', faqH: 'Preguntas frecuentes', contactH: 'Contacto',
  },
  fr: {
    title: 'Voxcall | Appels sortants IA pour la finance & le gaming',
    desc: 'Voxcall : appels sortants IA pour la finance et le gaming. De vraies conversations multi-tours en bengali, tagalog, vietnamien, espagnol et plus, lignes des marchés émergents pré-connectées, IA à 0,03 $/min.',
    h1: 'Les secteurs que les autres refusent. Les langues que les autres ne peuvent pas appeler.',
    hero: 'Les appels sortants IA, bien faits : de vraies conversations multi-tours, pas des enregistrements ; lignes des marchés émergents pré-connectées ; IA à 0,03 $ la minute. Finance et gaming, 30 langues prises en charge, 7 en production.',
    sections: [
      ['Démo en direct', 'Parlez dès maintenant à un agent de niveau production dans votre navigateur, sans inscription : recouvrement financier et invitations de jeu en chinois, anglais et espagnol.'],
      ['Produits', 'Agents sortants IA, voix en temps réel, centre d’appels intelligent, médiation et analyse vocale.'],
      ['Cas d’usage', 'Activation et réactivation de clients, rappels de paiement, gestion de prêts, médiation des litiges et invitations de joueurs.'],
      ['Déploiement', 'SaaS géré, tenant dédié ou déploiement privé dans votre infrastructure approuvée. Une clé API connecte Voxcall à vos systèmes et assistants IA.'],
    ],
    pricingH: 'Tarifs', proofH: 'Voxcall en chiffres', faqH: 'Questions fréquentes', contactH: 'Contact',
  },
  de: {
    title: 'Voxcall | KI-Outbound für Finance & Gaming',
    desc: 'Voxcall: KI-Outbound-Anrufe für Finance und Gaming. Echte mehrstufige Gespräche auf Bengalisch, Tagalog, Vietnamesisch, Spanisch und mehr, Leitungen in Schwellenmärkten vorangeschlossen, KI für $0.03/Min.',
    h1: 'Die Branchen, die andere nicht nehmen. Die Sprachen, die andere nicht anrufen können.',
    hero: 'KI-Outbound, richtig gemacht: echte mehrstufige Gespräche statt Aufzeichnungen; Leitungen in Schwellenmärkten vorangeschlossen; KI für $0.03 pro Minute. Finance und Gaming, 30 Sprachen unterstützt, 7 in Produktion.',
    sections: [
      ['Live-Demo', 'Sprechen Sie jetzt im Browser mit einem Agenten auf Produktionsniveau, ohne Anmeldung: Finance-Inkasso und Spiel-Einladungen auf Chinesisch, Englisch und Spanisch.'],
      ['Produkte', 'KI-Outbound-Agenten, Echtzeit-Sprache, intelligentes Callcenter, Mediation und Voice Analytics.'],
      ['Anwendungsfälle', 'Kundenaktivierung und -rückgewinnung, Zahlungserinnerungen, Kreditbetreuung, Streitbeilegung und Spieler-Einladungen.'],
      ['Bereitstellung', 'Managed SaaS, dedizierter Tenant oder private Bereitstellung in Ihrer genehmigten Infrastruktur. Ein API-Schlüssel verbindet Voxcall mit Ihren Systemen und KI-Assistenten.'],
    ],
    pricingH: 'Preise', proofH: 'Voxcall in Zahlen', faqH: 'Häufige Fragen', contactH: 'Kontakt',
  },
  ja: {
    title: 'Voxcall | 金融＆ゲーミング向けAIアウトバウンド',
    desc: 'Voxcall：金融とゲーミングのためのAIアウトバウンドコール。ベンガル語、タガログ語、ベトナム語、スペイン語などで本物のマルチターン会話、新興市場の回線は接続済み、AI料金は1分$0.03。',
    h1: '他社が受けない業界。他社が架けられない言語。AIアウトバウンドは私たちに。',
    hero: '録音再生ではなく、本物のマルチターン会話。新興市場の回線は接続済み、AI料金は1分$0.03。金融とゲーミング、30言語対応、7言語が本番運用中。',
    sections: [
      ['ライブデモ', '登録不要で、ブラウザから本番レベルのエージェントと今すぐ会話できます：中国語・英語・スペイン語の金融回収とゲーム招待。'],
      ['製品', 'AIアウトバウンドエージェント、リアルタイム音声、スマートコールセンター、調停、音声分析。'],
      ['活用例', '顧客のアクティベーションと再活性化、支払いリマインダー、ローン管理、紛争の調停、プレイヤー招待。'],
      ['導入方式', 'マネージドSaaS、専用テナント、または承認済みインフラ内へのプライベート導入。APIキー1つでVoxcallを自社システムとAIアシスタントに接続できます。'],
    ],
    pricingH: '料金', proofH: '数字で見るVoxcall', faqH: 'よくある質問', contactH: 'お問い合わせ',
  },
}

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function pricingSummary(code) {
  const fmt = v => `$${Number(v.toFixed(3))}`
  const rates = COUNTRIES.map(c => ({ ...c, allIn: AI_RATE + c.lineRate }))
  if (code === 'zh-CN') {
    const names = { BD: '孟加拉', PH: '菲律宾', VN: '越南', MX: '墨西哥', BR: '巴西' }
    const list = rates.map(c => `${names[c.code]}全包 ${fmt(c.allIn)}/分钟（线路 ${fmt(c.lineRate)}）`).join('、')
    return `AI 费 $${AI_RATE.toFixed(2)}/分钟（SaaS 公开价），线路费按市场另计。${list}。例如孟加拉每月 10,000 分钟约 $500。对比：Retell 典型全包价 $${COMPARISON.allInLow}–$${COMPARISON.allInHigh}/分钟，且不含新兴市场线路（${COMPARISON.note}）。`
  }
  const list = rates.map(c => `${c.name} ${fmt(c.allIn)}/min all-in (line ${fmt(c.lineRate)})`).join(', ')
  return `AI time is $${AI_RATE.toFixed(2)} per minute (public SaaS pricing); telephony is billed per market on top. All-in rates: ${list}. For example 10,000 minutes a month in Bangladesh is about $500. For comparison, Retell typical all-in pricing runs $${COMPARISON.allInLow}–$${COMPARISON.allInHigh} per minute with emerging-market lines not included (${COMPARISON.note}).`
}

function proofSummary(code) {
  if (code === 'zh-CN') return '5 个国家线路预接通；7 种生产语言（30 种可支持）；每通 10–20 轮真对话；本页可直接实时演示、无需注册；AI 费 $0.03/分钟公开定价。'
  return '5 countries with pre-connected lines; 7 production languages (30 supported); 10–20 turns per real conversation; live demo on this page with no sign-up; AI at $0.03 per minute, public pricing.'
}

function faqFor(code) {
  const zh = code === 'zh-CN'
  return FAQ_ITEMS.map(i => ({ q: zh ? i.qZh : i.q, a: zh ? i.aZh : i.a }))
}

function staticBody(locale) {
  const c = COPY[locale.code]
  const faq = faqFor(locale.code)
  return [
    `<h1>${esc(c.h1)}</h1>`,
    `<p>${esc(c.hero)}</p>`,
    ...c.sections.map(([h, p]) => `<section><h2>${esc(h)}</h2><p>${esc(p)}</p></section>`),
    `<section><h2>${esc(c.pricingH)}</h2><p>${esc(pricingSummary(locale.code))}</p></section>`,
    `<section><h2>${esc(c.proofH)}</h2><p>${esc(proofSummary(locale.code))}</p></section>`,
    `<section><h2>${esc(c.faqH)}</h2>${faq.map(i => `<h3>${esc(i.q)}</h3><p>${esc(i.a)}</p>`).join('')}</section>`,
    `<section><h2>${esc(c.contactH)}</h2><p><a href="https://t.me/frankskd">Telegram</a> · <a href="https://wa.me/85298408659">WhatsApp</a> · <a href="mailto:frank@voxcall.net">frank@voxcall.net</a> · <a href="${SITE}/demo">Demo</a> · <a href="${SITE}/deployment.html">Private deployment</a></p></section>`,
  ].join('\n')
}

function faqJsonLd(locale) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqFor(locale.code).map(i => ({
      '@type': 'Question', name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  })
}

function hreflangLinks() {
  const links = LOCALES.map(l =>
    `<link rel="alternate" hreflang="${l.code}" href="${SITE}${l.path}">`)
  links.push(`<link rel="alternate" hreflang="x-default" href="${SITE}/">`)
  return links.join('\n    ')
}

const base = readFileSync(join(dist, 'index.html'), 'utf8')
if (!base.includes('<div id="root"></div>')) throw new Error('prerender: #root placeholder not found in dist/index.html')

for (const locale of LOCALES) {
  const c = COPY[locale.code]
  let html = base
  html = html.replace(/<html lang="[^"]*">/, `<html lang="${locale.lang}">`)
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(c.title)}</title>`)
  html = html.replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(c.desc)}$2`)
  html = html.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(c.title)}$2`)
  html = html.replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(c.desc)}$2`)
  html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${SITE}${locale.path}$2`)
  html = html.replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(c.title)}$2`)
  html = html.replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(c.desc)}$2`)
  // Canonical + hreflang + FAQ JSON-LD before </head>
  const headExtra = [
    `<link rel="canonical" href="${SITE}${locale.path}">`,
    hreflangLinks(),
    `<script type="application/ld+json">${faqJsonLd(locale)}</script>`,
  ].join('\n    ')
  html = html.replace('</head>', `    ${headExtra}\n  </head>`)
  // Static crawlable content inside #root (React replaces on mount)
  html = html.replace('<div id="root"></div>', `<div id="root">${staticBody(locale)}</div>`)
  if (locale.dir) {
    // Subdir pages must load assets from absolute paths.
    html = html.replaceAll('"./assets/', '"/assets/')
      .replaceAll('"./favicon', '"/favicon')
      .replaceAll('"./apple-touch-icon', '"/apple-touch-icon')
      .replaceAll('href="./privacy.html"', 'href="/privacy.html"')
      .replaceAll('href="./terms.html"', 'href="/terms.html"')
      .replaceAll('href="./deployment.html"', 'href="/deployment.html"')
    mkdirSync(join(dist, locale.dir), { recursive: true })
    writeFileSync(join(dist, locale.dir, 'index.html'), html)
  } else {
    writeFileSync(join(dist, 'index.html'), html)
  }
  console.log(`prerender: ${locale.path} (${html.length} bytes)`)
}
