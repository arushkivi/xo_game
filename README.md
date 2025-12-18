# 🎮 XO Game (Tic Tac Toe)

A modern, feature-rich Tic Tac Toe game built with React and Vite. Challenge your friends or test your skills against an unbeatable AI!

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-Rolldown-646CFF?style=flat-square&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## ✨ Features

- **🤖 AI Mode** – Play against an unbeatable AI powered by the Minimax algorithm
- **👥 PvP Mode** – Challenge a friend in local multiplayer
- **🎯 Score Tracking** – Keep track of wins, losses, and draws
- **🎉 Celebrations** – Confetti animations on victory
- **🔊 Sound Effects** – Audio feedback for moves, wins, and resets
- **📱 Responsive Design** – Works on desktop and mobile devices
- **⚡ Fast & Modern** – Built with React 19 and Vite for blazing-fast performance

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/arushkivi/xo_game.git
   cd xo_game
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

## 🎮 How to Play

1. **Choose your mode:**
   - **PvP** – Two players take turns (X goes first)
   - **vs AI** – Play as X against the AI (O)

2. **Click on any empty square** to make your move

3. **Win by getting 3 in a row** – horizontally, vertically, or diagonally

4. **Click "Reset Game"** to start a new round

## 🛠️ Tech Stack

- **React 19** – UI library
- **Vite (Rolldown)** – Build tool and dev server
- **Canvas Confetti** – Victory celebrations
- **Web Audio API** – Sound effects
- **CSS3** – Styling and animations

## 📁 Project Structure

```
xo-game/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── App.jsx         # Main game component
│   ├── App.css         # Game styles
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🧠 AI Algorithm

The AI uses the **Minimax algorithm** to calculate the optimal move. It evaluates all possible game states and chooses the move that maximizes its chances of winning while minimizing yours. This makes the AI unbeatable – the best you can do is a draw!

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**arushkivi**

- GitHub: [@arushkivi](https://github.com/arushkivi)

---

⭐ If you enjoyed this game, please give it a star on GitHub!
