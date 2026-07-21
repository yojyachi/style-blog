import { FiInstagram, FiSend, FiMail, FiMapPin } from 'react-icons/fi'

const Contact = () => {
  return (
    <main className="container section-space contact-layout">
      <section>
        <p className="eyebrow">Contact</p>
        <h1>Reach the studio.</h1>
        <p className="hero-text">
          For press, collaborations, or editorial inquiries, write to the AUREL studio.
        </p>
        <div className="contact-list">
          <a href="mailto:studio@aurelbrand.com"><FiMail /> studio@aurelbrand.com</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer"><FiInstagram /> @aurel.brand</a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer"><FiSend /> @aurel.brand</a>
          <span><FiMapPin /> 17 Mercer Lane, Tokyo / London</span>
        </div>
      </section>

      <section className="contact-card">
        <h2>Send a note</h2>
        <form className="contact-form">
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />
          <textarea rows="5" placeholder="Message" />
          <button type="submit" className="button-primary">Submit</button>
        </form>
      </section>
    </main>
  )
}

export default Contact
