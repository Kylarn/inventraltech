import Button from '../components/Button'
import Glass from '../components/Glass'
import Reveal from '../components/Reveal'
import { RentPhone, SmartRentalsApp } from '../components/Mockups'

const features = [
  { cls: 'b-3', t: 'Property operations', d: 'A single picture of each property and its units, so you can see what is occupied and what needs attention.' },
  { cls: 'b-3', t: 'Tenant management', d: 'Tenant records kept against the unit they belong to, easy to find and easy to update.' },
  { cls: 'b-3', t: 'Rent tracking', d: 'A clear view of what is paid, due and overdue for the month, with the follow-up in one place.' },
  { cls: 'b-3', t: 'Administration', d: 'The documents, reminders and routine tasks that usually live in notebooks and chat threads.' },
]

export default function SmartRentals() {
  return (
    <div className="pp-rent">
      <section className="phead wrap pp-hero">
        <div>
          <span className="pill pp-badge"><i />Inventral product concept · not live</span>
          <h1 className="metal">Every unit, every month, in view.</h1>
          <p className="lede">Smart Rentals is a property and rental management platform designed to simplify property operations, tenant management, rent tracking and administration.</p>
          <div className="row"><Button to="/contact">Request a walkthrough</Button><Button to="/products" variant="ghost">All products</Button></div>
        </div>
        <div className="pp-stage">
          <SmartRentalsApp />
          <p className="case-note">Interactive interface concept with sample data. Try the Rent tab and mark a unit as paid.</p>
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal className="section-head section-head--split">
          <h2 className="metal">What it is designed to bring together.</h2>
          <p>The goal is simple: spend less time chasing information and more time running your properties.</p>
        </Reveal>
        <div className="bento">
          {features.map((f) => (
            <Glass key={f.t} className={f.cls}><h3>{f.t}</h3><p>{f.d}</p></Glass>
          ))}
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <div className="pp-split">
          <div>
            <h2 className="metal">Drawn for a phone as carefully as a desk.</h2>
            <p>Property work happens at the gate and in the stairwell, so the concept is designed to work on a small screen first.</p>
          </div>
          <RentPhone />
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Glass spot={false} className="status">
          <div>
            <h3>Where Smart Rentals stands.</h3>
            <p>What you see here is an interface concept built with sample data, not a live product. A live demo is not available yet. If property management is a problem you want solved, we would like to hear about it.</p>
          </div>
          <div className="row"><Button to="/contact">Talk to us</Button></div>
        </Glass>
      </section>
    </div>
  )
}
