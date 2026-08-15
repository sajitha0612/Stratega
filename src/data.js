export const AGENTS = [
  {
    key: 'ceo',
    name: 'CEO',
    role: 'Strategy & Growth',
    emoji: '👔',
    color: '#22d3ee',
  },
  {
    key: 'cto',
    name: 'CTO',
    role: 'Technology & Execution',
    emoji: '💻',
    color: '#60a5fa',
  },
  {
    key: 'marketing',
    name: 'MARKETING',
    role: 'Market & Acquisition',
    emoji: '📈',
    color: '#a78bfa',
  },
  {
    key: 'investor',
    name: 'INVESTOR',
    role: 'ROI & Risk',
    emoji: '💰',
    color: '#fbbf24',
  },
  {
    key: 'customer',
    name: 'CUSTOMER',
    role: 'User & Retention',
    emoji: '👤',
    color: '#34d399',
  },
]

export const QUICK_DECISIONS = [
  'Hire 5 developers',
  'Increase marketing budget by ₹10L',
  'Expand to a new market',
]

const DEFAULT_SCENARIO = {
  responses: {
    ceo: 'Expansion could accelerate growth, but execution must remain controlled.',
    cto: 'The current team can support the plan, but additional technical capacity may be required.',
    marketing: 'The investment could improve customer acquisition significantly.',
    investor: 'The additional spending reduces runway and increases financial risk.',
    customer: 'Growth is valuable only if product quality and customer experience remain stable.',
  },
  debate: [
    { agent: 'ceo', text: 'I support the expansion.', tag: 'AGREE' },
    { agent: 'investor', text: 'I disagree. Runway is the bigger concern.', tag: 'RISK' },
    { agent: 'cto', text: 'A phased approach would reduce execution risk.', tag: 'CHALLENGE' },
    { agent: 'marketing', text: 'A pilot would let us test acquisition before scaling.', tag: 'OPPORTUNITY' },
    { agent: 'customer', text: 'As long as onboarding stays smooth, this should work.', tag: 'AGREE' },
  ],
  metrics: {
    revenue: { label: 'REVENUE', value: 18, suffix: '%', positive: true },
    growth: { label: 'GROWTH', value: 23, suffix: '%', positive: true },
    churn: { label: 'CHURN', value: -4.2, suffix: '%', positive: true },
    runway: { label: 'RUNWAY', value: -2.5, suffix: ' mo', positive: false },
  },
  chart: { current: 62, simulated: 81 },
  riskLevel: { label: 'MEDIUM', emoji: '🟡' },
  verdict: {
    headline: 'PROCEED WITH CAUTION',
    confidence: 87,
    recommendation:
      'Proceed with a 3-month pilot instead of committing the full budget immediately.',
    opportunity: 'Higher customer acquisition',
    risk: 'Reduced runway',
    action: 'Start small → measure → scale',
  },
}

const HIRE_SCENARIO = {
  responses: {
    ceo: 'Scaling the team supports our roadmap, but hiring pace must match revenue growth.',
    cto: 'Five engineers would meaningfully increase shipping velocity and reduce tech debt.',
    marketing: 'Faster shipping could unlock features that improve conversion and retention.',
    investor: 'Five hires is a large fixed-cost jump — this materially shortens runway.',
    customer: 'More engineering capacity should mean faster bug fixes and better reliability.',
  },
  debate: [
    { agent: 'cto', text: 'We have the backlog to justify five hires.', tag: 'AGREE' },
    { agent: 'investor', text: 'That is a big burn increase — I\'d stagger the hires.', tag: 'RISK' },
    { agent: 'ceo', text: 'A phased hiring plan over two quarters balances both concerns.', tag: 'CHALLENGE' },
    { agent: 'marketing', text: 'Prioritize hires that unblock the acquisition roadmap first.', tag: 'OPPORTUNITY' },
    { agent: 'customer', text: 'Faster fixes would directly reduce churn complaints.', tag: 'AGREE' },
  ],
  metrics: {
    revenue: { label: 'REVENUE', value: 9, suffix: '%', positive: true },
    growth: { label: 'GROWTH', value: 15, suffix: '%', positive: true },
    churn: { label: 'CHURN', value: -2.1, suffix: '%', positive: true },
    runway: { label: 'RUNWAY', value: -4.8, suffix: ' mo', positive: false },
  },
  chart: { current: 58, simulated: 70 },
  riskLevel: { label: 'MEDIUM-HIGH', emoji: '🟠' },
  verdict: {
    headline: 'PROCEED IN PHASES',
    confidence: 78,
    recommendation:
      'Hire 2 engineers now against the current backlog, and revisit the remaining 3 next quarter.',
    opportunity: 'Faster product velocity',
    risk: 'Runway compressed by nearly 5 months',
    action: 'Hire in two phases → tie headcount to revenue milestones',
  },
}

const MARKET_SCENARIO = {
  responses: {
    ceo: 'A new market is a strong long-term growth lever, but timing and focus matter.',
    cto: 'Localization and infra changes will require dedicated engineering effort.',
    marketing: 'Entering a new market opens a fresh acquisition channel with real upside.',
    investor: 'New markets are capital-intensive with uncertain payback — proceed carefully.',
    customer: 'Existing customers must not see reduced support while we chase new ones.',
  },
  debate: [
    { agent: 'marketing', text: 'The new market has strong early demand signals.', tag: 'OPPORTUNITY' },
    { agent: 'investor', text: 'Payback period is unproven — this is a real risk.', tag: 'RISK' },
    { agent: 'ceo', text: 'I support entry, but only with a bounded pilot budget.', tag: 'AGREE' },
    { agent: 'cto', text: 'We should validate infra needs before a full rollout.', tag: 'CHALLENGE' },
    { agent: 'customer', text: 'Keep our core market experience unaffected during expansion.', tag: 'CHALLENGE' },
  ],
  metrics: {
    revenue: { label: 'REVENUE', value: 26, suffix: '%', positive: true },
    growth: { label: 'GROWTH', value: 31, suffix: '%', positive: true },
    churn: { label: 'CHURN', value: -1.5, suffix: '%', positive: true },
    runway: { label: 'RUNWAY', value: -3.6, suffix: ' mo', positive: false },
  },
  chart: { current: 55, simulated: 84 },
  riskLevel: { label: 'MEDIUM', emoji: '🟡' },
  verdict: {
    headline: 'PROCEED WITH CAUTION',
    confidence: 82,
    recommendation:
      'Launch a bounded pilot in the new market before committing to full-scale expansion.',
    opportunity: 'New acquisition channel with strong demand signals',
    risk: 'Uncertain payback period on capital-intensive entry',
    action: 'Pilot in one region → validate demand → scale market by market',
  },
}

export function getScenario(decisionText) {
  const text = (decisionText || '').toLowerCase()
  if (text.includes('hire') || text.includes('developer') || text.includes('engineer')) {
    return HIRE_SCENARIO
  }
  if (text.includes('expand') || text.includes('new market')) {
    return MARKET_SCENARIO
  }
  return DEFAULT_SCENARIO
}
