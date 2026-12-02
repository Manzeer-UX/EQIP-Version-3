/* All page copy, from "EQIP Website Script — Messaging & Taglines".
   Headline syntax (see <Split>): `|` = line break, `*…*` = accent colour. */

export const CTA = { label: 'Talk to an Expert', href: '#demo' };

/** "Request a Demo" popup, opened by every CTA link to #demo. */
export const DEMO = {
  title: 'Request a Demo',
  subtitle: 'Share your details and our team will connect with you.',
  successTitle: 'Thank you.',
  successText: 'Your request is in. One of our team will be in touch shortly.',
  errorText: 'Something went wrong. Please try again.',
};

export const NAV_LINKS = [
  { label: 'What We See', href: '#what-we-see' },
  { label: 'Why AI Starts Here', href: '#why-ai' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'AI Agents', href: '#agents' },
  { label: 'Cost & Security', href: '#cost-security' },
  { label: 'Where It Matters', href: '#where-it-matters' },
  { label: 'Evidence', href: '#evidence' },
  { label: 'About EQIP', href: '#about' },
];

export const HERO = {
  eyebrow: 'Quality intelligence for the AI era',
  title: 'Your business is written in software. *Read it before you rewrite it.*',
  lead: 'Every workflow, rule, exception and workaround your organisation has ever agreed on lives inside its systems. It’s in how they’re configured and how they talk to each other. EQIP tests those systems automatically, from end to end, and turns what they do into a living, verified ontology: a map of how your organisation really works.',
  secondary: { label: 'See What EQIP Captures', href: '#what-we-see' },
};

export const STRIP = [
  { text: 'Test it', accent: true },
  { text: 'Map it', accent: true },
  { text: 'Know it', accent: true },
  { text: 'Protect it', accent: true },
  { text: 'Control it', accent: true },
  { text: 'Teach it to AI', accent: true },
  { text: 'Knowledge Graph' },
  { text: 'Predictive Quality Intelligence' },
  { text: 'Zero Trust Authentication' },
  { text: 'ML Monitoring' },
  { text: 'Model Result Verification' },
  { text: 'Cognitive Analysis' },
];

export const PROBLEM = {
  title: 'Your most valuable knowledge|has *no owner, no documentation*|*and no backup.*',
  highlight: 'It lives in a pricing rule configured years ago, in an exception hard-coded for your biggest customer, and in an integration that quietly reconciles two systems every night.',
  definition: 'The map of everything your business knows, meaning its entities, rules, relationships and exceptions, and how they connect. Together, these choices make up your organisation’s ontology.',
  definitionEnd: 'Almost none of it is written down.',
  risks: [
    { title: 'People leave. The logic stays, unexplained.', text: 'When the person who built it moves on, the reason it works that way leaves with them.' },
    { title: 'Change moves faster than understanding.', text: 'Migrations, upgrades and AI-generated code change how systems behave faster than any team can review them.' },
    { title: 'AI can’t learn what no one can explain.', text: 'AI without your ontology is guessing. Point it at undocumented systems and it amplifies the gaps instead of the knowledge.' },
  ],
  bridge: 'Ask what a change will break, and the honest answer is often the same:',
};

export const QUESTION = {
  question: 'What will this change break?',
  lead: 'For too many organisations, the honest answer is:',
  answer: 'we don’t know yet.',
  after: 'EQIP changes that answer.',
};

export const SEE = {
  title: 'From hidden logic|to *a living ontology.*',
  lead: 'Clarity before change. Confidence after it.',
  body: 'Your software is your ontology. EQIP makes it visible, verifiable and yours. Other tools test and forget. EQIP tests and remembers.',
  pillars: [
    { name: 'Discover', title: 'See how your business really runs.', text: 'EQIP explores your systems and maps the journeys, rules and dependencies inside them, including the ones nobody remembers building.' },
    { name: 'Capture', title: 'Turn behaviour into an ontology you own.', text: 'Every test, defect and decision goes into a knowledge graph your organisation keeps, whoever comes or goes.' },
    { name: 'Protect', title: 'Every change is tested against what it could break.', text: 'Before anything ships, EQIP checks it against the verified knowledge of how your business works.' },
    { name: 'Evolve', title: 'Modernise and adopt AI on ground truth, not guesswork.', text: 'Move platforms, ship faster and bring in AI with a complete, trusted record of what must not change.' },
  ],
};

