import { useState } from 'react'
import visualImage from '../assets/contact-systems.webp'
import pocImage from '../assets/contact-poc.webp'
import integrationImage from '../assets/contact-integration.webp'
import ventureImage from '../assets/contact-venture.webp'
import { useLanguage } from '../i18n/LanguageContext'

const relatedImages = [pocImage, integrationImage, ventureImage]
const CONTACT_EMAIL = 'contact@oaxis.co.kr'

export default function Contact() {
  const { t } = useLanguage()
  const [selectedTopicId, setSelectedTopicId] = useState(t.contact.topics[0].id)
  const [copied, setCopied] = useState(false)

  const selectedTopic =
    t.contact.topics.find((topic) => topic.id === selectedTopicId) ?? t.contact.topics[0]
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(selectedTopic.subject)}`

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      window.prompt(t.contact.copyEmail, CONTACT_EMAIL)
    }
  }

  return (
    <section className="contact page-fill" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-main">
          <div className="contact-copy">
            <p className="mono">{t.contact.kicker}</p>
            <h2 id="contact-title">
              {t.contact.title[0]}
              <br />
              {t.contact.title[1]}
            </h2>
            <p>{t.contact.copy}</p>
            <div className="contact-topics" role="radiogroup" aria-label={t.contact.topicLabel}>
              {t.contact.topics.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  role="radio"
                  aria-checked={selectedTopic.id === topic.id}
                  className={
                    selectedTopic.id === topic.id ? 'contact-topic is-active' : 'contact-topic'
                  }
                  onClick={() => setSelectedTopicId(topic.id)}
                >
                  {topic.label}
                </button>
              ))}
            </div>
            <div className="contact-actions">
              <a className="button" href={mailtoHref}>
                {CONTACT_EMAIL}
              </a>
              <button
                type="button"
                className={copied ? 'contact-copy-btn is-copied' : 'contact-copy-btn'}
                onClick={handleCopyEmail}
              >
                {copied ? t.contact.copiedEmail : t.contact.copyEmail}
              </button>
            </div>
          </div>
          <figure className="contact-visual">
            <img src={visualImage} alt={t.contact.visualAlt} loading="lazy" decoding="async" />
          </figure>
        </div>
        <div className="contact-related">
          {t.contact.related.map((item, index) => (
            <article className="contact-related-card" key={item.title}>
              <figure className="contact-related-image">
                <img src={relatedImages[index]} alt={item.imageAlt} loading="lazy" decoding="async" />
              </figure>
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
