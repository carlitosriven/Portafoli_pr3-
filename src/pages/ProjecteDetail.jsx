import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import projectsData from '../data/projects.json'

export default function ProjecteDetail() {
  const { slug } = useParams()
  const [project, setProject] = useState(null)

  useEffect(() => {
    const found = projectsData.find((p) => p.slug === slug)
    setProject(found)
  }, [slug])

  if (!project) {
    return (
      <div className="container">
        <p>No s'ha trobat aquest projecte.</p>
        <Link to="/projectes">Tornar als projectes</Link>
      </div>
    )
  }

  return (
    <div className="container">
      <Link to="/projectes" className="back-link">← Tornar als Projectes</Link>
      <article className="project-detail">
        <div className="project-hero">
          <span className="hero-placeholder">{project.title.charAt(0)}</span>
          <h1>{project.title}</h1>
          <div className="project-badges">
            <span className="badge difficulty">{project.difficulty}</span>
            <span className="badge stack">{project.stack}</span>
          </div>
        </div>

        <section>
          <h2>Objectiu</h2>
          <p>{project.objective}</p>
        </section>

        <section>
          <h2>Mòduls Laravel implicats</h2>
          <div className="modules-list">
            {project.modules.map((m) => (
              <span key={m} className="module-tag">{m}</span>
            ))}
          </div>
        </section>

        <section>
          <h2>Stack tècnic</h2>
          <p><code>{project.stack}</code></p>
        </section>

        <section>
          <h2>Punts destacats</h2>
          <ul>
            {project.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </section>
      </article>

      <style>{`
        .back-link {
          display: inline-block;
          margin-bottom: 1.5rem;
          color: var(--color-text-muted);
        }

        .back-link:hover {
          color: var(--color-laravel);
        }

        .project-detail {
          max-width: 720px;
        }

        .project-hero {
          text-align: center;
          padding: 2rem;
          background: linear-gradient(135deg, var(--color-bg-card) 0%, var(--color-bg-elevated) 100%);
          border: 1px solid var(--color-border);
          border-radius: 0.75rem;
          margin-bottom: 2rem;
        }

        .hero-placeholder {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 80px;
          height: 80px;
          font-size: 2.5rem;
          font-weight: 700;
          background: var(--color-laravel);
          color: white;
          border-radius: 1rem;
          margin-bottom: 1rem;
        }

        .project-hero h1 {
          font-size: 2rem;
          margin-bottom: 1rem;
        }

        .project-badges {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .badge {
          padding: 0.35rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.875rem;
        }

        .badge.difficulty {
          background: var(--color-bg-elevated);
          border: 1px solid var(--color-border);
        }

        .badge.stack {
          background: var(--color-laravel);
          color: white;
        }

        .project-detail section {
          margin-bottom: 2rem;
        }

        .project-detail h2 {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
        }

        .project-detail p {
          color: var(--color-text-muted);
          line-height: 1.7;
        }

        .modules-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .module-tag {
          padding: 0.4rem 0.8rem;
          background: var(--color-bg-elevated);
          border-radius: 0.375rem;
          font-size: 0.9rem;
          border: 1px solid var(--color-border);
        }

        .project-detail ul {
          margin-left: 1.5rem;
          line-height: 1.8;
          color: var(--color-text-muted);
        }
      `}</style>
    </div>
  )
}
