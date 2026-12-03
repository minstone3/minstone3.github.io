import { Fragment, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import ImageLightbox, { type LightboxImage } from '../components/ImageLightbox'
import edgeServerImage from '../assets/tech-edge.webp'
import aiCoreImage from '../assets/tech-ai-core.webp'
import middlewareImage from '../assets/tech-middleware.webp'
import adaptiveCloudImage from '../assets/tech-cloud.webp'
import hybridRadarImage from '../assets/tech-hybrid-radar.webp'
import precisionImage from '../assets/tech-precision.webp'
import onestopImage from '../assets/tech-onestop.webp'
import onsiteImage from '../assets/tech-onsite.webp'
import vlnVlaImage from '../assets/vision-vln-vla.webp'
import aiVoiceImage from '../assets/vision-ai-voice.webp'
import dasUiImage from '../assets/das-ui.webp'
import dasTerminalImage from '../assets/das-terminal.png'
import { useLanguage } from '../i18n/LanguageContext'

const architectureImages = [edgeServerImage, aiCoreImage, middlewareImage, adaptiveCloudImage]
const diffImages = [precisionImage, onestopImage, onsiteImage]
const vlnVlaImages = [vlnVlaImage, aiVoiceImage]

function DiffIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    )
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="7" cy="8" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17" cy="8" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="17" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 9.2 15 9.2M8.4 10.2 10.8 15M15.6 10.2 13.2 15" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 5v2M12 17v2M5 12h2M17 12h2M7.2 7.2l1.4 1.4M15.4 15.4l1.4 1.4M7.2 16.8l1.4-1.4M15.4 8.6l1.4-1.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

