import Button from '../components/Button'
import Glass from '../components/Glass'
import Reveal from '../components/Reveal'
import { AkanApp } from '../components/Mockups'

const pillars = [
  { t: 'Funded tasks', d: 'Writing assignments with funding attached, set out with a clear brief and deadline.' },
  { t: 'Competitions', d: 'Calls for entries that writers can discover, compare and plan around.' },
  { t: 'Client work', d: 'Freelance requests from people and businesses who need a writer for a particular job.' },
]
const journey = [
  ['Find', 'a call that suits your voice.'],
  ['Read', 'the brief, the terms and the deadline.'],
  ['Write', 'with a clear idea of what is wanted.'],
  ['Send', 'your work and follow what happens next.'],
]

export default function Akan() {
  return (
    <div className="pp-akan">
      <section className="phead wrap pp-hero">
        <div>
          <span className="pill pp-badge"><i />Inventral product concept · not live</span>
          <h1 className="metal">Your next piece could find a competition.</h1>
          <p className="lede">AKAN is a writing opportunities and competitions platform connecting writers with funded writing tasks, writing competitions and freelance client work.</p>
          <div className="row"><Button to="/contact">Request a walkthrough</Button><Button to="/products" variant="ghost">All products</Button></div>
        </div>
        <div className="pp-stage">
          <AkanApp />
          <p className="case-note">Interactive interface concept with made-up sample listings. Nothing here is a real opportunity, and nothing can be applied for.</p>
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal className="section-head section-head--split">
          <h2 className="metal">Three kinds of opportunity, one place to look.</h2>
          <p>Writers often find work through scattered posts and word of mouth. AKAN is designed to put it in one searchable place.</p>
        </Reveal>
        <div className="bento">
          {pillars.map((p) => <Glass key={p.t} className="b-2"><h3 style={{ fontFamily: "'Newsreader Variable', Georgia, serif", fontWeight: 500, fontSize: '1.7rem' }}>{p.t}</h3><p>{p.d}</p></Glass>)}
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal className="section-head"><h2 className="metal">The journey we are designing for.</h2></Reveal>
        <ol className="journey">
          {journey.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}
        </ol>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Glass spot={false} className="status">
          <div>
            <h3>Where AKAN stands.</h3>
            <p>What you see here is an interface concept with sample listings, not a live platform. A live demo is not available yet. Interested in AKAN as a writer, a sponsor or a partner? Tell us.</p>
          </div>
          <div className="row"><Button to="/contact">Ask about AKAN</Button></div>
        </Glass>
      </section>
    </div>
  )
}
