import { Link } from 'react-router-dom'
import heroImage from '../assets/home-hero.webp'
import hybridRadarImage from '../assets/tech-hybrid-radar.webp'
import logisticsImage from '../assets/solution-logistics.webp'
import manufacturingImage from '../assets/solution-manufacturing.webp'
import retailHealthcareImage from '../assets/solution-retail-healthcare.webp'
import robotAmrImage from '../assets/robot-amr.webp'
import dasTerminalImage from '../assets/das-terminal.png'
import dpsTerminalImage from '../assets/dps-terminal.png'
import returnTerminalImage from '../assets/return-terminal.png'
import { useLanguage } from '../i18n/LanguageContext'

const solutionImages = [logisticsImage, manufacturingImage, retailHealthcareImage]
const dasTerminalImages = [dasTerminalImage, dpsTerminalImage, returnTerminalImage]

export default function Home() {
  const { t } = useLanguage()
  const awareness = t.home.awareness
  const robot = t.solutions.robot
  const das = t.solutions.das

  return (
    <>
      <section className="hero page-fill" aria-labelledby="hero-title">
        <figure className="hero-visual">
          <img src={heroImage} alt={t.home.visualAlt} fetchPriority="high" decoding="async" />
        </figure>
        <div className="wrap">
          <div className="hero-copy-col">
            <p className="kicker mono">{t.home.kicker}</p>
            <h1 id="hero-title">
              {t.home.title[0]}
              <br />
              <em>{t.home.title[1]}</em>
            </h1>
            <p className="hero-copy">{t.home.copy}</p>
            <ul className="hero-proofs">
              {t.home.proofs.map((proof) => (
                <li key={proof} className="mono">
                  {proof}
                </li>
              ))}
            </ul>
            <Link className="button" to="/solutions">
              {t.home.cta}
            </Link>
            <p className="hero-note">{t.home.note}</p>
          </div>
        </div>
      </section>

      <section className="section home-awareness" aria-labelledby="home-awareness-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="product-kicker mono">{awareness.kicker}</p>
              <h2 id="home-awareness-title">
                {awareness.title[0]}
                <br />
                {awareness.title[1]}
              </h2>
            </div>
            <p className="section-intro">{awareness.intro}</p>
          </div>
          <div className="awareness-stage">
            <figure className="awareness-visual">
              <img src={hybridRadarImage} alt={awareness.imageAlt} loading="lazy" decoding="async" />
            </figure>
            <div className="awareness-metrics">
              {awareness.metrics.map((metric) => (
                <div className="das-highlight" key={metric.label}>
                  <span className="mono">{metric.label}</span>
                  <strong>{metric.value}</strong>
                  <p>{metric.note}</p>
                </div>
              ))}
            </div>
          </div>
          <Link className="robot-jump mono" to="/technology">
            {awareness.jump}
          </Link>
        </div>
      </section>

      <section className="section robot-solution" aria-labelledby="home-robot-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="product-kicker mono">{robot.kicker}</p>
              <h2 id="home-robot-title">
                {robot.title[0]} {robot.title[1]}
              </h2>
            </div>
            <p className="section-intro">{robot.intro}</p>
          </div>
          <div className="robot-stage">
            <figure className="robot-visual">
              <img src={robotAmrImage} alt={robot.imageAlt} loading="lazy" decoding="async" />
            </figure>
            <ol className="robot-loop">
              {robot.loop.map((step) => (
                <li key={step.number}>
                  <span className="mono">{step.number}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <span>{step.note}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <Link className="robot-jump mono" to="/solutions#robot">
            {robot.jump}
          </Link>
        </div>
      </section>

      <section className="section das-preview" aria-labelledby="home-das-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="product-kicker mono">{das.kicker}</p>
              <h2 id="home-das-title">
                {das.title[0]}
                <br />
                {das.title[1]}
              </h2>
            </div>
            <p className="section-intro">{das.intro}</p>
          </div>
          <div className="das-preview-grid">
            {das.items.map((item, index) => (
              <Link className="das-preview-card" to="/solutions#das" key={item.code}>
                <div className="das-module-head">
                  <span className="das-badge mono">{item.code}</span>
                  <h3>{item.subtitle}</h3>
                </div>
                <p>{item.summary}</p>
                <figure className="das-terminal-frame is-compact">
                  <img src={dasTerminalImages[index]} alt={item.terminalAlt} loading="lazy" decoding="async" />
                </figure>
              </Link>
            ))}
          </div>
          <Link className="robot-jump mono" to="/solutions#das">
            {das.jump}
          </Link>
        </div>
      </section>

      <section className="section" aria-labelledby="home-industries-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 id="home-industries-title">
                {t.solutions.title[0]}
                <br />
                {t.solutions.title[1]}
              </h2>
            </div>
            <p className="section-intro">{t.solutions.intro}</p>
          </div>
          <div className="industry-list home-industries">
            {t.solutions.items.map((item, index) => (
              <Link className="industry" to="/solutions#industries" key={item.number}>
                <figure className="industry-image">
                  <img src={solutionImages[index]} alt={item.imageAlt} loading="lazy" decoding="async" />
                </figure>
                <span className="industry-number">{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="industry-arrow">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
