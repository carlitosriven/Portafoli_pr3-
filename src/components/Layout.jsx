import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Inici' },
  { to: '/guia', label: 'Guia' },
  { to: '/receptes', label: 'Receptes' },
  { to: '/projectes', label: 'Projectes' },
  { to: '/quiz', label: 'Quiz' },
]

export default function Layout({ children }) {
  const location = useLocation()

  return (
    <div className="layout">
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo">
            <img src="/laravel-icon.svg" alt="Laravel" width="36" height="36" />
            <span>Laravel Guia</span>
          </Link>
          <nav className="nav">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`nav-link ${location.pathname === to || (to !== '/' && location.pathname.startsWith(to)) ? 'active' : ''}`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <div className="container">
          <p>Laravel Guia — Web divulgativa sobre Laravel i el seu ecosistema. Contingut educatiu.</p>
        </div>
      </footer>

      <style>{`
        .layout {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .header {
          background: var(--color-bg-card);
          border-bottom: 1px solid var(--color-border);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 4rem;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 600;
          font-size: 1.25rem;
          color: var(--color-text);
        }

        .logo:hover {
          color: var(--color-text);
        }

        .logo img {
          border-radius: 0.375rem;
        }

        .nav {
          display: flex;
          gap: 0.25rem;
        }

        .nav-link {
          padding: 0.5rem 1rem;
          border-radius: 0.375rem;
          color: var(--color-text-muted);
          font-weight: 500;
        }

        .nav-link:hover {
          color: var(--color-text);
          background: var(--color-bg-elevated);
        }

        .nav-link.active {
          color: var(--color-laravel);
        }

        .main {
          flex: 1;
          padding: 2rem 0;
        }

        .footer {
          background: var(--color-bg-card);
          border-top: 1px solid var(--color-border);
          padding: 1.5rem 0;
          color: var(--color-text-muted);
          font-size: 0.875rem;
        }
      `}</style>
    </div>
  )
}
