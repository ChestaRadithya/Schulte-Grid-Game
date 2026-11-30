# Schulte Grid

A browser-based cognitive focus and speed-reading game built with vanilla **HTML5**, **CSS3**, and **JavaScript**. Inspired by German psychiatrist Dr. Walter Schulte's visual attention exercise, players race against the clock to click shuffled numbers in ascending order.

## Features

- **Player Login & Session Management:** Validates username and password (minimum 8 characters) and transfers player data (`sg_username` and `sg_level`) between pages using `sessionStorage`.
- **Three Difficulty Levels:**
  | Level | Grid Size | Number Range | Time Limit | Mistakes Allowed |
  | :--- | :---: | :---: | :---: | :---: |
  | **Easy** | 3 × 3 | 1 – 9 | 25 seconds | 3 |
  | **Medium** | 4 × 4 | 1 – 16 | 35 seconds | 3 |
  | **Hard** | 5 × 5 | 1 – 25 | 45 seconds | 3 |
- **Live Heads-Up Display (HUD):** Displays the active player's username, current level, target number indicator, remaining lives (3 hearts), and a countdown timer.
- **Interactive Feedback:** Instant visual cues for correct tiles, temporary red shake feedback on wrong clicks, and end-game modals (`FINISH!` / `GAME OVER`) showing total elapsed solve time.
- **Quick Replay & Level Switching:** Restart the current grid, switch difficulty levels directly from the end-game modal, or log out to switch accounts.

## Project Structure

```text
├── index.html   # Login screen (username, password, and level selection)
├── game.html    # Main game arena, HUD, and result modal
├── style.css    # Unified dark-slate styling, responsive grid layout, and animations
├── login.js     # Form validation and sessionStorage initialization
├── game.js      # Fisher-Yates grid shuffling, timer logic, click validation, and modal controls
└── README.md    # Project documentation
```

## How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd <repository-folder-name>
   ```
2. **Launch the game:**
   - Open `index.html` directly in any modern web browser, **or**
   - Use the **Live Server** extension in VS Code and click **Go Live** on `index.html`.
3. Enter any username, a password with at least 8 characters, choose your difficulty level, and click **MULAI**.

## Team Roles & Architecture

This project was developed collaboratively by a 3-person team:
- **Member 1 (UI/UX & Visual Architect):** Semantic HTML structure (`index.html`, `game.html`) and responsive styling (`style.css`).
- **Member 2 (Data Flow & State Engineer):** Login validation (`login.js`), `sessionStorage` state transfer, countdown timer, and end-game modal state (`game.js`).
- **Member 3 (Core Gameplay Developer):** Dynamic grid generation, Fisher-Yates array shuffling, sequential click validation, and life-tracking logic (`game.js`).