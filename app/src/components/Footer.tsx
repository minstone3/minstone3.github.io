import { NavLink } from 'react-router-dom'
import Logo from './Logo'
import { useLanguage } from '../i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <NavLink className="footer-logo" to="/" end aria-label={t.nav.homeAria}>
              <Logo />
            </NavLink>
            <span className="footer-tagline mono">{t.footer.tagline}</span>
          </div>
          <nav className="footer-nav" aria-label={t.nav.menuAria}>
            <NavLink to="/company">{t.nav.company}</NavLink>
            <NavLink to="/products">{t.nav.products}</NavLink>
            <NavLink to="/technology">{t.nav.technology}</NavLink>
            <NavLink to="/solutions">{t.nav.solutions}</NavLink>
            <NavLink to="/solutions#das">{t.footer.sortingLink}</NavLink>
            <NavLink to="/contact">{t.nav.contact}</NavLink>
          </nav>
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">{t.footer.copyright}</span>
          <a className="footer-email mono" href="mailto:contact@oaxis.co.kr">
            contact@oaxis.co.kr
          </a>
        </div>
      </div>
    </footer>
  )
}
