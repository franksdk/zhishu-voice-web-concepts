export const platformModules = [
  {
    key: 'agent',
    goal: 'Run the conversation',
    title: 'Large-model AI Outbound Agent',
    copy: 'Run natural multi-turn calls around a campaign objective, customer context and approved business knowledge.',
    capabilities: ['Large-model multi-turn dialogue', 'Intent and objection recognition', 'Knowledge and scenario configuration', 'Personalised response generation', 'Prompt testing and evaluation']
  },
  {
    key: 'call-center',
    goal: 'Operate campaigns at scale',
    title: 'Intelligent Voice Call Centre',
    copy: 'Prepare, schedule and supervise outbound campaigns while every conversation stays connected to its next task.',
    capabilities: ['Batch campaigns and scheduling', 'Callbacks and unanswered-call retry', 'Live status and campaign monitoring', 'Regional voice lines and SIP access', 'Workflow and human handoff']
  },
  {
    key: 'mediation',
    goal: 'Guide structured cases',
    title: 'Multimodal Mediation Agent',
    copy: 'Guide structured audio or video conversations with case context, agreed workflows and a visible human review point.',
    capabilities: ['Audio and video interaction', 'Case context and document grounding', 'Mediation workflow guidance', 'Human review and escalation', 'API integration']
  },
  {
    key: 'voice',
    goal: 'Make voice feel natural',
    title: 'End-to-end Voice Dialogue',
    copy: 'Listen, reason and speak in one realtime stream, without forcing the caller through a rigid voice menu.',
    capabilities: ['Humanlike neural TTS', 'Streaming speech processing', 'Realtime interruption support', 'Pace, tone and clarification repair', 'Multiple voices and languages']
  },
  {
    key: 'analytics',
    goal: 'Turn calls into evidence',
    title: 'Large-model Voice Analytics',
    copy: 'Turn recordings and transcripts into structured evidence your team can review through the platform or API.',
    capabilities: ['Recordings and transcripts', 'Call records and outcome summaries', 'Conversation quality review', 'Reports and data export', 'API access and system integration']
  }
]

export const campaignOperations = [
  {
    key: 'prepare',
    title: 'Prepare the campaign.',
    copy: 'Load the contact task, choose an outbound agent and define the schedule, knowledge and call objective.',
    details: ['Contact and task import', 'Agent, knowledge and schedule setup', 'Campaign rules and call objective']
  },
  {
    key: 'converse',
    title: 'Hold the conversation.',
    copy: 'The agent listens, responds, handles interruptions and keeps the customer inside the same conversation context.',
    details: ['Realtime streaming dialogue', 'Intent, objection and emotion cues', 'Clarification and human handoff']
  },
  {
    key: 'complete',
    title: 'Complete the task.',
    copy: 'Save the agreed outcome, trigger the next action and keep the recording, transcript and summary together.',
    details: ['Structured outcome and next action', 'Recording, transcript and summary', 'Reports, exports and follow-up tasks']
  }
]

export const productLifecycle = [
  { verb: 'Configure', title: 'Define the call.', copy: 'Set the objective, knowledge, voice, conversation rules and handoff points.' },
  { verb: 'Call', title: 'Run the campaign.', copy: 'Start outbound tasks and respond to each caller in realtime.' },
  { verb: 'Analyse', title: 'Review the evidence.', copy: 'Inspect recordings, transcripts, outcomes and calls that need attention.' },
  { verb: 'Improve', title: 'Refine the agent.', copy: 'Use difficult calls to test the next prompt, knowledge or workflow version.' }
]

export const scenarios = [
  {
    key: 'acquisition',
    sector: 'Marketing campaigns',
    quote: 'I am interested, but I need to understand the offer first.',
    action: 'The agent explains the offer, answers questions, qualifies interest and records the agreed follow-up.',
    outcome: 'Qualified opportunity'
  },
  {
    key: 'service',
    sector: 'After-sales service',
    quote: 'Could you explain that another way?',
    action: 'The agent slows down, reframes the answer, checks understanding and keeps the follow-up inside the same call context.',
    outcome: 'Resolved request'
  },
  {
    key: 'collection',
    sector: 'Collection support',
    quote: 'I cannot make the full payment this month.',
    action: 'The agent confirms the case context, captures the customer situation and prepares a structured request for review.',
    outcome: 'Structured payment request'
  },
  {
    key: 'mediation',
    sector: 'Dispute mediation',
    quote: 'I disagree with the amount shown on the notice.',
    action: 'The agent retrieves the case context, records the disputed point and routes consequential decisions to a human reviewer.',
    outcome: 'Review-ready dispute'
  },
  {
    key: 'notifications',
    sector: 'Callbacks and notifications',
    quote: 'Yes, tomorrow afternoon works for me.',
    action: 'The agent confirms the appointment or notice, captures the response and schedules the agreed follow-up.',
    outcome: 'Confirmed callback'
  },
  {
    key: 'integrated',
    sector: 'Integrated programmes',
    quote: 'Can you continue in my language and confirm the next step?',
    action: 'The agent combines multilingual dialogue, business knowledge, telephony and system integration inside one programme.',
    outcome: 'Completed business task'
  }
]

export const governanceCapabilities = [
  'Human checkpoints for consequential decisions',
  'Versioned prompts, policies and review records',
  'Conversation recordings, transcripts and outcome history',
  'Sensitive-language and quality review workflows'
]

export const deploymentModes = [
  { name: 'API', copy: 'Embed voice and agent capabilities into an existing product.' },
  { name: 'SaaS', copy: 'Operate agents, calls and QA through a managed platform.' },
  { name: 'Dedicated cloud', copy: 'Use an isolated environment for enterprise workloads.' },
  { name: 'Private deployment', copy: 'Keep the platform within approved infrastructure boundaries.' }
]

export const productExtensions = [
  'Multimodal mediation agents',
  'Loan mediation solutions',
  'Asset portfolio analysis',
  'Regional voice lines and SIP access'
]

export const deliveryFacts = [
  { label: 'Integration', value: 'API access for products, workflows and post-call data' },
  { label: 'Telephony', value: 'Voxcall cloud lines or connection to a customer-provided SIP service' },
  { label: 'Operations', value: 'Campaign scheduling, live monitoring, callbacks and retry handling' },
  { label: 'Evidence', value: 'Recordings, transcripts, outcome summaries and analysis reports' }
]
