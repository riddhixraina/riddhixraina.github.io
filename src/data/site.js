import { tech } from './tech'
// All personal facts live here. Change them once and every page follows.
export const site = {
  url: 'https://riddhixraina.github.io',
  name: 'Riddhi Raina Prasad',
  email: 'rrp4822@nyu.edu',
  github: 'https://github.com/riddhixraina',
  linkedin: 'https://www.linkedin.com/in/riddhiraina/',
  youtube: 'https://www.youtube.com/@RiddhiPrasad-u1k',
  blog: 'https://astro-rag.hashnode.dev',
  x: 'https://x.com/riddhixraina',
  // Both come from Google and are public. Empty means off: no tag, no script, no question.
  verification: '', // Search Console, HTML tag method: the content value
  analytics: '', // GA4 measurement ID, G-XXXXXXXXXX
  resume: 'https://drive.google.com/file/d/1FVnNkZCK9PC3pZ11XxLfyZssqID_95DH/view',
}
// Every address here was opened and matched to Riddhi. Add a profile only after doing the same.
export const socials = [
  ['LinkedIn', site.linkedin, 'linkedin'],
  ['GitHub', site.github, 'github'],
  ['YouTube', site.youtube, 'youtube'],
  ['Blog', site.blog, 'blog'],
  ['X', site.x, 'x'],
  ['Email', `mailto:${site.email}`, 'mail'],
]
const gh = (path) => `https://github.com/${path}`

// Exactly eight. `key` names the screenshot in public/img (screen-<key>).
export const wins = [
  {
    key: 'wound', name: 'Wound-care billing', results: ['1st place'], event: 'Pulse Foundry AI × ABI Frameworks', date: 'June 2026', tint: '#ff9f68',
    text: 'Extracts sentence-level billing evidence from clinical notes. Built to stay resilient when the source API rejects about 30% of requests.',
    stats: [['1,203', 'API calls completed, none lost'], ['2 min', 'to process about 300 mock patients']],
    links: [['Case study', '/work/wound-care-billing/'], ['Code', gh('pulseNYC-Skywalkers/backend')]],
  },
  {
    key: 'dolmen', name: 'Dolmen', results: ['1st place'], event: 'iMasons Sustainable Data Center Challenge', date: 'October 2026', tint: '#43c9b0',
    text: 'Compares every county in the lower 48 states on power, water, climate and local opposition, before anyone commits to a data center site. It’s now a company.',
    stats: [['3,109', 'US counties compared'], ['35+', 'public data sources']],
    links: [['Case study', '/work/dolmen/'], ['Live preview', 'https://trydolmen.pages.dev/']],
  },
  {
    key: 'ally', name: 'Ally', results: ['1st place'], event: 'Cross-Campus Base44 Hackathon, NYU × The New School', date: 'April 2026', tint: '#ff7a6b',
    text: 'Plans accessible routes, sends class reminders and drafts accommodation emails for disabled students.',
    stats: [['100+', 'users'], ['1 of 33', 'ventures in Base44’s first accelerator']],
    links: [['Case study', '/work/ally/'], ['Live app', 'https://ally-campus-care.base44.app/']],
  },
  {
    key: 'docuflow', name: 'DocuFlow', results: ['2nd of 500+ teams'], event: 'AWS Global Financial AI Hackathon', date: 'November 2025', tint: '#ffc93c',
    text: 'Checks invoices against the contracts behind them, and marks each mismatch on the PDF.',
    stats: [['500+', 'teams competed'], ['60%', 'less time on manual review']],
    links: [['Case study', '/work/docuflow/'], ['Demo video', 'https://www.youtube.com/watch?v=YDsY8cSbjls']],
  },
  {
    key: 'pod', name: 'Pod', results: ['2nd place'], event: 'Bilt Hackathon', date: 'December 2026', tint: '#ffc93c',
    text: 'Lets neighbors in one building pool their grocery carts to reach the delivery minimum. AI agents can fill the cart, but none of them can spend money.',
    stats: [['4', 'AI agents'], ['6 sec', 'to turn a request into a grocery cart']],
    links: [['Case study', '/work/pod/'], ['Live demo', 'https://pod-building-carts.netlify.app']],
  },
  {
    key: 'specter', name: 'SpecterRossAI', results: ['2nd place', 'Best Use of Databricks'], event: 'NYU Startup Week', date: 'February 2026', tint: '#bda9ff',
    text: 'Runs a practice trial out loud. You argue against an AI opponent that has read the case file, and you can interrupt it mid-sentence.',
    links: [['Case study', '/work/specterross/'], ['Article', 'https://astro-rag.hashnode.dev/specterrossai'], ['Demo video', 'https://youtu.be/Bz1KjvinjrA'], ['Code', gh('SpecterRossAI')]],
  },
  {
    key: 'astro', name: 'Astro-RAG', results: ['Best Use of Cloudflare'], event: 'NASA Space Apps, New York', date: 'October 2025', tint: '#ff9f68',
    text: 'Answers questions from space-biology papers, with citations. When the papers don’t cover a question, it says so.',
    stats: [['24 hours', 'from first idea to finished build']],
    links: [['Case study', '/work/astro-rag/'], ['Article', 'https://astro-rag.hashnode.dev/astro-rag-a-space-biology-knowledge-engine'], ['Demo video', 'https://youtu.be/WYewpQNFzAk'], ['Code', gh('skywalkers77/cf_ai_astro-rag')]],
  },
  {
    key: 'transit', name: 'NYC Transit Hub', results: ['Best Project'], event: 'NYU LeetCode Bootcamp, voted by industry judges', date: 'May 2026', tint: '#bda9ff',
    text: 'Brings live MTA train times, service alerts and elevator outages into one place, and plans trips around them.',
    stats: [['1,488', 'stops covered'], ['30 sec', 'between train time updates']],
    links: [['Case study', '/work/nyc-transit-hub/'], ['Live app', 'https://nyc-transit-hub-1-5zwl.onrender.com'], ['Code', gh('riddhixraina/nyc-transit-hub')]],
  },
]

