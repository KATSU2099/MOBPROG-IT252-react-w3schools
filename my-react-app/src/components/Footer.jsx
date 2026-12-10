const resources = [
  { name: 'W3Schools React Tutorial', url: 'https://www.w3schools.com/react/', use: 'React concepts practiced in class tasks and used here' },
  { name: 'React documentation', url: 'https://react.dev', use: 'Hooks, portals, Suspense, useTransition and forwardRef' },
  { name: 'React Router documentation', url: 'https://reactrouter.com', use: 'Page routing and NavLink' },
  { name: 'Vite', url: 'https://vite.dev', use: 'Dev server and build tool' },
  { name: 'Sass', url: 'https://sass-lang.com', use: 'SCSS variables, nesting and mixins' },
  { name: 'MDN Web Docs', url: 'https://developer.mozilla.org', use: 'HTML, CSS and JavaScript reference' },
  { name: 'Lorem Picsum', url: 'https://picsum.photos', use: 'Placeholder gallery photos' },
  { name: 'Claude by Anthropic', url: 'https://claude.ai', use: 'AI assistant for code generation (chat link is in my report)' },
]

const Footer = () => (
  <footer className="site-footer">
    <div className="container">
      <h2>Resources and credits</h2>
      <p className="muted">Everything used to build this site is credited below.</p>
      <div className="table-wrap">
        <table>
          <caption>Websites, tools and assets used</caption>
          <thead>
            <tr>
              <th scope="col">Resource</th>
              <th scope="col">Used for</th>
            </tr>
          </thead>
          <tbody>
            {resources.map(({ name, url, use }) => (
              <tr key={name}>
                <td>
                  <a href={url} target="_blank" rel="noreferrer">
                    {name}
                  </a>
                </td>
                <td>{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted">&copy; {new Date().getFullYear()} My Personal Profile. Built with React.</p>
    </div>
  </footer>
)

export default Footer
