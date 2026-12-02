import { useState } from 'react'
import factoryImage from '../assets/company-factory.webp'
import precisionImage from '../assets/value-precision.webp'
import efficiencyImage from '../assets/value-efficiency.webp'
import autonomyImage from '../assets/value-autonomy.webp'
import tripleAnyImage from '../assets/vision-triple-any.webp'
import vlnVlaImage from '../assets/vision-vln-vla.webp'
import aiVoiceImage from '../assets/vision-ai-voice.webp'
import ImageLightbox, { type LightboxImage } from '../components/ImageLightbox'
import { useLanguage } from '../i18n/LanguageContext'

const valueImages = [precisionImage, efficiencyImage, autonomyImage]
const visionTechImages = [vlnVlaImage, aiVoiceImage]

export default function Company() {
  const { t } = useLanguage()
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null)
  const vision = t.company.vision

  return (
    <>
      <section className="section page-fill" aria-labelledby="company-title">
        <div className="wrap">
          <div className="company-intro">
            <div>
              <h2 id="company-title">
                {t.company.title[0]}
                <br />
                {t.company.title[1]}
              </h2>
              <p className="section-intro">{t.company.intro}</p>
            </div>
            <figure className="company-visual media-blend">
              <img src={factoryImage} alt={t.company.factoryAlt} loading="lazy" decoding="async" />
            </figure>
          </div>
          <div className="values">
            {t.company.values.map((value, index) => (
              <article className="value" key={value.number}>
                <figure className="value-image">
                  <img src={valueImages[index]} alt={value.imageAlt} loading="lazy" decoding="async" />
                </figure>
                <div className="value-body">
                  <span className="value-number mono">{value.number}</span>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section company-vision" id="vision" aria-labelledby="company-vision-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="product-kicker mono">{vision.kicker}</p>
              <h2 id="company-vision-title">
                {vision.title[0]}
                <br />
                {vision.title[1]}
              </h2>
            </div>
            <p className="section-intro">{vision.intro}</p>
          </div>

          <div className="vision-stage">
            <figure className="vision-stage-visual">
              <img
                src={tripleAnyImage}
                alt={vision.stageImageAlt}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="vision-stack">
              {vision.threeAny.map((item) => (
                <article className="vision-card" key={item.word}>
                  <div className="vision-card-top">
                    <span className="vision-num mono">{item.number}</span>
                    <strong className="vision-word">{item.word}</strong>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="vision-tech-panel">
            <p className="vision-tech-kicker mono">{vision.techKicker}</p>
            <div className="vision-tech-visuals">
              {vision.techVisuals.map((visual, index) => (
                <figure
                  className="vision-tech-figure is-zoomable"
                  key={visual.label}
                  role="button"
                  tabIndex={0}
                  title={t.lightbox.zoomHint}
                  onClick={() =>
                    setLightbox({
                      src: visionTechImages[index],
                      alt: visual.imageAlt,
                      caption: visual.label,
                    })
                  }
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setLightbox({
                        src: visionTechImages[index],
                        alt: visual.imageAlt,
                        caption: visual.label,
                      })
                    }
                  }}
                >
                  <figcaption className="mono">{visual.label}</figcaption>
                  <img
                    src={visionTechImages[index]}
                    alt={visual.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ))}
            </div>
            <div className="vision-tech-grid">
              {vision.vlnVla.map((item, index) => (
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
      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </>
  )
}
