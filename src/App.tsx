import { useState } from 'react'
import questions from './questions.json'
import './App.css'

interface Question {
  question: string
  answers: string[]
  correct: number
  category: string
}

function App() {
  const [gameStarted, setGameStarted] = useState(false)
  const [gameQuestions, setGameQuestions] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [errors, setErrors] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [won, setWon] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)

  // Выбираем 30 случайных вопросов из 100
  const startGame = () => {
    const shuffled = [...questions].sort(() => Math.random() - 0.5)
    setGameQuestions(shuffled.slice(0, 30))
    setCurrentIndex(0)
    setErrors(0)
    setGameOver(false)
    setWon(false)
    setGameStarted(true)
    setSelectedAnswer(null)
    setAnswered(false)
  }

  // Рестарт игры
  const restartGame = () => {
    setGameStarted(false)
    setSelectedAnswer(null)
    setAnswered(false)
  }

  // Обработка ответа
  const handleAnswer = (index: number) => {
    if (answered) return

    setSelectedAnswer(index)
    setAnswered(true)

    // Проверяем правильность ответа
    if (index !== gameQuestions[currentIndex].correct) {
      const newErrors = errors + 1
      setErrors(newErrors)

      // Если 3 ошибки - Game Over
      if (newErrors >= 3) {
        setGameOver(true)
        return
      }
    }

    // Переходим на следующий вопрос через 1 секунду
    setTimeout(() => {
      if (currentIndex < gameQuestions.length - 1) {
        setCurrentIndex(currentIndex + 1)
        setSelectedAnswer(null)
        setAnswered(false)
      } else {
        // Все 30 вопросов пройдены - You Win!
        setWon(true)
      }
    }, 1000)
  }

  // Стартовый экран
  if (!gameStarted) {
    return (
      <div className="container">
        <div className="game-card">
          <h1 style={{textAlign:"center"}}><img  width={70} src="https://i.pinimg.com/736x/a1/92/b9/a192b9769031af7324e9f07abe3b76b8.jpg" alt="" /></h1>
         
          <div className="rules">
            <p><img width={20} src="https://img.freepik.com/premium-vector/green-checkmark-icon-vector-illustration-white-background-green-tick-approved-icon-vector_1296964-251.jpg?semt=ais_rp_progressive&w=740&q=80" alt="" /> Правильный ответ = следующий вопрос</p>
            <p>✗ 3 ошибки = Game Over</p>
            <p>Все 30 вопросов = You Win! 🏆</p>
          </div>
          <button className="btn btn-start" onClick={startGame}>
            Начать игру
          </button>
        </div>
      </div>
    )
  }

  // Game Over
  if (gameOver) {
    return (
      <div className="container">
        <div className="game-card game-over">
          <h1>💔 Game Over</h1>
          <p className="result-text">Вы набрали {currentIndex} правильных ответов из 30</p>
          <p className="result-text">Ошибок: {errors}</p>
          <button className="btn btn-restart" onClick={restartGame}>
            Попробовать снова
          </button>
        </div>
      </div>
    )
  }

  // You Win
  if (won) {
    return (
      <div className="container">
        <div className="game-card game-won">
          <h1>🏆 You Win!</h1>
          <p className="result-text">Поздравляем! Вы прошли викторину!</p>
          <p className="result-text">Правильных ответов: 30 из 30</p>
          <p className="result-text">Ошибок: {errors}</p>
          <button className="btn btn-restart" onClick={restartGame}>
            Играть ещё раз
          </button>
        </div>
      </div>
    )
  }

  // Игра в процессе
  const currentQuestion = gameQuestions[currentIndex]

  return (
    <div className="container">
      <div className="game-card">
        {/* Прогресс */}
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${((currentIndex + 1) / gameQuestions.length) * 100}%`,
            }}
          ></div>
        </div>

        <div className="progress-info">
          <span>Вопрос {currentIndex + 1} из 30</span>
          <span className="errors-count">❌ Ошибок: {errors}/3</span>
        </div>

        {/* Вопрос */}
        <h2 className="question">{currentQuestion.question}</h2>
        <p className="category">Категория: {currentQuestion.category}</p>

        {/* Варианты ответов */}
        <div className="answers">
          {currentQuestion.answers.map((answer, index) => {
            const isSelected = selectedAnswer === index
            const isCorrect = index === currentQuestion.correct
            const isWrong = isSelected && !isCorrect

            let buttonClass = 'btn-answer'
            if (answered) {
              if (isCorrect) {
                buttonClass += ' correct'
              } else if (isWrong) {
                buttonClass += ' wrong'
              }
            }

            return (
              <button
                key={index}
                className={`btn ${buttonClass}`}
                onClick={() => handleAnswer(index)}
                disabled={answered}
              >
                {String.fromCharCode(65 + index)}. {answer}
              </button>
            )
          })}
        </div>

        {/* Сообщение о результате */}
        {answered && (
          <div className={`result-message ${selectedAnswer === currentQuestion.correct ? 'success' : 'error'}`}>
            {selectedAnswer === currentQuestion.correct ? '✓ Правильно!' : '✗ Неправильно!'}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