export default function Technology() {
  const { t } = useLanguage()
  const { hash } = useLocation()
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null)
  const vlnVla = t.technology.vlnVla

  useEffect(() => {
    if (!hash) return
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [hash])

  return (
    <>
      <section className="section dark-section tech-arch" aria-labelledby="technology-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 id="technology-title">
                {t.technology.title[0]}
                <br />
                {t.technology.title[1]}
              </h2>
            </div>
            <p className="section-intro">{t.technology.intro}</p>
          </div>
          <div className="tech-overview">
            <div className="tech-pillars">
              {t.technology.pillars.map((pillar) => (
                <span className="tech-pillar mono" key={pillar}>
                  {pillar}
                </span>
              ))}
            </div>
            {t.technology.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="architecture mono">
            {t.technology.architecture.map((layer, index) => (
              <Fragment key={layer.title}>
                {index > 0 && <i />}
                <article className="architecture-node">
                  <figure className="architecture-image">
                    <img src={architectureImages[index]} alt={layer.imageAlt} loading="lazy" decoding="async" />
                  </figure>
                  <div className="architecture-copy">
                    {layer.title}
                    <br />
                    <small>{layer.note}</small>
                  </div>
                </article>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      <section className="section tech-hybrid" aria-labelledby="hybrid-title">
        <div className="wrap">
          <div className="products-head">
            <p className="product-kicker mono">{t.technology.hybrid.kicker}</p>
            <h2 id="hybrid-title">{t.technology.hybrid.title}</h2>
            <p className="section-intro software-intro">{t.technology.hybrid.copy}</p>
          </div>
          <div className="tech-hybrid-grid">
            <figure className="tech-hybrid-visual">
              <img src={hybridRadarImage} alt={t.technology.hybrid.imageAlt} loading="lazy" decoding="async" />
            </figure>
            <div className="tech-hybrid-points">
              {t.technology.hybrid.points.map((point) => (
                <article className="tech-hybrid-point" key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                  <p className="tech-hybrid-example">{point.example}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="tech-hybrid-cases">
            {t.technology.hybrid.cases.map((item) => (
              <article className="tech-hybrid-case" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <div className="tech-hybrid-merits">
            {t.technology.hybrid.merits.map((merit) => (
              <article className="tech-hybrid-merit" key={merit.title}>
                <h3>{merit.title}</h3>
                <p>{merit.description}</p>
                <p className="tech-hybrid-example">{merit.example}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tech-vln" id="vln-vla" aria-labelledby="tech-vln-title">
        <div className="wrap">
          <div className="products-head">
            <p className="product-kicker mono">{vlnVla.kicker}</p>
            <h2 id="tech-vln-title">{vlnVla.title}</h2>
            <p className="section-intro software-intro">{vlnVla.copy}</p>
          </div>
          <div className="vision-tech-panel">
            <div className="vision-tech-visuals">
              {vlnVla.visuals.map((visual, index) => (
                <figure
                  className="vision-tech-figure is-zoomable"
                  key={visual.label}
                  role="button"
                  tabIndex={0}
                  title={t.lightbox.zoomHint}
                  onClick={() =>
                    setLightbox({
                      src: vlnVlaImages[index],
                      alt: visual.imageAlt,
                      caption: visual.label,
                    })
                  }
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setLightbox({
                        src: vlnVlaImages[index],
                        alt: visual.imageAlt,
                        caption: visual.label,
                      })
                    }
                  }}
                >
                  <figcaption className="mono">{visual.label}</figcaption>
                  <img
                    src={vlnVlaImages[index]}
                    alt={visual.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ))}
            </div>
            <div className="vision-tech-grid">
              {vlnVla.items.map((item, index) => (
                <article
                  className={index === 1 ? 'vision-tech-card is-accent' : 'vision-tech-card'}
                  key={item.badge}
                >
                  <div className="vision-tech-head">
                    <span className="das-badge mono">{item.badge}</span>
                    <h3>{item.subtitle}</h3>
                  </div>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section tech-das" aria-labelledby="tech-das-title">
        <div className="wrap">
          <div className="products-head">
            <p className="product-kicker mono">{t.technology.das.kicker}</p>
            <h2 id="tech-das-title">{t.technology.das.title}</h2>
            <p className="section-intro software-intro">{t.technology.das.copy}</p>
          </div>
          <div className="tech-hybrid-grid">
            <div className="tech-das-media">
              <figure
                className="das-ui-frame is-zoomable"
                role="button"
                tabIndex={0}
                title={t.lightbox.zoomHint}
                onClick={() =>
                  setLightbox({
                    src: dasUiImage,
                    alt: t.technology.das.uiAlt,
                    caption: t.solutions.das.uiLabel,
                  })
                }
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setLightbox({
                      src: dasUiImage,
                      alt: t.technology.das.uiAlt,
                      caption: t.solutions.das.uiLabel,
                    })
                  }
                }}
              >
                <img src={dasUiImage} alt={t.technology.das.uiAlt} loading="lazy" decoding="async" />
              </figure>
              <figure
                className="das-terminal-frame is-zoomable"
                role="button"
                tabIndex={0}
                title={t.lightbox.zoomHint}
                onClick={() =>
                  setLightbox({
                    src: dasTerminalImage,
                    alt: t.technology.das.terminalAlt,
                    caption: t.solutions.das.terminalLabel,
                  })
                }
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setLightbox({
                      src: dasTerminalImage,
                      alt: t.technology.das.terminalAlt,
                      caption: t.solutions.das.terminalLabel,
                    })
                  }
                }}
              >
                <img src={dasTerminalImage} alt={t.technology.das.terminalAlt} loading="lazy" decoding="async" />
              </figure>
            </div>
            <div className="tech-hybrid-points">
              {t.technology.das.points.map((point) => (
                <article className="tech-hybrid-point" key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                  <p className="tech-hybrid-example">{point.example}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="tech-hybrid-cases">
            {t.technology.das.synergies.map((item) => (
              <article className="tech-hybrid-case" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tech-diff" aria-labelledby="diff-title">
        <div className="wrap">
          <div className="products-head">
            <p className="product-kicker mono">{t.technology.diff.kicker}</p>
            <h2 id="diff-title">{t.technology.diff.title}</h2>
            <p className="section-intro software-intro">{t.technology.diff.intro}</p>
          </div>
          <div className="diff-grid">
            {t.technology.diff.items.map((item, index) => (
              <article className="diff-card" key={item.title}>
                <div className="diff-copy">
                  <span className="diff-icon">
                    <DiffIcon index={index} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <figure className="diff-image">
                  <img src={diffImages[index]} alt={item.imageAlt} loading="lazy" decoding="async" />
                </figure>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </>
  )
}
