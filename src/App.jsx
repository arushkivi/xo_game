import { useState, useEffect, useCallback, useRef } from 'react'
import confetti from 'canvas-confetti'
import './App.css'

// Simple sound synthesizer
const playSound = (type) => {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  const oscillator = audioCtx.createOscillator()
  const gainNode = audioCtx.createGain()

  oscillator.connect(gainNode)
  gainNode.connect(audioCtx.destination)

  if (type === 'move') {
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(400, audioCtx.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.1)
    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1)
    oscillator.start()
    oscillator.stop(audioCtx.currentTime + 0.1)
  } else if (type === 'win') {
    oscillator.type = 'triangle'
    oscillator.frequency.setValueAtTime(400, audioCtx.currentTime)
    oscillator.frequency.linearRampToValueAtTime(800, audioCtx.currentTime + 0.2)
    oscillator.frequency.linearRampToValueAtTime(1200, audioCtx.currentTime + 0.4)
    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime)
    gainNode.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.6)
    oscillator.start()
    oscillator.stop(audioCtx.currentTime + 0.6)
  } else if (type === 'reset') {
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(300, audioCtx.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.2)
    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2)
    oscillator.start()
    oscillator.stop(audioCtx.currentTime + 0.2)
  }
}

function App() {
  const [squares, setSquares] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)
  const [winningLine, setWinningLine] = useState(null)
  const [gameMode, setGameMode] = useState('pvp') // 'pvp' or 'ai'
  const [isAiThinking, setIsAiThinking] = useState(false)
  const [scores, setScores] = useState({ x: 0, o: 0, draws: 0 })
  const [gameFinished, setGameFinished] = useState(false)

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ]
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i]
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: lines[i] }
      }
    }
    return null
  }

  const result = calculateWinner(squares)
  const winner = result?.winner
  const isDraw = !winner && squares.every(Boolean)

  // Minimax Algorithm
  const minimax = (board, depth, isMaximizing) => {
    const result = calculateWinner(board)
    if (result?.winner === 'O') return 10 - depth
    if (result?.winner === 'X') return depth - 10
    if (board.every(Boolean)) return 0

    if (isMaximizing) {
      let bestScore = -Infinity
      for (let i = 0; i < 9; i++) {
        if (!board[i]) {
          board[i] = 'O'
          const score = minimax(board, depth + 1, false)
          board[i] = null
          bestScore = Math.max(score, bestScore)
        }
      }
      return bestScore
    } else {
      let bestScore = Infinity
      for (let i = 0; i < 9; i++) {
        if (!board[i]) {
          board[i] = 'X'
          const score = minimax(board, depth + 1, true)
          board[i] = null
          bestScore = Math.min(score, bestScore)
        }
      }
      return bestScore
    }
  }

  const getBestMove = (board) => {
    let bestScore = -Infinity
    let move = -1

    // First move optimization: take center if available
    if (!board[4]) return 4

    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = 'O'
        const score = minimax(board, 0, false)
        board[i] = null
        if (score > bestScore) {
          bestScore = score
          move = i
        }
      }
    }
    return move
  }

  const makeAiMove = useCallback(() => {
    if (winner || isDraw || xIsNext) return

    setIsAiThinking(true)
    // Add a small delay for realism
    setTimeout(() => {
      const move = getBestMove([...squares])
      if (move !== -1) {
        const nextSquares = [...squares]
        nextSquares[move] = 'O'
        setSquares(nextSquares)
        setXIsNext(true)
        playSound('move')
      }
      setIsAiThinking(false)
    }, 600)
  }, [squares, winner, isDraw, xIsNext])

  useEffect(() => {
    if (gameMode === 'ai' && !xIsNext && !winner && !isDraw) {
      makeAiMove()
    }
  }, [xIsNext, gameMode, winner, isDraw, makeAiMove])

  const handleClick = (i) => {
    if (calculateWinner(squares) || squares[i] || (gameMode === 'ai' && !xIsNext)) {
      return
    }
    const nextSquares = squares.slice()
    nextSquares[i] = xIsNext ? 'X' : 'O'
    setSquares(nextSquares)
    setXIsNext(!xIsNext)
    playSound('move')
  }

  useEffect(() => {
    if (result && !gameFinished) {
      setWinningLine(result.line)
      setGameFinished(true)
      playSound('win')
      setScores(prev => ({ ...prev, [result.winner.toLowerCase()]: prev[result.winner.toLowerCase()] + 1 }))
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#8b5cf6', '#ef4444', '#10b981']
      })
    } else if (isDraw && !gameFinished) {
      setGameFinished(true)
      setScores(prev => ({ ...prev, draws: prev.draws + 1 }))
    } else if (!result && !isDraw) {
      setWinningLine(null)
      setGameFinished(false)
    }
  }, [result, isDraw, gameFinished])

  const resetGame = () => {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
    setWinningLine(null)
    setIsAiThinking(false)
    setGameFinished(false)
    playSound('reset')
  }

  const toggleMode = () => {
    setGameMode(prev => prev === 'pvp' ? 'ai' : 'pvp')
    setScores({ x: 0, o: 0, draws: 0 }) // Reset scores on mode switch
    resetGame()
  }

  const status = winner
    ? `Winner: ${winner}`
    : isDraw
      ? "It's a Draw!"
      : isAiThinking
        ? "AI is thinking..."
        : `Next player: ${xIsNext ? 'X' : 'O'}`

  return (
    <div className="game-container">
      <h1>Tic Tac Toe</h1>

      <div className="mode-switch">
        <button
          className={`mode-btn ${gameMode === 'pvp' ? 'active' : ''}`}
          onClick={() => gameMode !== 'pvp' && toggleMode()}
        >
          PvP
        </button>
        <button
          className={`mode-btn ${gameMode === 'ai' ? 'active' : ''}`}
          onClick={() => gameMode !== 'ai' && toggleMode()}
        >
          vs AI
        </button>
      </div>

      <div className="score-board">
        <div className={`score-item x ${xIsNext && !winner && !isDraw ? 'active' : ''}`}>
          <span className="player">Player X</span>
          <span className="score">{scores.x}</span>
        </div>
        <div className="score-item draws">
          <span className="player">Draws</span>
          <span className="score">{scores.draws}</span>
        </div>
        <div className={`score-item o ${!xIsNext && !winner && !isDraw ? 'active' : ''}`}>
          <span className="player">{gameMode === 'ai' ? 'AI (O)' : 'Player O'}</span>
          <span className="score">{scores.o}</span>
        </div>
      </div>

      <div className="status">{status}</div>
      <div className="board">
        {squares.map((square, i) => (
          <button
            key={i}
            className={`square ${square ? square.toLowerCase() : ''} ${winningLine?.includes(i) ? 'winning' : ''
              }`}
            onClick={() => handleClick(i)}
            disabled={!!winner || (!!square && !winningLine) || (gameMode === 'ai' && !xIsNext)}
          >
            {square}
          </button>
        ))}
      </div>
      <button className="reset-btn" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  )
}

export default App