// The headline numbers under the introduction
export const numbers = [
  ['8', 'hackathon wins, three of them 1st place'],
  ['2nd', 'of 500+ teams at AWS’s global AI hackathon'],
  ['5,000+', 'people a day used the app I built at Optum'],
  ['100+', 'users on Ally, where I’m CTO'],
]

export const moreWork = [
  { name: 'Wildfire record', kind: 'NASA Space Apps 2026', text: 'Two generations of satellites, made into one continuous history of fire.', href: '/work/wildfire/', tech: tech['wildfire'] },
  { name: 'DocuFlow', kind: 'Audit software', text: 'Invoices checked line by line against contracts.', href: '/work/docuflow/', tech: tech['docuflow'] },
  { name: 'SpecterRossAI', kind: 'Voice agents', text: 'A courtroom you can practice in out loud.', href: '/work/specterross/', tech: tech['specterross'] },
  { name: 'Astro-RAG', kind: 'Retrieval', text: 'Cited answers from space-biology papers.', href: '/work/astro-rag/', tech: tech['astro-rag'] },
  { name: 'Quantized LLMs on vLLM', kind: 'Model serving', text: 'Where 4-bit weights stop being faster.', href: '/work/llm-quantization/', tech: tech['llm-quantization'] },
  { name: 'Edge cache simulator', kind: 'Distributed systems', text: 'What happens when one of eight servers dies.', href: '/work/edge-cache/', tech: tech['edge-cache'] },
  { name: 'SEC filings agent', kind: 'AI agents', text: 'Answers from annual reports, with page numbers.', href: '/work/sec-filings-agent/', tech: tech['sec-filings-agent'] },
  { name: 'Dining Concierge bot', kind: 'Cloud computing, AWS', text: 'A serverless chatbot that takes your dinner plans and emails you picks from 1,318 restaurants.', href: gh('riddhixraina/cc-fall2026-assignment1'), tech: 'Python, AWS Lambda, Amazon Lex, DynamoDB, OpenSearch' },
  { name: 'AI Photo Album', kind: 'Cloud computing, AWS', text: 'Search your photos by typing or talking, like “show me cats and dogs”.', href: gh('riddhixraina/ai-photo-album'), tech: 'Python, AWS Lambda, Rekognition, Amazon Lex, OpenSearch' },
  { name: 'KernelTune', kind: 'AWS Trainium2', text: 'Two language models tune a chip kernel. Near-optimal runs rose from 3 in 30 to 29 in 30.', href: gh('yatharthMogra/aws-trainium'), tech: 'vLLM, Qwen3-8B, NKI' },
  { name: 'LiveVid', kind: 'AWS Trainium2', text: 'A team port of live video generation, made 6.8 times faster to reach 38.4 frames a second.', href: gh('KrishJani/Live-Streaming-Video-Diffusion-on-Trainium2'), tech: 'PyTorch, NKI' },
  { name: 'Keepsake', kind: 'iPhone app', text: 'Private photo search that runs on the phone. Built with Claude Code.', href: gh('riddhixraina/keepsake-ios'), tech: 'Swift' },
  { name: 'EchoGuard', kind: '4th place, Columbia AI for Good', text: 'Listens for scam calls and texts the family.', href: gh('KrishJani/EchoGuard'), tech: 'Twilio' },
  { name: 'PersonaSphere', kind: 'Edge computing', text: 'AI personas that remember each other, on Cloudflare.', href: gh('riddhixraina/cf-ai-personasphere'), tech: 'Cloudflare Workers' },
]

