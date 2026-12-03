import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ImageLightbox, { type LightboxImage } from '../components/ImageLightbox'
import logisticsImage from '../assets/solution-logistics.webp'
import manufacturingImage from '../assets/solution-manufacturing.webp'
import retailHealthcareImage from '../assets/solution-retail-healthcare.webp'
import scaleImage from '../assets/solution-scale.webp'
import robotAmrImage from '../assets/robot-amr.webp'
import robotCartImage from '../assets/robot-cart.webp'
import robotImsImage from '../assets/robot-ims.webp'
import robotKioskImage from '../assets/robot-kiosk.webp'
import hybridRadarImage from '../assets/tech-hybrid-radar.webp'
import dasUiImage from '../assets/das-ui.webp'
import dasTerminalImage from '../assets/das-terminal.png'
import dpsUiImage from '../assets/dps-ui.webp'
import dpsTerminalImage from '../assets/dps-terminal.png'
import returnUiImage from '../assets/return-ui.webp'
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
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null)
  const [activeDasIndex, setActiveDasIndex] = useState(0)
  const awareness = t.solutions.awareness
  const robot = t.solutions.robot
  const das = t.solutions.das
  const activeDas = das.items[activeDasIndex] ?? das.items[0]
  const activeDasMedia = dasMedia[activeDasIndex] ?? dasMedia[0]

  useEffect(() => {
    if (!hash) return
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [hash])

  return (
    <>
    <section className="section awareness-solution" id="awareness" aria-labelledby="awareness-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="product-kicker mono">{awareness.kicker}</p>
            <h2 id="awareness-title">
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

        <Link className="robot-jump mono" to="/products#hardware">
          {awareness.hardwareLink}
        </Link>
      </div>
    </section>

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

        <div className="robot-grid">
          {robot.items.map((item, index) => (
            <article className="robot-card" key={item.title}>
              <figure
                className={
                  index === 0 ? 'robot-card-image' : 'robot-card-image is-ui is-zoomable'
                }
                onClick={
                  index === 0
                    ? undefined
                    : () =>
                        setLightbox({
                          src: robotImages[index],
                          alt: item.imageAlt,
                          caption: item.title,
                        })
                }
                role={index === 0 ? undefined : 'button'}
                tabIndex={index === 0 ? undefined : 0}
                onKeyDown={
                  index === 0
                    ? undefined
                    : (event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          setLightbox({
                            src: robotImages[index],
                            alt: item.imageAlt,
                            caption: item.title,
                          })
                        }
                      }
                }
                title={index === 0 ? undefined : t.lightbox.zoomHint}
              >
                <img src={robotImages[index]} alt={item.imageAlt} loading="lazy" decoding="async" />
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

        <div className="das-stage">
          <div className="das-tabs" role="tablist" aria-label={das.kicker}>
            {das.items.map((item, index) => (
              <button
                key={item.code}
                type="button"
                role="tab"
                id={`das-tab-${item.code.toLowerCase()}`}
                aria-selected={activeDasIndex === index}
                aria-controls="das-tabpanel"
                className={activeDasIndex === index ? 'das-tab is-active' : 'das-tab'}
                onClick={() => setActiveDasIndex(index)}
              >
                <span className="das-tab-code mono">{item.code}</span>
                <strong>{item.subtitle}</strong>
              </button>
            ))}
          </div>

          <article
            className="das-module"
            id="das-tabpanel"
            role="tabpanel"
            aria-labelledby={`das-tab-${activeDas.code.toLowerCase()}`}
          >
            <div className="das-module-copy">
              <div className="das-module-head">
                <span className="das-badge mono">{activeDas.code}</span>
                <h3>{activeDas.subtitle}</h3>
              </div>
              <p className="das-module-summary">{activeDas.summary}</p>
              <ul className="robot-points">
                {activeDas.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div className="das-module-media">
              <figure
                className="das-ui-frame is-zoomable"
                role="button"
                tabIndex={0}
                title={t.lightbox.zoomHint}
                onClick={() =>
                  setLightbox({
                    src: activeDasMedia.ui,
                    alt: activeDas.uiAlt,
                    caption: `${activeDas.code} ${activeDas.subtitle} — ${das.uiLabel}`,
                  })
                }
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setLightbox({
                      src: activeDasMedia.ui,
                      alt: activeDas.uiAlt,
                      caption: `${activeDas.code} ${activeDas.subtitle} — ${das.uiLabel}`,
                    })
                  }
                }}
              >
                <figcaption className="mono">{das.uiLabel}</figcaption>
                <img src={activeDasMedia.ui} alt={activeDas.uiAlt} loading="lazy" decoding="async" />
              </figure>
              <figure
                className="das-terminal-frame is-zoomable"
                role="button"
                tabIndex={0}
                title={t.lightbox.zoomHint}
                onClick={() =>
                  setLightbox({
                    src: activeDasMedia.terminal,
                    alt: activeDas.terminalAlt,
                    caption: `${activeDas.code} ${activeDas.subtitle} — ${das.terminalLabel}`,
                  })
                }
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setLightbox({
                      src: activeDasMedia.terminal,
                      alt: activeDas.terminalAlt,
                      caption: `${activeDas.code} ${activeDas.subtitle} — ${das.terminalLabel}`,
                    })
                  }
                }}
              >
                <figcaption className="mono">{das.terminalLabel}</figcaption>
                <img
                  src={activeDasMedia.terminal}
                  alt={activeDas.terminalAlt}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>
          </article>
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
          <figure className="stat">
            <img src={scaleImage} alt={t.solutions.statAlt} loading="lazy" decoding="async" />
            <div className="stat-copy">
              <strong>10,000+</strong>
              <span>{t.solutions.stat}</span>
            </div>
          </figure>
        </div>
      </div>
    </section>
    <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </>
  )
}
