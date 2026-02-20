import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import projectsData from '../data/projects.json'

const DIFFICULTY_LABELS = {
  Baixa: '🟢',
  Mitjana: '🟡',
  'Mitjana-Alta': '🟠',
  Alta: '🔴',
}

export default function ProjectesList() {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    setProjects(projectsData)
  }, [])

  return (
    <div className="container">
      <header className="page-header">
        <h1>Projectes tipus Laravel</h1>
        <p>Showcase de projectes que demostren competència tècnica amb Laravel.</p>
      </header>

      <div className="projects-grid">
        {projects.map((project) => (
          <Link
            key={project.id}
            to={`/projectes/${project.slug}`}
            className="project-card"
          >
            <div className="project-image">
              <span className="project-placeholder">{project.title.charAt(0)}</span>
            </div>
            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{project.objective.slice(0, 120)}...</p>
              <div className="project-meta">
                <span className="difficulty">
                  {DIFFICULTY_LABELS[project.difficulty] || '•'} {project.difficulty}
                </span>
                <span className="stack">{project.stack}</span>
              </div>
              <div className="project-modules">
                {project.modules.slice(0, 4).map((m) => (
                  <span key={m} className="module-tag">{m}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <style>{`
        .page-header {
          margin-bottom: 2rem;
        }

        .page-header h1 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.5rem;
        }

        .project-card {
          display: flex;
          flex-direction: column;
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: 0.75rem;
          overflow: hidden;
          transition: all 0.2s;
        }

        .project-card:hover {
          border-color: var(--color-laravel);
          transform: translateY(-2px);
        }

        .project-image {
          height: 140px;
          background: linear-gradient(135deg, var(--color-bg-elevated) 0%, var(--color-laravel) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .project-placeholder {
          font-size: 3rem;
          font-weight: 700;
          color: rgba(255,255,255,0.3);
        }

        .project-body {
          padding: 1.5rem;
        }

        .project-body h3 {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
        }

        .project-body p {
          color: var(--color-text-muted);
          font-size: 0.9rem;
          margin-bottom: 1rem;
          line-height: 1.5;
        }

        .project-meta {
          display: flex;
          gap: 1rem;
          font-size: 0.8rem;
          color: var(--color-text-muted);
          margin-bottom: 0.75rem;
        }

        .project-modules {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
        }

        .module-tag {
          font-size: 0.7rem;
          padding: 0.2rem 0.5rem;
          background: var(--color-bg-elevated);
          border-radius: 0.25rem;
          color: var(--color-text-muted);
        }
      `}</style>
    </div>
  )
}
