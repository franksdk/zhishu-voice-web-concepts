// FAQ single source of truth (batch 1, 2026-12-13).
// Rendered by src/pricing.jsx (FaqSection) and injected as FAQPage
// JSON-LD + static HTML by scripts/prerender.mjs.
// English + Chinese bodies this batch; es/fr/de/ja fall back to English
// body copy (UI chrome is translated via dictionaries).
// NOTE FOR TESTER COPY REVIEW: answers marked REVIEW below need a
// wording pass before deployment; facts are as stated in the site plan.

export const FAQ_ITEMS = [
  {
    q: 'Are phone lines included, or do I bring my own carrier?',
    qZh: '包线路吗，还是要自己接运营商？',
    a: 'Lines are pre-connected for our core markets — Bangladesh, Philippines, Vietnam, Mexico and Brazil — so you can start calling without carrier contracts. If you already have SIP trunks, customer-provided SIP access is also supported.',
    aZh: '核心市场（孟加拉、菲律宾、越南、墨西哥、巴西）的线路已预接通，无需自己签运营商合同即可开打。如果你已有 SIP 中继，也支持自带线路接入。',
  },
  {
    q: 'How good is the Bengali (and other small-language) quality?',
    qZh: '孟加拉语等小语种效果怎么样？',
    a: 'Bengali, Tagalog, Vietnamese, Spanish and Portuguese are production languages for us, not roadmap items — scripts, voices and interruption handling are tuned per language. Judge for yourself with the live demo on this page, then run a small pilot on your own list before scaling.',
    aZh: '孟加拉语、他加禄语、越南语、西班牙语、葡萄牙语都是我们的生产语言，不是路线图项目——话术、音色和打断处理都按语言调校。先听本页的实时演示，再用你自己的名单小规模试点，然后再放量。',
  },
  {
    // REVIEW: connect-rate wording — no published benchmark agreed yet.
    q: 'What connect rate should I expect?',
    qZh: '接通率大概能到多少？',
    a: 'Connect rate depends on your list quality, market and calling window more than on the agent. We schedule inside local calling windows, retry unanswered numbers on a controlled cadence, and report connected / speaking / qualified separately so you can see exactly where calls drop. A pilot on your own numbers gives you the real baseline.',
    aZh: '接通率更多取决于名单质量、市场和拨打时段，而不是智能体本身。我们在当地合规时段内拨打、对未接通号码按受控节奏重拨，并把接通/开口/合格意向分开汇报，让你清楚看到每一步的损耗。用你自己的号码试点一次，就能拿到真实基线。',
  },
  {
    q: 'How long does it take to launch a first campaign?',
    qZh: '上线第一个活动要多久？',
    a: 'For a standard market and language, a pilot campaign can be configured, reviewed and dialing within days: we adapt the script to your offer, connect the line, run a small test batch, screen the recordings with you, then scale.',
    aZh: '标准市场和语言下，试点活动几天内即可配置、审核并开始拨打：我们按你的优惠改话术、接通线路、先跑一小批测试、和你一起筛查录音，然后放量。',
  },
  {
    // REVIEW: data-location specifics to confirm with tester.
    q: 'Where is my data stored?',
    qZh: '数据存放在哪里？',
    a: 'Call records, recordings and transcripts live in your Voxcall tenant and are only visible to your account. If your compliance rules require data to stay inside your own infrastructure, private deployment keeps the platform and records in your approved environment.',
    aZh: '通话记录、录音和转写存放在你的 Voxcall 租户内，仅你的账号可见。如果合规要求数据必须留在自有基础设施内，私有化部署可以把平台和记录都放在你批准的环境里。',
  },
  {
    q: 'Do you offer private deployment?',
    qZh: '支持私有化部署吗？',
    a: 'Yes. Beyond the managed SaaS, Voxcall can run as a dedicated tenant or fully inside your approved infrastructure, with the same voice capabilities. See the deployment guide linked from this page, or ask us for the private-deployment brief.',
    aZh: '支持。除了托管 SaaS，Voxcall 还可以以专属租户运行，或完全部署在你批准的基础设施内，语音能力一致。见本页链接的部署指南，或向我们索取私有化部署说明。',
  },
  {
    // REVIEW: competitor comparison wording.
    q: 'How is Voxcall different from Retell or Omnidim?',
    qZh: '和 Retell、Omnidim 有什么区别？',
    a: 'General-purpose voice platforms focus on mainstream industries and languages, and telephony for emerging markets is usually your problem. Voxcall is built for finance and gaming, ships small languages in production, and pre-connects lines in markets like Bangladesh and the Philippines. Pricing is public: $0.03 per AI minute plus per-market line pricing — see the calculator above.',
    aZh: '通用语音平台聚焦主流行业和语言，新兴市场的线路通常要你自己解决。Voxcall 专做金融与游戏，小语种已生产交付，孟加拉、菲律宾等市场线路预接通。价格公开：AI 费 $0.03/分钟加各市场线路价——见上方计算器。',
  },
  {
    q: 'How does pricing work?',
    qZh: '怎么收费？',
    a: 'AI time is $0.03 per minute on the SaaS plan. Telephony is billed per market on top. All-in rates: Bangladesh $0.05, Philippines $0.11, Vietnam $0.075, Mexico $0.04 and Brazil $0.05 per minute. Use the calculator above for your volume; managed and private-deployment plans are quoted per scope.',
    aZh: 'SaaS 方案 AI 费 $0.03/分钟，线路费按市场另计。全包价：孟加拉 $0.05、菲律宾 $0.11、越南 $0.075、墨西哥 $0.04、巴西 $0.05/分钟。用上方计算器按你的量测算；代运营与私有化方案按范围报价。',
  },
  {
    q: 'Which languages are supported?',
    qZh: '支持哪些语言？',
    a: '30 languages are supported, with 7 in production delivery today — including Bengali, Tagalog, Vietnamese, Spanish and Portuguese alongside English and Chinese. Tell us your market and we will confirm the exact language and voice options.',
    aZh: '支持 30 种语言，其中 7 种已生产交付——包括孟加拉语、他加禄语、越南语、西班牙语、葡萄牙语，以及英语和中文。告诉我们你的市场，我们确认具体的语言和音色选项。',
  },
  {
    q: 'Which industries do you serve?',
    qZh: '服务哪些行业？',
    a: 'Finance and gaming are our focus: customer activation and reactivation, payment reminders, loan servicing, dispute mediation and player invites. If your use case is outbound conversation in a hard language or a hard market, talk to us.',
    aZh: '我们专注金融与游戏：客户激活与召回、还款提醒、贷款服务、纠纷调解、玩家邀约。如果你的场景是小语种或难市场的外呼对话，欢迎聊聊。',
  },
  {
    q: 'Can a human take over a call?',
    qZh: '能转人工吗？',
    a: 'Yes. Scripts define handoff points — a confirmed intent, a complaint, a request the agent should not handle — and the call can be transferred or booked as a callback or human review task with the transcript attached.',
    aZh: '可以。话术里定义转接点——确认意向、投诉、智能体不应处理的要求——通话可转接，或生成回拨/人工复核任务并附上转写记录。',
  },
  {
    q: 'Do I get recordings and transcripts?',
    qZh: '有录音和转写吗？',
    a: 'Every campaign call keeps its recording, transcript, outcome and intent labels in your console, so your team can review difficult calls, screen intent quality and improve the next script version.',
    aZh: '每通活动电话的录音、转写、结果和意向标签都保留在你的控制台里，团队可以复盘难点通话、筛查意向质量、改进下一版话术。',
  },
  {
    // REVIEW: compliance wording.
    q: 'How do you handle do-not-call lists and calling windows?',
    qZh: '免打扰名单和拨打时段怎么处理？',
    a: 'Numbers that ask not to be called again are suppressed from future campaigns, and dialing is scheduled inside each market\u2019s accepted calling windows. You can also upload your own suppression lists before a campaign starts.',
    aZh: '明确要求不要再打的号码会被加入抑制名单、不再进入后续活动；拨打安排在各市场可接受的时段内。你也可以在活动开始前上传自己的抑制名单。',
  },
  {
    q: 'Is there an API? Can my AI assistant run campaigns?',
    qZh: '有 API 吗？我的 AI 助手能直接操控活动吗？',
    a: 'Yes — one API key connects Voxcall to your systems and to AI assistants such as Muse, so campaigns, scripts and results can be managed by conversation or by code. Events and outcomes are returned to your stack.',
    aZh: '有——一个 API Key 即可把 Voxcall 接到你的系统和 Muse 等 AI 助手上，活动、话术和结果都可以用对话或代码管理，事件和结果会回传到你的系统。',
  },
  {
    // REVIEW: pilot terms — commercial decision pending.
    q: 'What does a pilot look like?',
    qZh: '试点怎么合作？',
    a: 'Bring one call your team handles every day. We configure its objective, knowledge, voice and handoff points, run it on a small slice of your list, and review the recordings and numbers with you before any scale-up. Message us on Telegram or WhatsApp to set it up.',
    aZh: '带一个你们团队每天都在打的电话场景来。我们配置好目标、知识、音色和转接点，先在你名单的一小部分上跑，和你一起复盘录音和数据，再决定是否放量。通过 Telegram 或 WhatsApp 联系我们即可安排。',
  },
]
