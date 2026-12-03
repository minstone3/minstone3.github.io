import { Link } from 'react-router-dom'
import heroImage from '../assets/home-hero.webp'
import hybridRadarImage from '../assets/tech-hybrid-radar.webp'
import robotAmrImage from '../assets/robot-amr.webp'
import dasUiImage from '../assets/das-ui.webp'
import logisticsImage from '../assets/solution-logistics.webp'
import manufacturingImage from '../assets/solution-manufacturing.webp'
import retailHealthcareImage from '../assets/solution-retail-healthcare.webp'
import { useLanguage } from '../i18n/LanguageContext'

const pillarImages = [hybridRadarImage, robotAmrImage, dasUiImage]
const solutionImages = [logisticsImage, manufacturingImage, retailHealthcareImage]

export default function Home() {
  const { t } = useLanguage()
  const pillars = t.home.pillars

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

      <section className="section home-pillars-section" aria-labelledby="home-pillars-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="product-kicker mono">{pillars.kicker}</p>
              <h2 id="home-pillars-title">
                {pillars.title[0]}
                <br />
                {pillars.title[1]}
              </h2>
            </div>
            <p className="section-intro">{pillars.intro}</p>
          </div>
          <div className="home-pillars">
            {pillars.items.map((item, index) => (
              <Link className="home-pillar-card" to={`/solutions#${item.id}`} key={item.id}>
                <figure className={index === 2 ? 'home-pillar-image is-ui' : 'home-pillar-image'}>
                  <img
                    src={pillarImages[index]}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <div className="home-pillar-body">
                  <div className="home-pillar-meta mono">
                    <span>{item.number}</span>
                    <span>{item.badge}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="home-pillar-foot">
                    <span className="home-pillar-metric mono">{item.metric}</span>
                    <span className="home-pillar-more mono">{pillars.more}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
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
                  <img
                    src={solutionImages[index]}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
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
