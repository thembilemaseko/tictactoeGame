const cells = Array.from(document.querySelectorAll(".cell"));
const statusText = document.getElementById("status");
const newRoundButton = document.getElementById("newRound");
const resetScoresButton = document.getElementById("resetScores");
const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");
const scoreDraw = document.getElementById("scoreDraw");

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

let board = Array(9).fill("");
let currentPlayer = "X";
let roundOver = false;
let scores = {
  X: 0,
  O: 0,
  draw: 0
};

function updateStatus(message) {
  statusText.textContent = message;
}

function renderScores() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
  scoreDraw.textContent = scores.draw;
}

function getWinner() {
  for (const line of winningLines) {
    const [a, b, c] = line;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line };
    }
  }

  return null;
}

function finishRound(winner) {
  roundOver = true;

  if (winner) {
    scores[winner.player] += 1;
    winner.line.forEach((index) => cells[index].classList.add("win"));
    updateStatus(`Player ${winner.player} wins!`);
  } else {
    scores.draw += 1;
    updateStatus("It's a draw.");
  }

  renderScores();
  cells.forEach((cell) => {
    cell.disabled = true;
  });
}

function playMove(index) {
  if (roundOver || board[index]) {
    return;
  }

  board[index] = currentPlayer;
  cells[index].textContent = currentPlayer;
  cells[index].classList.add(currentPlayer.toLowerCase());
  cells[index].setAttribute("aria-label", `Square ${index + 1}, ${currentPlayer}`);
  cells[index].disabled = true;

  const winner = getWinner();

  if (winner) {
    finishRound(winner);
    return;
  }

  if (board.every(Boolean)) {
    finishRound(null);
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus(`Player ${currentPlayer}, choose a square.`);
}

function startNewRound() {
  board = Array(9).fill("");
  currentPlayer = "X";
  roundOver = false;
  updateStatus("Player X, choose a square.");

  cells.forEach((cell, index) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.className = "cell";
    cell.setAttribute("aria-label", `Square ${index + 1}`);
  });
}

function resetScores() {
  scores = {
    X: 0,
    O: 0,
    draw: 0
  };
  renderScores();
  startNewRound();
}

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => playMove(index));
});

newRoundButton.addEventListener("click", startNewRound);
resetScoresButton.addEventListener("click", resetScores);

renderScores();