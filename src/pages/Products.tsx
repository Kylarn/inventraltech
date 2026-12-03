import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Glass from '../components/Glass'
import { AkanApp, SmartRentalsApp } from '../components/Mockups'

export default function Products() {
  return (
    <>
      <section className="phead wrap">
        <h1 className="metal">Products we conceive, build and own.</h1>
        <p className="lede">Two products, each started from a real problem. The interfaces below are concepts with sample data. Live demos will be linked here when they are ready.</p>
      </section>

      <section className="wrap" style={{ paddingBottom: 'clamp(40px,6vw,90px)' }}>
        <div className="showrow" style={{ ['--acc' as string]: '#34d3a9' }}>
          <div className="showrow__text">
            <span className="pill"><i />Product concept · not live</span>
            <h2 className="metal">Smart Rentals</h2>
            <p>A property and rental management platform designed to simplify property operations, tenant management, rent tracking and administration.</p>
            <ul><li>Property operations</li><li>Tenant management</li><li>Rent tracking</li><li>Administration</li></ul>
            <div className="row"><Button to="/smart-rentals">Explore Smart Rentals</Button><Button to="/contact" variant="ghost">Request a walkthrough</Button></div>
          </div>
          <div className="pp-stage" style={{ ['--accglow' as string]: 'rgb(52 211 169 / 0.28)' }}><SmartRentalsApp /></div>
        </div>

        <div className="showrow showrow--flip" style={{ ['--acc' as string]: '#f5b544' }}>
          <div className="showrow__text">
            <span className="pill"><i />Product concept · not live</span>
            <h2 className="metal">AKAN</h2>
            <p>A writing opportunities and competitions platform connecting writers with funded writing tasks, writing competitions and freelance client work.</p>
            <ul><li>Funded writing tasks</li><li>Writing competitions</li><li>Freelance client work</li></ul>
            <div className="row"><Button to="/akan">Explore AKAN</Button><Button to="/contact" variant="ghost">Request a walkthrough</Button></div>
          </div>
          <div className="pp-stage" style={{ ['--accglow' as string]: 'rgb(245 181 68 / 0.24)' }}><AkanApp /></div>
        </div>
      </section>

      <section className="section wrap">
        <Glass spot={false} className="status" style={{ ['--acc' as string]: 'var(--p-hi)' }}>
          <div>
            <h3>Client projects are listed separately.</h3>
            <p>Work we build for clients, like HMG Realty, belongs to those clients. You will find it under <Link className="link" to="/projects">Projects</Link>.</p>
          </div>
          <div className="row"><Button to="/projects" variant="ghost">See projects</Button></div>
        </Glass>
      </section>
    </>
  )
}