export const WHY_AI = {
  title: 'Before AI can transform|your business,|*it has to understand it.*',
  lead: 'Most AI programmes start with a model. The smart ones start with their ontology.',
  reasons: [
    { title: 'Testing asks the real questions.', text: 'It’s the only discipline that checks what your systems actually do, not what the documents say.' },
    { title: 'Every answer becomes ground truth.', text: 'Verified behaviour builds your ontology. It’s the context AI learns from and the standard its output is checked against.' },
    { title: 'Low risk, predictable cost, immediate return.', text: 'EQIP delivers value from the first release it protects, and every later AI initiative gets safer because of it. There’s no open-ended bill, and no data leaves your control.' },
  ],
  quote: 'Ground truth first.|*AI second.*',
};

export const CAPABILITIES = {
  title: 'Eleven capabilities.|*One living ontology.*',
  lead: 'Each capability does a job on its own. Together they turn your software estate into an ontology your organisation can read, trust and keep.',
  groups: [
    {
      name: 'Discover',
      items: [
        { title: 'Software Intelligence Fabric', text: 'Code, data, rules, tests and operations in one connected view: your ontology, wired together.' },
        { title: 'Digital Archaeology', text: 'Recover the business logic nobody wrote down.' },
        { title: 'Application Behaviour Intelligence', text: 'Learn how your systems really behave, so tests reflect how people really work.' },
        { title: 'Software Due Diligence Engine', text: 'Know what you’re buying, migrating or funding before you commit.' },
      ],
    },
    {
      name: 'Capture',
      items: [
        { title: 'Engineering Memory Graph', text: 'Keep the reason behind every decision, defect and change.' },
        { title: 'Quality Knowledge Graph', text: 'Requirements, components, tests and defects in one source of truth.' },
      ],
    },
    {
      name: 'Protect',
      items: [
        { title: 'Multi-Agent Quality Orchestration', text: 'A coordinated team of AI agents that interprets, tests, diagnoses and reports.' },
        { title: 'Generative Test Synthesis', text: 'Tests generated from your requirements, code and history, not written from scratch.' },
        { title: 'Risk-Weighted Test Orchestration', text: 'Test what matters most first, and most deeply.' },
      ],
    },
    {
      name: 'Evolve',
      items: [
        { title: 'Closed-Loop Engineering Intelligence', text: 'Production teaches testing, and testing teaches development.' },
        { title: 'Legacy-to-Modern Bridge', text: 'One standard of proof across every technology generation.' },
      ],
    },
  ],
};

export const AGENTS = {
  title: '20 AI agents that learn|your business *as they test it.*',
  lead: 'They aren’t generic copilots. They’re specialists that work together across the whole testing lifecycle, and every run they make leaves a record of what they learned.',
  modules: [
    { stage: 'Requirement analysis', title: 'Discovery & Risk Intelligence', tag: 'Ask the right questions before anything changes.', agents: ['Requirement Intelligence Agent', 'Domain Risk Simulation Agent', 'Change Impact Intelligence Agent'] },
    { stage: 'Test planning', title: 'Test Engineering', tag: 'Turn knowledge into tests, automatically.', agents: ['Test Case Co-Designer Agent', 'Exploratory Testing Assistant Agent', 'Test Data Intelligence Agent', 'Locator Intelligence Agent', 'Automation Script Generation Agent', 'Self-Healing & Stability Advisor Agent'] },
    { stage: 'Test execution', title: 'Execution Intelligence', tag: 'The right tests, in the right place, at the right time.', agents: ['Test Predictive Advisor Agent', 'Execution Orchestrator Agent', 'Environment Intelligence Agent'] },
    { stage: 'Test execution', title: 'Security, Performance & UX', tag: 'Protect what your users trust.', agents: ['Security Intelligence Agent', 'Performance & Scalability Agent', 'Accessibility & UX Agent'] },
    { stage: 'Release decision', title: 'Decision & Intelligence', tag: 'Turn results into decisions.', agents: ['Failure Intelligence Agent', 'Test Report Intelligence Agent', 'Insights & Trend Intelligence Agent'] },
    { stage: 'Observability', title: 'Production Intelligence', tag: 'Learn from the real world and feed it back.', agents: ['Observability Correlation Agent', 'Continuous Learning Agent'] },
  ],
  close: 'The more EQIP tests, the richer your ontology becomes.',
  support: 'Your first AI deployment shouldn’t be a leap of faith. Make it the one that teaches every other AI how your business works.',
};

export const TERMS = {
  eyebrow: 'Cost control · Data security · LLM independence',
  title: 'Your knowledge.|Your infrastructure.|*Your budget.*',
  lead: 'AI should make your costs more predictable, not less. And your ontology, the knowledge inside your systems, is too valuable to hand to anyone else. EQIP keeps both under your control.',
  cards: [
    { label: 'Complete cost control', title: 'Know what AI costs before you run it.', text: 'Spend on AI-driven testing is predictable and governed, with no surprise invoices when usage spikes or a provider reprices.' },
    { label: 'Data security by design', title: 'Your knowledge never leaves your control.', text: 'Your code, data and business logic stay inside your security boundary. The knowledge EQIP captures belongs to you and is protected like it.' },
    { label: 'A hedge against LLM cost swings', title: 'Model prices change. Your budget doesn’t have to.', text: 'EQIP protects you from the price changes, rate limits and roadmap shifts of any single LLM provider. Your quality programme never depends on someone else’s pricing page.' },
  ],
  quote: 'Own the ontology.|Own the cost.|*Own the outcome.*',
  close: 'Most AI comes with an open-ended bill and an open question about your data.',
  closeEnd: 'EQIP closes both.',
};

