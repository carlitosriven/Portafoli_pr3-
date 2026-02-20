import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import guidesData from '../data/guides.json'

export default function GuiaList() {
  const [guides, setGuides] = useState([])

  useEffect(() => {
    setGuides(guidesData)
  }, [])

  return (
    <div className="container">
      <header className="page-header">
        <h1>Guia Laravel</h1>
        <p>Documentació dels conceptes fonamentals del framework. Clica a cada tema per veure'n el detall.</p>
      </header>

      <div className="guides-grid">
        {guides.map((guide) => (
          <Link
            key={guide.id}
            to={`/guia/${guide.slug}`}
            className="guide-card"
          >
            <h3>{guide.title}</h3>
            <p>{guide.description}</p>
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

        .page-header p {
          color: var(--color-text-muted);
        }

        .guides-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.25rem;
        }

        .guide-card {
          display: block;
          padding: 1.5rem;
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: 0.75rem;
          transition: all 0.2s;
        }

        .guide-card:hover {
          border-color: var(--color-laravel);
          transform: translateY(-2px);
        }

        .guide-card h3 {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
        }

        .guide-card p {
          color: var(--color-text-muted);
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  )
}
