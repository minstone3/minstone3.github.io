import { Link } from 'react-router-dom'
import factoryImage from '../assets/company-factory.webp'
import precisionImage from '../assets/value-precision.webp'
import efficiencyImage from '../assets/value-efficiency.webp'
import autonomyImage from '../assets/value-autonomy.webp'
import tripleAnyImage from '../assets/vision-triple-any.webp'
import { useLanguage } from '../i18n/LanguageContext'

const valueImages = [precisionImage, efficiencyImage, autonomyImage]

export default function Company() {
  const { t } = useLanguage()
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

          <Link className="robot-jump mono" to="/technology#vln-vla">
            {vision.techLink}
          </Link>
        </div>
      </section>
    </>
  )
}