// start and end are decimal years, drawn to scale.
export const timeline = [
  { label: 'Optum', note: 'Software Engineer, then Senior', start: 2022.42, end: 2025.67, kind: 'work' },
  { label: 'NYU', note: 'MS in Computer Science', start: 2025.63, end: 2027, kind: 'study' },
  { label: 'Lean LaunchPad', note: 'Teaching assistant', start: 2026, end: 2026.42, kind: 'teach' },
  { label: 'Energy research', note: 'NYU with National Grid', start: 2026.25, end: 2026.98, kind: 'work' },
  { label: 'Ally', note: 'CTO', start: 2026.25, end: 2027, kind: 'found' },
  { label: 'ieSoSC', note: 'Instructor', start: 2026.51, end: 2026.6, kind: 'teach' },
  { label: 'Dolmen', note: 'Co-founder', start: 2026.75, end: 2027, kind: 'found' },
  { label: 'SWE at NYU', note: 'Mentor', start: 2026.84, end: 2027, kind: 'teach' },
]

export const writing = [
  { key: 'docuflow', title: 'Building Invoice-to-Contract Compliance with LandingAI ADE', where: 'LandingAI developer guide', date: 'July 2026', text: 'How to pull line items out of invoices and contracts, compare them, and point to the exact place on the page where they disagree.', href: 'https://landing.ai/developers/invoice-contract-compliance-landing-ai-ade' },
  { key: 'specter', title: 'The Courtroom, Reimagined', where: 'Hashnode', date: 'March 2026', text: 'Designing SpecterRossAI: streaming speech, handling interruptions, and keeping a case file in the model’s head.', href: 'https://astro-rag.hashnode.dev/specterrossai' },
  { key: 'astro', title: 'Astro RAG: A Space Biology Knowledge Engine', where: 'Hashnode', date: 'November 2025', text: 'Building a retrieval pipeline over research papers in 24 hours, from PDF to cited answer.', href: 'https://astro-rag.hashnode.dev/astro-rag-a-space-biology-knowledge-engine' },
]

export const education = [
  { school: 'New York University', degree: 'MS, Computer Science', dates: 'August 2025 to May 2027', grade: '3.85', of: 'GPA out of 4.0', note: 'Merit Scholarship. Society of Women Engineers, Tandon Consulting Club, Poly Programming Club and the Graduate Indian Students Association.' },
  { school: 'Vellore Institute of Technology', degree: 'BTech, Electronics and Communication Engineering', dates: 'June 2018 to May 2022', grade: '8.93', of: 'CGPA out of 10', note: 'Coordinated the Ramanujan Versatile Math Quest at VIT Culturals in 2019.' },
]

export const expertise = [
  { area: 'AI agents and retrieval', text: 'Tool-calling agents, retrieval over documents, and the checks around both.', tools: 'Claude, Amazon Bedrock, Gemini, LangGraph, pgvector, ChromaDB, Databricks', proof: [['PrepPilot', '/work/preppilot/'], ['CartBlanche', '/work/cartblanche/'], ['SEC filings agent', '/work/sec-filings-agent/']] },
  { area: 'GPU kernels and model serving', text: 'Writing kernels against the memory limit, and measuring what serving choices cost.', tools: 'PyTorch, Triton, CUDA C++, vLLM, NKI', proof: [['Triton kernels', '/work/triton-kernels/'], ['Quantization', '/work/llm-quantization/']] },
  { area: 'Backend and cloud', text: 'Services that carry real traffic, with retries, queues and an audit trail.', tools: 'Python, C#, TypeScript, FastAPI, .NET Core, gRPC, Redis, PostgreSQL, AWS, Azure', proof: [['Billing pipeline', '/work/wound-care-billing/'], ['Edge cache', '/work/edge-cache/']] },
  { area: 'Product and interface', text: 'The part people touch: web apps, maps and iPhone apps.', tools: 'React, Next.js, Mapbox, Swift, Playwright', proof: [['Pod', '/work/pod/'], ['Dolmen', '/work/dolmen/']] },
]

