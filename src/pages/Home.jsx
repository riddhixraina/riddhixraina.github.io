import Hero from '../components/Hero'
import Wins from '../components/Wins'
import { Links } from '../components/Layout'
import { useLightbox } from '../components/useLightbox'
import Shot from '../components/Shot'
import { awards, certifications, education, expertise, moreWork, timeline, writing } from '../data/site'
import CountyMap from '../figures/CountyMap'
import KernelFigure from '../figures/KernelFigure'
import LeakFigure from '../figures/LeakFigure'
import Pipeline from '../figures/Pipeline'
import RequestsFigure from '../figures/RequestsFigure'
import RouteFigure from '../figures/RouteFigure'
import { Photos } from './Case'

const awardPictures = awards.map(([key, kind, date, why]) => ({ src: `/img/award-${key}-1400.webp`, w: 1400, h: 1000, title: `${kind}, ${date}`, text: why, alt: `${kind} certificate from Optum, ${date}` }))

const YEARS = [2022, 2023, 2024, 2025, 2026]
const pct = (y) => `${((y - 2022) / 5) * 100}%`

function Gantt() {
  return (
    <div className="gantt">
      <div className="gantt-years" aria-hidden="true">{YEARS.map((y) => <span key={y} style={{ left: pct(y) }}>{y}</span>)}</div>
      <ol>{timeline.map((t) => (
        <li key={t.label} className={`${t.kind}${t.start > 2024.5 ? ' late' : ''}`} style={{ '--from': pct(t.start), '--len': `${((t.end - t.start) / 5) * 100}%` }}>
          <i aria-hidden="true" /><p><b>{t.label}</b> {t.note}</p>
        </li>
      ))}</ol>
    </div>
  )
}

// One dot per person, grouped by team.
function People({ groups, r = 7 }) {
  let x = 0
  const cols = groups.length > 1 ? 3 : 10, dots = []
  groups.forEach((n, g) => {
    for (let i = 0; i < n; i++) dots.push(<circle key={`${g}-${i}`} cx={x + (i % cols) * 20 + r} cy={Math.floor(i / cols) * 20 + r} r={r} />)
    x += Math.min(n, cols) * 20 + 16
  })
  const rows = Math.ceil(Math.max(...groups) / cols)
  return <svg className="people" viewBox={`0 0 ${x - 16} ${rows * 20}`} width={x - 16} height={rows * 20} aria-hidden="true">{dots}</svg>
}

