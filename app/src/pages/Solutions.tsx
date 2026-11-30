import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logisticsImage from '../assets/solution-logistics.jpg'
import manufacturingImage from '../assets/solution-manufacturing.jpg'
import retailHealthcareImage from '../assets/solution-retail-healthcare.jpg'
import scaleImage from '../assets/solution-scale.jpg'
import robotAmrImage from '../assets/robot-amr.jpg'
import robotCartImage from '../assets/robot-cart.jpg'
import robotImsImage from '../assets/robot-ims.png'
import robotKioskImage from '../assets/robot-kiosk.png'
import dasUiImage from '../assets/das-ui.png'
import dasTerminalImage from '../assets/das-terminal.png'
import dpsUiImage from '../assets/dps-ui.png'
import dpsTerminalImage from '../assets/dps-terminal.png'
import returnUiImage from '../assets/return-ui.png'
import returnTerminalImage from '../assets/return-terminal.png'
import { useLanguage } from '../i18n/LanguageContext'

const solutionImages = [logisticsImage, manufacturingImage, retailHealthcareImage]
const robotImages = [robotCartImage, robotImsImage, robotKioskImage]
const dasMedia = [
  { ui: dasUiImage, terminal: dasTerminalImage },
  { ui: dpsUiImage, terminal: dpsTerminalImage },
  { ui: returnUiImage, terminal: returnTerminalImage },
]

export default function Solutions() {
  const { t } = useLanguage()
  const { hash } = useLocation()
  const robot = t.solutions.robot
  const das = t.solutions.das

  useEffect(() => {
    if (!hash) return
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [hash])

  return (
    <>
    <section className="section robot-solution" id="robot" aria-labelledby="robot-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="product-kicker mono">{robot.kicker}</p>
            <h2 id="robot-title">
              {robot.title[0]} {robot.title[1]}
            </h2>
          </div>
          <p className="section-intro">{robot.intro}</p>
        </div>

        <div className="robot-stage">
          <figure className="robot-visual">
            <img src={robotAmrImage} alt={robot.imageAlt} />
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

        <div className="robot-grid">
          {robot.items.map((item, index) => (
            <article className="robot-card" key={item.title}>
              <figure className={index === 0 ? 'robot-card-image' : 'robot-card-image is-ui'}>
                <img src={robotImages[index]} alt={item.imageAlt} />
              </figure>
              <div className="robot-card-body">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="robot-points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>

    <section className="section das-solution" id="das" aria-labelledby="das-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="product-kicker mono">{das.kicker}</p>
            <h2 id="das-title">
              {das.title[0]}
              <br />
              {das.title[1]}
            </h2>
          </div>
          <p className="section-intro">{das.intro}</p>
        </div>

        <div className="das-highlights">
          {das.highlights.map((item) => (
            <div className="das-highlight" key={item.label}>
              <span className="mono">{item.label}</span>
              <strong>{item.value}</strong>
              <p>{item.note}</p>
            </div>
          ))}
        </div>

        <div className="das-modules">
          {das.items.map((item, index) => (
            <article className="das-module" key={item.code}>
              <div className="das-module-copy">
                <div className="das-module-head">
                  <span className="das-badge mono">{item.code}</span>
                  <h3>{item.subtitle}</h3>
                </div>
                <p className="das-module-summary">{item.summary}</p>
                <ul className="robot-points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="das-module-media">
                <figure className="das-ui-frame">
                  <figcaption className="mono">{das.uiLabel}</figcaption>
                  <img src={dasMedia[index].ui} alt={item.uiAlt} />
                </figure>
                <figure className="das-terminal-frame">
                  <figcaption className="mono">{das.terminalLabel}</figcaption>
                  <img src={dasMedia[index].terminal} alt={item.terminalAlt} />
                </figure>
              </div>
            </article>
          ))}
        </div>

        <div className="das-supply">
          <div className="das-supply-head">
            <div>
              <p className="product-kicker mono">{das.supply.kicker}</p>
              <h3>{das.supply.title}</h3>
            </div>
            <p className="section-intro">{das.supply.intro}</p>
          </div>
          <div className="das-supply-groups">
            {das.supply.groups.map((group) => (
              <div
                className={
                  group.items.some((entry) => entry.featured)
                    ? 'das-supply-group is-total'
                    : 'das-supply-group'
                }
                key={group.kind}
              >
                <p className="das-supply-kind mono">{group.kind}</p>
                <ul className="das-supply-list">
                  {group.items.map((entry) => (
                    <li className={entry.featured ? 'is-featured' : undefined} key={entry.pattern}>
                      <strong className="mono">{entry.pattern}</strong>
                      <span>{entry.scope}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="das-footnote">{das.supply.note}</p>
        </div>
      </div>
    </section>

    <section className="section" id="industries" aria-labelledby="solutions-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <h2 id="solutions-title">
              {t.solutions.title[0]}
              <br />
              {t.solutions.title[1]}
            </h2>
          </div>
          <p className="section-intro">{t.solutions.intro}</p>
        </div>
        <div className="industries">
          <div className="industry-list">
            {t.solutions.items.map((item, index) => (
              <Link className="industry" to="/contact" key={item.number}>
                <figure className="industry-image">
                  <img src={solutionImages[index]} alt={item.imageAlt} />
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
          <figure className="stat">
            <img src={scaleImage} alt={t.solutions.statAlt} />
            <div className="stat-copy">
              <strong>10,000+</strong>
              <span>{t.solutions.stat}</span>
            </div>
          </figure>
        </div>
      </div>
    </section>
    </>
  )
}
