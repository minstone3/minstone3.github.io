import { Link, Outlet, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import { useLanguage } from './i18n/LanguageContext'

export default function Layout() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const showCtaBand =
    pathname !== '/contact' && pathname !== '/news/login' && pathname !== '/news/write'

  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      {showCtaBand ? (
        <section className="site-cta-band" aria-label={t.footer.ctaBand.button}>
          <div className="wrap">
            <div className="site-cta-copy">
              <p className="mono">{t.footer.ctaBand.kicker}</p>
              <strong>{t.footer.ctaBand.title}</strong>
            </div>
            <Link className="button" to="/contact">
              {t.footer.ctaBand.button}
            </Link>
          </div>
        </section>
      ) : null}
      <Footer />
    </>
  )
}