// Optum awards. Images are the front pages of the certificates.
export const awards = [
  ['2025-04', 'Performance', 'April 2025', 'A proof of concept for modernizing Rate Manager'],
  ['2025-02', 'Innovation', 'February 2025', 'A team talk on ways to use Copilot'],
  ['2025-01', 'Innovation', 'January 2025', 'Presenting at the Copilot session'],
  ['2024-08', 'Collaboration', 'August 2024', 'Organizing the Collaboration Week social event'],
  ['2024-06', 'Performance', 'June 2024', 'Regression testing and fixing defects'],
  ['2023-12', 'Innovation', 'December 2023', 'Presenting a dashboard for background processes'],
  ['2023-08', 'Innovation', 'August 2023', 'An invention disclosure on pharmacy and drug use'],
  ['2023-10', 'Fifth place', 'October 2023', 'Optum’s technology and data hackathon, with Team SkyWalkers'],
]

export const awardPictures = awards.map(([key, kind, date, why]) => ({ src: `/img/award-${key}-1400.webp`, w: 1400, h: 1000, title: `${kind}, ${date}`, text: why, alt: `${kind} certificate from Optum, ${date}` }))

export const certifications = [
  ['Azure Administrator Associate', 'Microsoft, 2023'],
  ['Azure Fundamentals', 'Microsoft, 2022'],
  ['Technology Associate, Python', 'Microsoft, 2020'],
  ['AWS Cloud Technical Essentials', 'Amazon Web Services, 2021'],
  ['Cybersecurity Compliance Framework', 'IBM, 2021'],
  ['Security Analyst, level 7', 'NASSCOM, 2021'],
]

export const led = [
  { people: [38], title: '38 high school students', role: 'Instructor, ieSoSC at NYU', when: 'July to August 2026', text: 'Co-taught a five-week summer program covering engineering, entrepreneurship and the science of smart cities, and made my own lesson graphics for circuits and energy.' },
  { people: [5, 5, 5], title: 'Three founder teams', role: 'Teaching assistant, Lean LaunchPad at NYU Courant', when: 'January to May 2026', text: 'Reviewed architectures and advised about 15 engineers on what to change before their products had to scale.' },
  { people: Array(8).fill(1), big: true, title: 'Eight engineering teams', role: 'Release workflow lead, Optum', when: '2022 to 2025', text: 'Got teams in several countries onto one shared release workflow. Pull request reviews went from days to minutes.' },
  { people: [2], big: true, title: 'Two undergraduate engineers', role: 'Mentor, Society of Women Engineers at NYU', when: 'since November 2026', text: 'Paired with two mentees through the SWEsters program, to help them find their way into engineering.' },
  { people: [4], big: true, title: 'A team of four', role: 'Team lead, DocuFlow', when: 'November 2025', text: 'Led the team through submission and the live finals in New York, and built the interface. We finished second of more than 500 teams.' },
  { people: [4], big: true, title: 'Another team of four', role: 'Team lead, PrepPilot', when: 'Fall 2026', text: 'Split a cloud system into four parts that could be built at once, agreed the contracts between them first, and directed the work to a finished product.' },
]
export const community = [
  ['Nov 2026', 'Attended WE26, the Society of Women Engineers conference in Boston'],
  ['2026', 'Presented “Sweet Home” to hotel leadership in the Marriott Marquis Industry Challenge'],
  ['2026', 'Member of Rewriting the Code, a community for women in technology'],
  ['2026', 'Logistics and marketing for the Graduate Indian Students Association at NYU'],
  ['2025 to 2026', 'Built with Team Skywalkers at more than eight hackathons'],
  ['2022 to 2025', 'Reviewed 80+ pull requests at Optum and onboarded new engineers through knowledge-transfer sessions'],
  ['2024', 'Organized the social event for Optum’s Insight Collaboration Week'],
  ['2022', 'Third place at Optum’s global hackathon'],
  ['2019', 'Coordinated the Ramanujan Versatile Math Quest at VIT'],
]
