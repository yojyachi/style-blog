import { Link } from 'react-router-dom'

const About = () => {
  return (
    <main className="container section-space">
      <section className="about-grid">
        <div>
          <p className="eyebrow">About the label</p>
          <h1>Original by design, adaptive by instinct.</h1>
          <p className="hero-text">
            AUREL is a fictional streetwear brand born from the idea that clothing should feel like a private signal in a crowded city. Its world is shaped by skate culture, vintage utility, Japanese street fashion, and a modern monochrome eye.
          </p>
        </div>
        <div className="about-card">
          <h3>Brand story</h3>
          <p>AUREL began as a quiet experiment between two cities: one that moves quickly and one that listens carefully.</p>
        </div>
      </section>

      <section className="section-space about-grid">
        <div className="about-card">
          <h3>Mission</h3>
          <p>To create garments and stories that feel precise, timeless, and emotionally resonant.</p>
        </div>
        <div className="about-card">
          <h3>Vision</h3>
          <p>To build a global culture of subtle confidence through fashion, audio, and editorial storytelling.</p>
        </div>
      </section>

      <section className="section-space">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Team</p>
            <h2>People behind the journal</h2>
          </div>
        </div>
        <div className="team-grid">
          {['Mina Sol — Creative Director', 'Ryo Tanaka — Brand Strategist', 'Lina Cho — Editorial Lead'].map((person) => (
            <div key={person} className="about-card">
              <h3>{person.split(' — ')[0]}</h3>
              <p>{person.split(' — ')[1]}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="pagination">
        <Link to="/blog" className="text-link">
          Browse the journal
        </Link>
      </div>
    </main>
  )
}

export default About