export const WHERE = {
  title: 'Where knowledge is *most at risk.*',
  lead: 'Knowledge erodes fastest at moments of change. That’s exactly where EQIP is built to work.',
  cases: [
    { label: 'Modernisation & migration', title: 'Move everything. Lose nothing.', text: 'Carry decades of business logic onto new platforms, with proof that nothing important was left behind.' },
    { label: 'Enterprise change', title: 'Change the system, not the business by accident.', text: 'Know what every upgrade, configuration change or integration will touch before it goes live.' },
    { label: 'AI-generated & AI-assisted software', title: 'Code at AI speed. Confidence at human standards.', text: 'AI writes faster than people can review it. EQIP checks every change against how your business is meant to work.' },
    { label: 'Technology due diligence', title: 'Know what you’re really buying.', text: 'See the condition, complexity and hidden risk of any application before you acquire it, invest in it or inherit it.' },
    { label: 'Knowledge retention', title: 'Retire the system, not the knowledge.', text: 'When experts move on or legacy systems are switched off, what they knew stays captured, tested and usable.' },
  ],
};

export const EVIDENCE = {
  eyebrow: 'Every release leaves a receipt',
  title: 'Confidence you can show, *not just claim.*',
  body: 'EQIP records what was understood, what was tested and what risk remains, so you can trace every decision back to the evidence behind it.',
  kicker: 'Every release leaves a receipt:',
  points: [
    'Every critical journey, understood',
    'Every affected dependency, identified',
    'Every pre-release check, recorded',
    'Every remaining risk, named',
    'Every lesson, kept',
  ],
};

export const ABOUT = {
  title: 'Enterprise software is never just *software.*',
  lead: 'It’s years of customer exceptions, regulatory rules, decisions made while the business was growing fast, and clever workarounds, all compressed into code. We’ve spent our careers learning to read it.',
  themes: [
    { title: 'Customer exceptions', text: 'The promises you made to the customers who matter most.' },
    { title: 'Regulatory rules', text: 'The obligations you can’t afford to get wrong.' },
    { title: 'Growth-era decisions', text: 'The shortcuts that became how you work.' },
    { title: 'Workarounds', text: 'The fixes that quietly hold everything together.' },
  ],
  // TODO before launch — proof statement from the script:
  // "For [X] years, our team has helped [industries or types of organisation] understand, test and modernise the systems their business depends on."
  statement: 'Other tools test and forget. EQIP tests and remembers. Every test asks a question, and EQIP keeps the answer.',
  aside: 'Your knowledge, captured, verified and protected. Don’t let your best thinking retire with your oldest system.',
};

export const FIELD = {
  title: 'Proof from *the field.*',
  stories: [
    {
      kind: 'Enterprise ERP modernisation',
      title: 'Modernised the ERP. Kept the know-how.',
      steps: [
        { label: 'The challenge', text: 'Critical workflows were spread across legacy systems and several teams.' },
        { label: 'What became clear', text: 'Those workflows were mapped before go-live, so the riskiest areas were visible.' },
        { label: 'What changed', text: 'Testing focused on the riskiest areas, which gave the rollout a defensible basis.' },
      ],
    },
    {
      kind: 'Regulated industry release assurance',
      title: 'From opinion to evidence.',
      steps: [
        { label: 'The challenge', text: 'A high-impact release touched customer, policy and calculation workflows.' },
        { label: 'What became clear', text: 'Requirements, behaviour and test evidence were connected in one view.' },
        { label: 'What changed', text: 'Release decisions were based on evidence, not opinion.' },
      ],
    },
  ],
  linkLabel: 'Discuss a similar programme',
};

export const CLOSING = {
  eyebrow: 'Know what your systems know',
  title: 'Your next change shouldn’t depend on what someone happens to *remember.*',
  lead: 'Capture your ontology, prove every change against it, and give your AI a foundation it can trust.',
  secondary: { label: 'See EQIP in Context', href: '#where-it-matters' },
};

export const FOOTER = {
  tag: 'Know what your systems know.',
  line: 'EQIP turns your software into an ontology you can see, prove and protect: the foundation for AI you can trust, control and afford.',
};
