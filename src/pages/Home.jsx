import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">
            Aprèn <span className="highlight">Laravel</span> des de zero
          </h1>
          <p className="hero-subtitle">
            El framework PHP més popular per a desenvolupament web. Una guia completa en català 
            que et portarà des dels conceptes bàsics fins a projectes reals.
          </p>
          <div className="hero-ctas">
            <Link to="/guia" className="btn btn-primary">
              Explorar Guia
            </Link>
            <Link to="/receptes" className="btn btn-secondary">
              Veure Receptes
            </Link>
            <Link to="/projectes" className="btn btn-secondary">
              Projectes
            </Link>
          </div>
        </div>
      </section>

      <section className="what-is">
        <div className="container">
          <h2>Què és Laravel?</h2>
          <p>
            Laravel és un framework PHP lliure i open source dissenyat per fer aplicacions web 
            seguint el patró arquitectònic MVC (Model-View-Controller). Creat per Taylor Otwell, 
            destaca per la seva sintaxi elegant, documentació extensa i ecosistema ric.
          </p>
        </div>
      </section>

      <section className="why">
        <div className="container">
          <h2>Per què Laravel?</h2>
          <ul className="features-grid">
            <li>
              <strong>Expressiu:</strong> Sintaxi neta i fàcil de llegir.
            </li>
            <li>
              <strong>Ecosystem:</strong> Breeze, Jetstream, Horizon, Telescope i més.
            </li>
            <li>
              <strong>Eloquent ORM:</strong> Treballa amb la base de dades de forma natural.
            </li>
            <li>
              <strong>Blade:</strong> Motor de plantilles potent i intuïtiu.
            </li>
            <li>
              <strong>Artisan:</strong> CLI per automatitzar tasques.
            </li>
            <li>
              <strong>Documentació:</strong> Una de les millors documentacions del món PHP.
            </li>
          </ul>
        </div>
      </section>

      <section className="find-here">
        <div className="container">
          <h2>Què trobaràs en aquesta web</h2>
          <div className="cards">
            <div className="card">
              <h3>📚 Guia Laravel</h3>
              <p>Documentació detallada sobre Routing, MVC, Controllers, Blade, Eloquent, Migrations, Middleware, Validation, API i Auth.</p>
              <Link to="/guia" className="card-link">Explorar Guia →</Link>
            </div>
            <div className="card">
              <h3>🍳 Receptes / Cookbook</h3>
              <p>Casos pràctics amb codi: CRUD, autenticació, APIs, relacions Eloquent, validació i més. Filtra per tags.</p>
              <Link to="/receptes" className="card-link">Veure Receptes →</Link>
            </div>
            <div className="card">
              <h3>🚀 Projectes tipus</h3>
              <p>Exemples de projectes que un client podria demanar: e-commerce, blog, API REST, portal d'usuaris.</p>
              <Link to="/projectes" className="card-link">Descobrir Projectes →</Link>
            </div>
            <div className="card">
              <h3>🎯 Quiz Laravel</h3>
              <p>Posa a prova els teus coneixements amb 10 preguntes sobre Laravel. Resultat final i opció de reintentar.</p>
              <Link to="/quiz" className="card-link">Fer el Quiz →</Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .hero {
          text-align: center;
          padding: 4rem 0;
        }

        .hero-title {
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 700;
          margin-bottom: 1rem;
          line-height: 1.2;
        }

        .highlight {
          color: var(--color-laravel);
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--color-text-muted);
          max-width: 600px;
          margin: 0 auto 2rem;
        }

        .hero-ctas {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .what-is, .why, .find-here {
          padding: 3rem 0;
        }

        .what-is {
          background: var(--color-bg-card);
        }

        h2 {
          font-size: 1.75rem;
          margin-bottom: 1rem;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1rem;
          list-style: none;
        }

        .features-grid li {
          padding: 1rem;
          background: var(--color-bg-elevated);
          border-radius: 0.5rem;
          border: 1px solid var(--color-border);
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 1.5rem;
        }

        .card {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: 0.75rem;
          padding: 1.5rem;
          transition: border-color 0.2s;
        }

        .card:hover {
          border-color: var(--color-laravel);
        }

        .card h3 {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
        }

        .card p {
          color: var(--color-text-muted);
          font-size: 0.95rem;
          margin-bottom: 1rem;
        }

        .card-link {
          font-weight: 500;
        }
      `}</style>
    </div>
  )
}
