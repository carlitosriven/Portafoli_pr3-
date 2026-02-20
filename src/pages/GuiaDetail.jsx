import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import guidesData from '../data/guides.json'

function renderMarkdown(content) {
  return content
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n## (.+)/g, '<h3 class="content-h3">$1</h3>')
    .replace(/\n- (.+)/g, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
    .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code class="code-block">$2</code></pre>')
}

export default function GuiaDetail() {
  const { slug } = useParams()
  const [guide, setGuide] = useState(null)

  useEffect(() => {
    const found = guidesData.find((g) => g.slug === slug)
    setGuide(found)
  }, [slug])

  if (!guide) {
    return (
      <div className="container">
        <p>No s'ha trobat aquest tema.</p>
        <Link to="/guia">Tornar a la guia</Link>
      </div>
    )
  }

  const htmlContent = renderMarkdown(guide.content)

  return (
    <div className="container">
      <Link to="/guia" className="back-link">← Tornar a la Guia</Link>
      <article className="guide-detail">
        <h1>{guide.title}</h1>
        <p className="guide-desc">{guide.description}</p>
        <div
          className="guide-content"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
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

        .guide-detail {
          max-width: 720px;
        }

        .guide-detail h1 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .guide-desc {
          color: var(--color-text-muted);
          margin-bottom: 2rem;
        }

        .guide-content {
          line-height: 1.8;
        }

        .guide-content .content-h3 {
          font-size: 1.25rem;
          margin: 1.5rem 0 0.75rem;
        }

        .guide-content ul {
          margin: 0.5rem 0 1rem 1.5rem;
        }

        .guide-content pre {
          margin: 1rem 0;
        }

        .guide-content .code-block {
          white-space: pre-wrap;
          word-break: break-word;
        }
      `}</style>
    </div>
  )
}
