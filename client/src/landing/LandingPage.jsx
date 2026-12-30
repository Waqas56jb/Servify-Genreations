const services = [
  { icon: '🧹', title: 'Cleaning', text: 'Regular and deep cleaning by trusted pros.' },
  { icon: '🔧', title: 'Plumbing', text: 'Leaks, clogs and installs, fixed fast.' },
  { icon: '💡', title: 'Electrical', text: 'Wiring and fixtures by licensed electricians.' },
  { icon: '❄️', title: 'AC Repair', text: 'Servicing and repair for any season.' },
]

const steps = [
  { title: 'Choose a service', text: 'Pick what you need and see the price upfront.' },
  { title: 'Get matched', text: 'We send a verified pro near you.' },
  { title: 'Relax', text: 'The job gets done. Pay when it is finished.' },
]

function LandingPage() {
  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#" className="logo">Serv<span>ify</span></a>
          <nav>
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#contact" className="btn">Book now</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <h1>Home services you can <span>trust</span></h1>
          <p>Book vetted local pros for cleaning, repairs and more, in minutes.</p>
          <a href="#services" className="btn btn-lg">Get started</a>
        </div>
      </section>

      <section id="services" className="container section">
        <h2>Our services</h2>
        <div className="grid">
          {services.map((s) => (
            <div className="card" key={s.title}>
              <div className="icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="section soft">
        <div className="container">
          <h2>How it works</h2>
          <div className="grid">
            {steps.map((s, i) => (
              <div className="step" key={s.title}>
                <div className="num">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="container section">
        <div className="cta">
          <h2>Ready to get it done?</h2>
          <p>Book your first service today.</p>
          <a href="#services" className="btn btn-light">Book a service</a>
        </div>
      </section>

      <footer>© 2026 Servify. All rights reserved.</footer>
    </>
  )
}

export default LandingPage
