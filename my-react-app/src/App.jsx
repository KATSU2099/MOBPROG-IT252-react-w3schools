import { lazy, Suspense } from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'

const Home = lazy(() => import('./pages/Home.jsx'))
const Gallery = lazy(() => import('./pages/Gallery.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))

const App = () => (
  <>
    <header>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/gallery">Gallery</NavLink>
        <NavLink to="/contact">Guestbook</NavLink>
      </nav>
    </header>
    <main>
      <Suspense fallback={<p>Loading...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </main>
  </>
)

export default App