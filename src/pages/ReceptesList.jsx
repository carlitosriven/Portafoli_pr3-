import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import recipesData from '../data/recipes.json'

const ALL_TAGS = [...new Set(recipesData.flatMap((r) => r.tags))].sort()

export default function ReceptesList() {
  const [recipes, setRecipes] = useState([])
  const [search, setSearch] = useState('')
  const [selectedTags, setSelectedTags] = useState([])

  useEffect(() => {
    setRecipes(recipesData)
  }, [])

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  const filtered = recipes.filter((recipe) => {
    const matchSearch =
      !search ||
      recipe.title.toLowerCase().includes(search.toLowerCase()) ||
      recipe.description.toLowerCase().includes(search.toLowerCase()) ||
      recipe.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
    const matchTags =
      selectedTags.length === 0 ||
      selectedTags.every((t) => recipe.tags.includes(t))
    return matchSearch && matchTags
  })

  return (
    <div className="container">
      <header className="page-header">
        <h1>Laravel Cookbook / Receptes</h1>
        <p>Casos pràctics amb codi. Filtra per tags o cerca.</p>
      </header>

      <div className="filters">
        <input
          type="search"
          placeholder="Cercar receptes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <div className="tags">
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`tag ${selectedTags.includes(tag) ? 'active' : ''}`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="recipes-grid">
        {filtered.map((recipe) => (
          <Link
            key={recipe.id}
            to={`/receptes/${recipe.slug}`}
            className="recipe-card"
          >
            <h3>{recipe.title}</h3>
            <p>{recipe.description}</p>
            <div className="recipe-tags">
              {recipe.tags.map((t) => (
                <span key={t} className="tag-badge">{t}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="no-results">Cap recepta coincideix amb els filtres.</p>
      )}

      <style>{`
        .page-header {
          margin-bottom: 2rem;
        }

        .page-header h1 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .filters {
          margin-bottom: 2rem;
        }

        .search-input {
          width: 100%;
          max-width: 400px;
          padding: 0.75rem 1rem;
          margin-bottom: 1rem;
          background: var(--color-bg-elevated);
          border: 1px solid var(--color-border);
          border-radius: 0.5rem;
          color: var(--color-text);
          font-family: inherit;
        }

        .search-input:focus {
          outline: none;
          border-color: var(--color-laravel);
        }

        .search-input::placeholder {
          color: var(--color-text-muted);
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tag {
          padding: 0.35rem 0.75rem;
          background: var(--color-bg-elevated);
          border: 1px solid var(--color-border);
          border-radius: 9999px;
          color: var(--color-text-muted);
          font-size: 0.875rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .tag:hover {
          border-color: var(--color-laravel);
          color: var(--color-laravel);
        }

        .tag.active {
          background: var(--color-laravel);
          border-color: var(--color-laravel);
          color: white;
        }

        .recipes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.25rem;
        }

        .recipe-card {
          display: block;
          padding: 1.5rem;
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: 0.75rem;
          transition: all 0.2s;
        }

        .recipe-card:hover {
          border-color: var(--color-laravel);
          transform: translateY(-2px);
        }

        .recipe-card h3 {
          font-size: 1.125rem;
          margin-bottom: 0.5rem;
        }

        .recipe-card p {
          color: var(--color-text-muted);
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        .recipe-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
        }

        .tag-badge {
          font-size: 0.75rem;
          padding: 0.2rem 0.5rem;
          background: var(--color-bg-elevated);
          border-radius: 0.25rem;
          color: var(--color-text-muted);
        }

        .no-results {
          color: var(--color-text-muted);
          margin-top: 2rem;
        }
      `}</style>
    </div>
  )
}
