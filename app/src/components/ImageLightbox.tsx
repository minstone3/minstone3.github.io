import { useEffect } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

export type LightboxImage = {
  src: string
  alt: string
  caption?: string
}

type ImageLightboxProps = {
  image: LightboxImage | null
  onClose: () => void
}

export default function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  const { t } = useLanguage()

  useEffect(() => {
    if (!image) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [image, onClose])

  if (!image) return null

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={image.caption ?? image.alt}
      onClick={onClose}
    >
      <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="lightbox-close mono"
          onClick={onClose}
          aria-label={t.lightbox.close}
        >
          {t.lightbox.close} ×
        </button>
        <figure className="lightbox-figure">
          <img src={image.src} alt={image.alt} />
          {image.caption ? <figcaption>{image.caption}</figcaption> : null}
        </figure>
      </div>
    </div>
  )
}
