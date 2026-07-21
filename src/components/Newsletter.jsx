const Newsletter = () => {
  return (
    <section className="newsletter-section">
      <div className="container newsletter-shell">
        <div>
          <p className="eyebrow">Dispatch</p>
          <h2>Receive the next release notes first.</h2>
        </div>
        <form className="newsletter-form">
          <input type="email" placeholder="Email address" />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  )
}

export default Newsletter
