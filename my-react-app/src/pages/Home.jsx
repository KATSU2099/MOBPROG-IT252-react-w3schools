import { useMemo, useState } from 'react';
import { ThemeProvider, useTheme } from '../context/ThemeContext';
import ProjectCard from '../components/ProjectCard';
import LegacyBadge from '../components/LegacyBadge';
import '../styles/global.css';
import '../styles/variables.scss';

const PROFILE = {
  name: 'Adore Sander L. Lapira',
  program: 'BS Information Technology',
  level: '2nd Year Undergraduate',
  institution: 'Asia Pacific College',
  department: 'School of Computing and Information Technologies',
  campus: 'Magallanes, Makati City',
  course: 'MOBPROG-IT252',
  github: 'KATSU2099',
  summary:
    'Second-year BS Information Technology student at Asia Pacific College in Magallanes, Makati City, with interests in frontend development, relational databases, UI/UX design, solving problems with algorithms, and embedded hardware systems.',
};

const PROJECTS = [
  { id: 1, title: 'Personal Profile Portfolio', course: 'Mobile Programming', techStack: ['React', 'Sass', 'Vite'], isCompleted: false },
  { id: 2, title: 'Responsive Landing Page', course: 'Frontend Engineering', techStack: ['HTML5', 'CSS3', 'Flexbox'], isCompleted: true },
  { id: 3, title: 'Library Management Database', course: 'Relational Databases', techStack: ['MySQL', 'SQL', 'ER Modeling'], isCompleted: true },
  { id: 4, title: 'Mobile App UI/UX Prototype', course: 'UI/UX Design', techStack: ['Figma', 'Wireframing', 'Usability Testing'], isCompleted: true },
  { id: 5, title: 'Sorting Algorithm Visualizer', course: 'Algorithms', techStack: ['JavaScript', 'Big-O Analysis'], isCompleted: true },
  { id: 6, title: 'Arduino Sensor Monitor', course: 'Embedded Hardware', techStack: ['Arduino', 'C++', 'Sensors'], isCompleted: false },
];

const mono = "ui-monospace, 'Courier New', monospace";