const led = [
  { people: [38], title: '38 high school students', role: 'Instructor, ieSoSC at NYU', when: 'July to August 2026', text: 'Co-taught a five-week summer program covering engineering, entrepreneurship and the science of smart cities, and made my own lesson graphics for circuits and energy.' },
  { people: [5, 5, 5], title: 'Three founder teams', role: 'Teaching assistant, Lean LaunchPad at NYU Courant', when: 'January to May 2026', text: 'Reviewed architectures and advised about 15 engineers on what to change before their products had to scale.' },
  { people: Array(8).fill(1), big: true, title: 'Eight engineering teams', role: 'Release workflow lead, Optum', when: '2022 to 2025', text: 'Got teams in several countries onto one shared release workflow. Pull request reviews went from days to minutes.' },
  { people: [2], big: true, title: 'Two undergraduate engineers', role: 'Mentor, Society of Women Engineers at NYU', when: 'since November 2026', text: 'Paired with two mentees through the SWEsters program, to help them find their way into engineering.' },
  { people: [4], big: true, title: 'A team of four', role: 'Team lead, DocuFlow', when: 'November 2025', text: 'Led the team through submission and the live finals in New York, and built the interface. We finished second of more than 500 teams.' },
  { people: [4], big: true, title: 'Another team of four', role: 'Team lead, PrepPilot', when: 'Fall 2026', text: 'Split a cloud system into four parts that could be built at once, agreed the contracts between them first, and directed the work to a finished product.' },
]
const community = [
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

export default function Home() {
  const [openAward, awardBox] = useLightbox(awardPictures)
  return (
    <>
      <Hero />
      <Wins />

      <section className="ventures" id="ventures">
        <div className="wrap split">
          <h2>Dolmen: where does the next data center belong?</h2>
          <div>
            <p className="lead">One of those wins became a company. Dolmen compares every county in the lower 48 states on power, water, climate and community support, before anyone buys land.</p>
            <p>I co-founded it with Krish Jani. I built the scoring model, along with the pipeline that reads bills, council agendas, news and public posts to learn how a place feels about a project. We’re in the iMasons Accelerator.</p>
            <Links items={[['Read the case study', '/work/dolmen/'], ['Open the live preview', 'https://trydolmen.pages.dev/']]} />
          </div>
        </div>
        <CountyMap />
      </section>

      <section className="ally-band">
        <div className="wrap split mid">
          <div>
            <h2>Ally: a campus companion for disabled students</h2>
            <p className="lead">A broken elevator can cost a student a class, then an evening of emails explaining why.</p>
            <p>I’m Ally’s CTO. It plans accessible routes, sends text alerts and class reminders, and drafts accommodation emails. It was one of 33 ventures in Base44’s first accelerator and has 100+ users.</p>
            <Links items={[['Read the case study', '/work/ally/'], ['Open the app', 'https://ally-campus-care.base44.app/']]} />
          </div>
          <RouteFigure />
        </div>
      </section>

      <div id="work" className="work">
        <section className="scene pod">
          <div className="wrap split mid">
            <div>
              <p className="tag">2nd place, Bilt Hackathon</p>
              <h2>Pod</h2>
              <p className="lead">Four AI agents can fill your grocery cart. None of them can spend your money.</p>
              <p>Neighbors in one building pool their carts to reach the delivery minimum, and each pays only their own share. I wrote the agents, the AWS infrastructure and most of the app.</p>
              <Links items={[['Read the case study', '/work/pod/'], ['Try the demo', 'https://pod-building-carts.netlify.app']]} />
            </div>
            <div className="phones">
              {[['shop', 'Pod’s shop screen with groceries'], ['match', 'A building cart that fits the order, saving $5.99'], ['done', 'Order confirmation']].map(([f, alt]) => <img key={f} src={`/img/pod-${f}.webp`} alt={alt} width="480" height="963" loading="lazy" />)}
            </div>
          </div>
        </section>
        <section className="scene prep">
          <div className="wrap split mid flip">
            <div>
              <p className="tag">0 of 30 attacks leaked the answer</p>
              <h2>PrepPilot</h2>
              <p className="lead">An AI interviewer that knows when you’re stuck and still won’t tell you the solution.</p>
              <p>I led the four-person team and built the interviewer, its hints and the five layers that stop it from giving too much away.</p>
              <Links items={[['Read the case study', '/work/preppilot/'], ['See the code', 'https://github.com/Parth-Bhosale/PrepPilot']]} />
            </div>
            <LeakFigure />
          </div>
        </section>
        <section className="scene bill">
          <div className="wrap split mid">
            <div>
              <p className="tag">1st place, Pulse Foundry</p>
              <h2>Wound-care billing</h2>
              <p className="lead">The records API refused about 30% of our requests. We finished with every record.</p>
              <p>A language model reads the clinical notes, but it never decides what gets billed. Each fact has to point to a sentence in the note.</p>
              <Links items={[['Read the case study', '/work/wound-care-billing/']]} />
            </div>
            <RequestsFigure />
          </div>
        </section>
        <section className="scene gpu">
          <div className="wrap split mid flip">
            <div>
              <p className="tag">Up to 10 times faster than eager PyTorch</p>
              <h2>GPU kernels</h2>
              <p className="lead">The slow part of a language model layer is often moving data. These kernels move it once.</p>
              <p>I rewrote three operations from Llama and Qwen in Triton, with matching backward passes for training.</p>
              <Links items={[['Read the case study', '/work/triton-kernels/'], ['See the code', 'https://github.com/riddhixraina/triton-fused-kernels']]} />
            </div>
            <KernelFigure />
          </div>
        </section>
      </div>

      <section className="more"><div className="wrap">
        <h2>More things I’ve built</h2>
        <ul>{moreWork.map((m) => <li key={m.name}><a href={m.href}><b>{m.name}</b><span>{m.text}</span><em>{m.kind}</em></a></li>)}</ul>
      </div></section>

      <section className="experience" id="experience"><div className="wrap">
        <h2>Experience</h2>
        <Gantt />
        <div className="role">
          <div className="role-head"><h3>Optum, UnitedHealth Group</h3><p>Hyderabad, June 2022 to August 2025</p></div>
          <div className="role-body">
            <h4>Senior Software Engineer <span>March to August 2025</span></h4>
            <p>I worked on the email platform behind 12 internal clinical apps. It handles more than a million delivery records and webhooks a month.</p>
            <Pipeline label="Optum’s email platform" stages={[
              { title: 'Senders', items: [['12 clinical apps', 'One shared API']] },
              { title: 'Dispatch', hot: true, items: [['Redis', 'Tokens and templates, cached'], ['Pooled SQL writes', 'Audit log'], ['gRPC', 'To the audit service']] },
              { title: 'Delivery', items: [['Microsoft Graph', 'Sends the email'], ['Queue', 'Takes in delivery webhooks']] },
            ]} />
            <ul className="did">
              <li><b>35% lower</b> 95th-percentile response time on the dispatch API, from caching, pooled database writes and gRPC.</li>
              <li><b>12+ hours a week</b> saved by a GPT-4 code review agent I built. An engineer approves every comment.</li>
            </ul>
            <h4>Software Engineer <span>June 2022 to March 2025</span></h4>
            <p>I built a React and .NET Core application for managing rates, used by more than 5,000 people a day across four product lines.</p>
            <ul className="did">
              <li><b>40% less</b> build and deploy overhead, from GitHub Actions workflows shared by eight teams.</li>
              <li><b>Half the QA time</b> per cycle, with 40+ automated Playwright and Selenium test suites.</li>
              <li><b>Performance award</b> for the proof of concept that started the product’s modernization.</li>
            </ul>
          </div>
        </div>
        <div className="role" id="research">
          <div className="role-head"><h3>SET Group, NYU, with National Grid</h3><p>Graduate Researcher, April to December 2026</p></div>
          <div className="role-body">
            <p>How much gas does one building use in one month? Utilities plan around the answer, but nobody measures it for most of New York. I built the dataset and models to estimate it, advised by Prof. Dharik Mallapragada and Prof. Christoph Graf.</p>
            <Pipeline label="Building energy research" stages={[
              { title: 'City records', items: [['858,000+ properties', 'Size, age and use'], ['Energy disclosures', 'Reported under Local Law 84']] },
              { title: 'Joined', items: [['10,189 buildings', 'In Brooklyn and Queens'], ['142,416 building-months', 'Of gas use']] },
              { title: 'Modeled', hot: true, items: [['Monthly demand', 'For each building']] },
            ]} />
          </div>
        </div>
      </div></section>

      <section className="leadership" id="leadership">
        <div className="lead-top">
          <div className="wrap"><h2>Most of this was done with other people</h2>
            <p className="lead">I teach, I mentor, and I’m often the one who splits the work and keeps it moving.</p></div>
          <div className="frame"><img src="/img/we26-gear-1600.webp" srcSet="/img/we26-gear-800.webp 800w, /img/we26-gear-1600.webp 1600w" sizes="(max-width: 899px) 100vw, 50vw" width="1600" height="1440" loading="lazy" alt="Riddhi standing in a gear taller than a person, at the Society of Women Engineers conference WE26" /></div>
        </div>
        <div className="wrap">
          <ol className="led">{led.map((l) => (
            <li key={l.title}>
              <People groups={l.people} r={l.big ? 9 : 7} />
              <div><h3>{l.title}</h3><p className="where">{l.role}, {l.when}</p><p>{l.text}</p></div>
            </li>
          ))}</ol>
          <h3 className="sub">Community</h3>
          <div className="community">
            <ol className="path">{community.map(([y, t]) => <li key={t}><span>{y}</span><p>{t}</p></li>)}</ol>
            <div className="layers">
              <img src="/img/we26-wall-1200.webp" srcSet="/img/we26-wall-600.webp 600w, /img/we26-wall-1200.webp 1200w" sizes="(max-width: 899px) 70vw, 30vw" width="1200" height="1286" loading="lazy" alt="Riddhi in front of the WE26 sponsor wall" />
              <img src="/img/tandon-booth-900.webp" srcSet="/img/tandon-booth-480.webp 480w, /img/tandon-booth-900.webp 900w" sizes="(max-width: 899px) 45vw, 18vw" width="900" height="1152" loading="lazy" alt="The NYU Tandon School of Engineering booth at WE26" />
            </div>
          </div>
        </div>
        <Photos page="home" />
      </section>

      <section className="awards" id="awards"><div className="wrap">
        <h2>Seven Diamond awards at Optum</h2>
        <p className="lead">Colleagues nominated me for innovation, performance and collaboration between 2023 and 2025.</p>
        <ul className="award-list">{awards.map(([key, kind, date, why], i) => (
          <li key={key}><a href={`/img/award-${key}-1400.webp`} onClick={openAward(i)}>
            <img src={`/img/award-${key}-560.webp`} srcSet={`/img/award-${key}-560.webp 560w, /img/award-${key}-1400.webp 1400w`} sizes="(max-width: 599px) 92vw, (max-width: 1080px) 45vw, 23vw" width="1400" height="1000" loading="lazy" alt={`${kind} certificate from Optum, ${date}`} />
            <h3>{kind}</h3><p className="where">{date}</p><p>{why}</p>
          </a></li>
        ))}</ul>
        {awardBox}
        <h3 className="sub">Certifications</h3>
        <ul className="cert-list">{certifications.map(([name, by]) => <li key={name}><b>{name}</b><span>{by}</span></li>)}</ul>
      </div></section>

      <section className="expertise" id="expertise"><div className="wrap split">
        <div className="hw"><h2>What I work with</h2><img src="/img/hardware.webp" width="900" height="1200" loading="lazy" alt="Riddhi smiling and holding an open piece of server hardware" /></div>
        <ul>{expertise.map((e) => (
          <li key={e.area}><h3>{e.area}</h3><p>{e.text}</p><p className="tools-list">{e.tools}</p><Links items={e.proof} /></li>
        ))}</ul>
      </div></section>

      <section className="writing" id="writing"><div className="wrap">
        <h2>Writing</h2>
        <ul>{writing.map((w) => (
          <li key={w.href}><a href={w.href}>
            <Shot name={w.key} sizes="(max-width: 899px) 80vw, 40vw" />
            <div><p className="where">{w.where}, {w.date}</p><h3>{w.title}</h3><p>{w.text}</p></div>
          </a></li>
        ))}</ul>
        <p className="writing-more">Longer engineering write-ups live in the case studies: <a href="/work/llm-quantization/">when 4-bit models stop being faster</a>, <a href="/work/edge-cache/">what happens when a cache server dies</a> and <a href="/work/triton-kernels/">GPU kernels that read memory once</a>.</p>
      </div></section>

      <section className="education" id="education"><div className="wrap">
        <h2>Education</h2>
        <ul>{education.map((e) => (
          <li key={e.school}><p className="grade"><b>{e.grade}</b> {e.of}</p><div><h3>{e.school}</h3><p className="degree">{e.degree}</p><p className="where">{e.dates}</p><p>{e.note}</p></div></li>
        ))}</ul>
      </div></section>
    </>
  )
}
