# p5.js First-Person Boxing Game

A simple yet fun first-person boxing game built with the creative coding library p5.js. Test your reflexes against a computer-controlled opponent in the ring. The first to land 10 punches wins the match!

![Gameplay GIF](https://i.imgur.com/your-gif-filename.gif)
_**(It's highly recommended to replace the link above with a real animated GIF of your gameplay!)**_

---

## 🎮 How to Play

The objective is to hit your opponent 10 times before they hit you. You need to find openings in their defense to land a punch.

### Controls
* `A` **Key**: Throw a **Left Punch**.
* `D` **Key**: Throw a **Right Punch**.
* `Spacebar`: **Hold** to **Block** incoming attacks.

---

## ✨ Features

* **First-Person Perspective:** See the action through your own eyes, with your gloves ready in the foreground.
* **Simple Controls:** Easy-to-learn attack and defend mechanics.
* **Basic AI Opponent:** The opponent randomly switches between attacking, blocking, and being idle, providing a dynamic challenge.
* **Scoring System:** A clear score tracker for both the player and the opponent.
* **Game States:** Includes a start menu, the main game loop, and a game-over screen.
* **Pure p5.js:** Built with no external dependencies other than the p5.js library itself.

---

## 🚀 Getting Started

You can run this game in two main ways:

### 1. Using the p5.js Web Editor (Easiest)
1.  Open the [p5.js Web Editor](https://editor.p5js.org/).
2.  Copy the contents of `sketch.js` from this repository and paste it into the editor's `sketch.js` file.
3.  Copy the contents of `index.html` and paste it into the editor's `index.html` file.
4.  Press the "Play" button to start the game.

### 2. Running Locally
1.  Clone or download this repository to your local machine.
2.  Navigate to the project directory.
3.  You need to run it on a local web server to avoid browser security issues with local files.
    * If you have Node.js, you can install and run `live-server`:
        ```bash
        npm install -g live-server
        live-server
        ```
    * If you use VS Code, you can install the "Live Server" extension and click "Go Live".
4.  Your browser will open with the game running.

---

## 🛠️ Tech Stack

* **Core Library:** [p5.js](https://p5js.org/)
* **Language:** JavaScript
* **Platform:** HTML5 Canvas

---

## 🔮 Future Improvements

This is a simple implementation with lots of room for expansion. Some ideas include:
* [ ] Adding sound effects for punches, blocks, and win/loss events.
* [ ] Implementing a health bar system instead of a point system.
* [ ] Creating more complex AI patterns and difficulty levels.
* [ ] Adding visual feedback like screen shake on getting hit.
* [ ] A round system with a timer.

---

## 📄 License

This project is licensed under the MIT License - see the `LICENSE.md` file for details.