const styles = {
  page: { minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)', fontFamily: 'system-ui, sans-serif', textAlign: 'left' },
  banner: { background: '#003366', color: '#f2a900', textAlign: 'center', padding: '0.6rem 1rem', fontWeight: 600 },
  nav: { background: '#1a1a1a', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', padding: '1rem 1.5rem' },
  brand: { margin: 0, fontSize: '1.3rem' },
  links: { display: 'flex', alignItems: 'center', gap: '1rem' },
  link: { color: '#ffffff', textDecoration: 'none' },
  themeBtn: { background: '#f2a900', color: '#003366', border: 'none', borderRadius: '6px', padding: '0.5rem 1rem', fontWeight: 700, cursor: 'pointer' },
  main: { maxWidth: '1000px', margin: '0 auto', padding: '1.5rem' },
  hero: { display: 'flex', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '2.5rem' },
  card: { background: 'var(--surface)', border: '1px solid var(--border)', borderTop: '4px solid #f2a900', borderRadius: '10px', padding: '1.75rem', boxShadow: '0 6px 18px rgba(0, 34, 68, 0.08)' },
  heroName: { margin: '0 0 1rem', fontSize: '2.4rem', lineHeight: 1.1, color: 'var(--heading)' },
  summary: { margin: '0 0 1.5rem', lineHeight: 1.6, color: 'var(--muted)' },
  btnRow: { display: 'flex', flexWrap: 'wrap', gap: '0.75rem' },
  btnPrimary: { display: 'inline-block', background: '#1a2a6c', color: '#ffffff', textDecoration: 'none', borderRadius: '6px', padding: '0.65rem 1.1rem', fontWeight: 600 },
  btnAccent: { display: 'inline-block', background: '#f2a900', color: '#1a2a6c', textDecoration: 'none', borderRadius: '6px', padding: '0.65rem 1.1rem', fontWeight: 600 },
  btnOutline: { display: 'inline-block', background: 'var(--surface)', color: 'var(--heading)', textDecoration: 'none', border: '1px solid var(--border)', borderRadius: '6px', padding: '0.65rem 1.1rem', fontWeight: 600 },
  label: { fontFamily: mono, fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', margin: '0 0 0.35rem' },
  panelValue: { margin: '0 0 0.25rem', fontWeight: 700, color: 'var(--heading)' },
  panelText: { margin: 0, color: 'var(--muted)', lineHeight: 1.5 },
  divider: { border: 'none', borderTop: '1px solid var(--border)', margin: '1.25rem 0' },
  section: { marginBottom: '2.5rem' },
  filters: { display: 'flex', gap: '0.75rem', marginBottom: '1rem' },
  filterBtn: (active) => ({
    background: active ? '#f2a900' : '#003366',
    color: active ? '#003366' : '#ffffff',
    border: 'none',
    borderRadius: '6px',
    padding: '0.6rem 1rem',
    fontWeight: 600,
    cursor: 'pointer',
  }),
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' },
  detail: { marginTop: '1rem', padding: '1rem 1.25rem', background: 'var(--surface)', border: '1px solid var(--border)', borderLeft: '5px solid #f2a900', borderRadius: '8px' },
  closeBtn: { background: '#003366', color: '#ffffff', border: 'none', borderRadius: '6px', padding: '0.4rem 0.9rem', cursor: 'pointer' },
  footer: { textAlign: 'center', padding: '1.5rem', opacity: 0.7 },
};

function Portfolio() {
  const { state, dispatch } = useTheme();
  const dark = state.darkMode;
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const visible = useMemo(
    () => (filter === 'completed' ? PROJECTS.filter((p) => p.isCompleted) : PROJECTS),
    [filter]
  );

  const themeVars = {
    '--bg': dark ? '#0f1724' : '#f7f8fd',
    '--surface': dark ? '#1b2638' : '#ffffff',
    '--text': dark ? '#e8eef7' : '#142238',
    '--heading': dark ? '#9ec5ff' : '#1a2a6c',
    '--muted': dark ? '#aab7cc' : '#4b5d78',
    '--border': dark ? '#33415a' : '#d0d7e2',
  };

  return (
    <div style={{ ...styles.page, ...themeVars }}>
      <div style={styles.banner}>
        BSIT 2nd Year | {PROFILE.institution} ({PROFILE.campus})
      </div>

      <header style={styles.nav}>
        <h1 style={styles.brand}>{PROFILE.name} | APC</h1>
        <nav style={styles.links}>
          <a href="#projects" style={styles.link}>Projects</a>
          <a href="#contact" style={styles.link}>Contact</a>
          <button type="button" style={styles.themeBtn} onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
            {dark ? 'Light' : 'Dark'}
          </button>
        </nav>
      </header>

      <main style={styles.main}>
        <section style={styles.hero}>
          <div style={{ ...styles.card, flex: '2 1 380px' }}>
            <h2 style={styles.heroName}>{PROFILE.name}</h2>
            <p style={styles.summary}>{PROFILE.summary}</p>
            <div style={styles.btnRow}>
              <a href="#projects" style={styles.btnPrimary} onClick={() => setFilter('all')}>View All Projects</a>
              <a href="#contact" style={styles.btnAccent}>Send an Inquiry</a>
              <a href={`https://github.com/${PROFILE.github}`} target="_blank" rel="noreferrer" style={styles.btnOutline}>
                GitHub (@{PROFILE.github})
              </a>
            </div>
          </div>

          <aside style={{ ...styles.card, flex: '1 1 280px' }}>
            <p style={styles.label}>Academic Profile</p>
            <p style={styles.panelValue}>{PROFILE.program}</p>
            <p style={styles.panelText}>{PROFILE.level}</p>
            <hr style={styles.divider} />
            <p style={styles.label}>Institution</p>
            <p style={{ ...styles.panelValue, marginBottom: '1rem' }}>{PROFILE.institution}</p>
            <p style={styles.label}>Department &amp; Campus</p>
            <p style={styles.panelText}>{PROFILE.department}, {PROFILE.campus}</p>
          </aside>
        </section>

        <section id="projects" style={styles.section}>
          <h2>Projects</h2>
          <div style={styles.filters}>
            <button type="button" style={styles.filterBtn(filter === 'all')} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
              All Projects
            </button>
            <button type="button" style={styles.filterBtn(filter === 'completed')} aria-pressed={filter === 'completed'} onClick={() => setFilter('completed')}>
              Completed Only
            </button>
          </div>

          <div style={styles.grid}>
            {visible.map((p) => (
              <ProjectCard
                key={p.id}
                title={p.title}
                course={p.course}
                techStack={p.techStack}
                isCompleted={p.isCompleted}
                onSelect={setSelected}
              />
            ))}
          </div>

          {selected && (
            <div style={styles.detail}>
              <h3 style={{ marginTop: 0 }}>{selected.title}</h3>
              <p>Subject: {selected.course}</p>
              <p>Tech: {selected.techStack.join(', ')}</p>
              <p>Status: {selected.isCompleted ? 'Completed' : 'In progress'}</p>
              <button type="button" style={styles.closeBtn} onClick={() => setSelected(null)}>Close</button>
            </div>
          )}
        </section>

        <section style={styles.section}>
          <h2>About Me</h2>
          <LegacyBadge name={PROFILE.name} program={PROFILE.program} course={PROFILE.course} github={PROFILE.github} />
        </section>

        <section id="contact" style={styles.section}>
          <h2>Contact</h2>
          <p>
            Send an inquiry through GitHub:{' '}
            <a href={`https://github.com/${PROFILE.github}`} target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>
              @{PROFILE.github}
            </a>
          </p>
          <p>{PROFILE.institution}, {PROFILE.campus}</p>
        </section>
      </main>

      <footer style={styles.footer}>
        {PROFILE.name} | {PROFILE.course}
      </footer>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Portfolio />
    </ThemeProvider>
  );
}

export default App;

