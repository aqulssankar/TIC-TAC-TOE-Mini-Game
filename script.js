// ---------- 1. Grab elements from the page ----------
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

// ---------- 2. Game state (the data the game remembers) ----------
let board = ["", "", "", "", "", "", "", "", ""]; // 9 empty cells
let currentPlayer = "X";
let gameActive = true; // becomes false when someone wins or it's a draw

// All 8 ways to win (each number is a cell position 0-8)
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

// ---------- 3. Handle a player's move ----------
function handleCellClick(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index); // which cell was clicked (0-8)

  // Stop if the cell is already taken or the game is over
  if (board[index] !== "" || !gameActive) {
    return;
  }

  // Save the move and show it on the screen
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase()); // adds class "x" or "o"

  // After every move: win? draw? otherwise next player
  const winningLine = checkWinner();

  if (winningLine) {
    statusText.textContent = "Player " + currentPlayer + " wins! 🎉";
    highlightWinner(winningLine);
    gameActive = false;
  } else if (checkDraw()) {
    statusText.textContent = "It's a draw!";
    gameActive = false;
  } else {
    switchPlayer();
  }
}

// ---------- 4. Check for a winner ----------
// Returns the winning combination (e.g. [0, 1, 2]) or null if no winner
function checkWinner() {
  for (let i = 0; i < winningCombinations.length; i++) {
    const combo = winningCombinations[i];
    const a = board[combo[0]];
    const b = board[combo[1]];
    const c = board[combo[2]];

    // All three must be the same AND not empty
    if (a !== "" && a === b && b === c) {
      return combo;
    }
  }
  return null;
}

// Add the "win" class to the three winning cells
function highlightWinner(combo) {
  for (let i = 0; i < combo.length; i++) {
    cells[combo[i]].classList.add("win");
  }
}

// ---------- 5. Check for a draw ----------
// Draw = no empty cells left (we only call this after checking for a winner)
function checkDraw() {
  return !board.includes("");
}

// ---------- 6. Switch players ----------
function switchPlayer() {
  if (currentPlayer === "X") {
    currentPlayer = "O";
  } else {
    currentPlayer = "X";
  }
  statusText.textContent = "Player " + currentPlayer + "'s turn";
}

// ---------- 7. Restart the game ----------
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's turn";

  // Clear every cell: remove text and the x / o / win classes
  for (let i = 0; i < cells.length; i++) {
    cells[i].textContent = "";
    cells[i].className = "cell";
  }
}

// ---------- 8. Listen for clicks ----------
for (let i = 0; i < cells.length; i++) {
  cells[i].addEventListener("click", handleCellClick);
}
restartButton.addEventListener("click", restartGame);
