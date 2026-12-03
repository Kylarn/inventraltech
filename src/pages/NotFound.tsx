import Button from '../components/Button'

export default function NotFound() {
  return (
    <section className="wrap lost">
      <h1 className="metal">That page does not exist.</h1>
      <p className="lede">The link may be old or mistyped. Head back to the start, or tell us what you were looking for.</p>
      <div className="row"><Button to="/">Back to home</Button><Button to="/contact" variant="ghost">Contact us</Button></div>
    </section>
  )
}
