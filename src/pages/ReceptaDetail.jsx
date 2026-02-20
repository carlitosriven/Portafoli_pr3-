import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import recipesData from '../data/recipes.json'

export default function ReceptaDetail() {
  const { slug } = useParams()
  const [recipe, setRecipe] = useState(null)

  useEffect(() => {
    const found = recipesData.find((r) => r.slug === slug)
    setRecipe(found)
  }, [slug])

  if (!recipe) {
    return (
      <div className="container">
        <p>No s'ha trobat aquesta recepta.</p>
        <Link to="/receptes">Tornar a les receptes</Link>
      </div>
    )
  }

  return (
    <div className="container">
      <Link to="/receptes" className="back-link">← Tornar a les Receptes</Link>
      <article className="recipe-detail">
        <h1>{recipe.title}</h1>
        <p className="recipe-desc">{recipe.description}</p>
        <div className="recipe-tags">
          {recipe.tags.map((t) => (
            <span key={t} className="tag-badge">{t}</span>
          ))}
        </div>

        <section className="steps">
          <h2>Passos</h2>
          <ol>
            {recipe.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>

        {recipe.code?.length > 0 && (
          <section className="code-section">
            <h2>Fragments de codi</h2>
            {recipe.code.map((block, i) => (
              <div key={i} className="code-block">
                <span className="code-lang">{block.lang}</span>
                {block.title && <h4>{block.title}</h4>}
                <pre><code>{block.content}</code></pre>
              </div>
            ))}
          </section>
        )}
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

        .recipe-detail {
          max-width: 720px;
        }

        .recipe-detail h1 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .recipe-desc {
          color: var(--color-text-muted);
          margin-bottom: 1rem;
        }

        .recipe-tags {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-bottom: 2rem;
        }

        .tag-badge {
          font-size: 0.8rem;
          padding: 0.3rem 0.6rem;
          background: var(--color-bg-elevated);
          border-radius: 0.25rem;
          color: var(--color-text-muted);
        }

        .steps, .code-section {
          margin-top: 2rem;
        }

        .steps h2, .code-section h2 {
          font-size: 1.25rem;
          margin-bottom: 1rem;
        }

        .steps ol {
          margin-left: 1.5rem;
          line-height: 1.8;
        }

        .code-block {
          margin-bottom: 1.5rem;
        }

        .code-block h4 {
          font-size: 1rem;
          margin-bottom: 0.5rem;
          color: var(--color-text-muted);
        }

        .code-lang {
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--color-laravel);
          margin-bottom: 0.5rem;
          display: block;
        }

        .recipe-detail pre {
          margin: 0.5rem 0;
        }

        .recipe-detail code {
          font-size: 0.85rem;
          white-space: pre-wrap;
        }
      `}</style>
    </div>
  )
}
