import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import quizData from '../data/quiz.json'

export default function Quiz() {
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    setQuestions(quizData)
  }, [])

  const currentQuestion = questions[currentIndex]
  const totalQuestions = questions.length

  const handleAnswer = (optionIndex) => {
    if (showResult) return
    setSelectedAnswer(optionIndex)
    setShowResult(true)
    if (optionIndex === currentQuestion.correct) {
      setScore((s) => s + 1)
    }
  }

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((i) => i + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setFinished(true)
    }
  }

  const handleRetry = () => {
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setFinished(false)
  }

  if (questions.length === 0) {
    return (
      <div className="container">
        <p>Carregant...</p>
      </div>
    )
  }

  if (finished) {
    const percentage = Math.round((score / totalQuestions) * 100)
    return (
      <div className="container quiz-container">
        <div className="quiz-result">
          <h1>Resultat</h1>
          <p className="score-display">
            Has encertat <strong>{score}</strong> de <strong>{totalQuestions}</strong> preguntes
          </p>
          <p className="percentage">{percentage}%</p>
          <p className="message">
            {percentage >= 80
              ? 'Excel·lent! Dominas Laravel.'
              : percentage >= 60
              ? 'Bé fet! Encara pots revisar alguns conceptes.'
              : 'Continua practicant! La guia i les receptes et poden ajudar.'}
          </p>
          <button onClick={handleRetry} className="btn btn-primary">
            Reintentar
          </button>
          <Link to="/guia" className="btn btn-secondary" style={{ marginLeft: '0.5rem' }}>
            Anar a la Guia
          </Link>
        </div>

        <style>{`
          .quiz-result {
            text-align: center;
            padding: 3rem;
            background: var(--color-bg-card);
            border: 1px solid var(--color-border);
            border-radius: 1rem;
            max-width: 400px;
            margin: 2rem auto;
          }

          .quiz-result h1 {
            font-size: 1.75rem;
            margin-bottom: 1rem;
          }

          .score-display {
            font-size: 1.25rem;
            margin-bottom: 0.5rem;
          }

          .percentage {
            font-size: 3rem;
            font-weight: 700;
            color: var(--color-laravel);
            margin: 1rem 0;
          }

          .message {
            color: var(--color-text-muted);
            margin-bottom: 2rem;
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="container quiz-container">
      <header className="quiz-header">
        <h1>Quiz Laravel</h1>
        <p>Pregunta {currentIndex + 1} de {totalQuestions}</p>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </header>

      <div className="quiz-card">
        <h2 className="question">{currentQuestion.question}</h2>
        <div className="options">
          {currentQuestion.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              disabled={showResult}
              className={`option ${
                showResult
                  ? i === currentQuestion.correct
                    ? 'correct'
                    : i === selectedAnswer
                    ? 'wrong'
                    : ''
                  : selectedAnswer === i
                  ? 'selected'
                  : ''
              }`}
            >
              <span className="option-letter">{String.fromCharCode(65 + i)}</span>
              {opt}
            </button>
          ))}
        </div>

        {showResult && (
          <div className="quiz-feedback">
            {selectedAnswer === currentQuestion.correct ? (
              <p className="feedback correct-msg">Correcte!</p>
            ) : (
              <p className="feedback wrong-msg">
                La resposta correcta és: {currentQuestion.options[currentQuestion.correct]}
              </p>
            )}
            <button onClick={handleNext} className="btn btn-primary">
              {currentIndex < totalQuestions - 1 ? 'Següent' : 'Veure resultat'}
            </button>
          </div>
        )}
      </div>

      <style>{`
        .quiz-container {
          max-width: 600px;
          margin: 0 auto;
        }

        .quiz-header {
          margin-bottom: 2rem;
        }

        .quiz-header h1 {
          font-size: 2rem;
          margin-bottom: 0.25rem;
        }

        .quiz-header p {
          color: var(--color-text-muted);
          font-size: 0.9rem;
          margin-bottom: 0.75rem;
        }

        .progress-bar {
          height: 6px;
          background: var(--color-bg-elevated);
          border-radius: 9999px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: var(--color-laravel);
          transition: width 0.3s;
        }

        .quiz-card {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border);
          border-radius: 1rem;
          padding: 2rem;
        }

        .question {
          font-size: 1.25rem;
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }

        .options {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .option {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.25rem;
          background: var(--color-bg-elevated);
          border: 2px solid var(--color-border);
          border-radius: 0.5rem;
          color: var(--color-text);
          font-family: inherit;
          font-size: 1rem;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s;
        }

        .option:hover:not(:disabled) {
          border-color: var(--color-laravel);
        }

        .option:disabled {
          cursor: default;
        }

        .option.selected {
          border-color: var(--color-laravel);
          background: rgba(255, 45, 32, 0.1);
        }

        .option.correct {
          border-color: var(--color-accent);
          background: rgba(34, 197, 94, 0.15);
        }

        .option.wrong {
          border-color: #ef4444;
          background: rgba(239, 68, 68, 0.15);
          opacity: 0.8;
        }

        .option-letter {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-border);
          border-radius: 0.375rem;
          font-weight: 600;
          flex-shrink: 0;
        }

        .option.correct .option-letter,
        .option.wrong .option-letter {
          background: inherit;
        }

        .quiz-feedback {
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--color-border);
        }

        .feedback {
          margin-bottom: 1rem;
        }

        .correct-msg {
          color: var(--color-accent);
          font-weight: 500;
        }

        .wrong-msg {
          color: #ef4444;
        }
      `}</style>
    </div>
  )
}
