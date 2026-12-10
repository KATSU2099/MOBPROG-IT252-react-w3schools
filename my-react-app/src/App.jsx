import { lazy, Suspense, useCallback, useContext, useEffect, useMemo } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import { ThemeContext } from './context/ThemeContext.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const Gallery = lazy(() => import('./pages/Gallery.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))

const pageTitles = { '/': 'Home', '/gallery': 'Gallery', '/contact': 'Guestbook' }

const NotFound = () => (
  <section>
    <h1 className="page-title">Page not found</h1>
    <p>That page does not exist. Use the menu above to go back.</p>
  </section>
)

const App = () => {
  const { isDark, dispatch } = useContext(ThemeContext)
  const { pathname } = useLocation()

  const links = useMemo(
    () => [
      { to: '/', label: 'Home' },
      { to: '/gallery', label: 'Gallery' },
      { to: '/contact', label: 'Guestbook' },
    ],
    [],
  )

  const toggleTheme = useCallback(() => dispatch({ type: 'TOGGLE' }), [dispatch])

  useEffect(() => {
    document.title = `${pageTitles[pathname] ?? 'Page not found'} | My Personal Profile`
  }, [pathname])

  const shellStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    colorScheme: isDark ? 'dark' : 'light',
  }

  return (
    <div style={shellStyle}>
      <Header links={links} isDark={isDark} onToggleTheme={toggleTheme} />
      <main className="container" style={{ flex: 1 }}>
        <Suspense fallback={<p role="status">Loading page...</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export default App
