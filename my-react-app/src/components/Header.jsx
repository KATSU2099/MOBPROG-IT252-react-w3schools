import { NavLink } from 'react-router-dom'
import styles from './Header.module.css'

const Header = ({ links, isDark, onToggleTheme }) => (
  <header className={styles.header}>
    <div className={styles.inner}>
      <NavLink to="/" className={styles.brand}>
        My Profile
      </NavLink>
      <nav className={styles.nav} aria-label="Main navigation">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <button type="button" className={styles.toggle} onClick={onToggleTheme}>
        {isDark ? 'Light mode' : 'Dark mode'}
      </button>
    </div>
  </header>
)

export default Header
