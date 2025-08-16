const board = document.getElementById("board");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");
const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");
const draws = document.getElementById("draws");

const twoPlayerBtn = document.getElementById("twoPlayerBtn");
const aiBtn = document.getElementById("aiBtn");

let cells = [];
let currentPlayer = "X";
let gameActive = false;
let mode = null; // "2P" veya "AI"
let scores = { X: 0, O: 0, draw: 0 };

function createBoard() {
    board.innerHTML = "";
    cells = [];
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.index = i;
        cell.addEventListener("click", handleCellClick);
        board.appendChild(cell);
        cells.push(cell);
    }
}

function handleCellClick(e) {
    const cell = e.target;
    if (!gameActive || cell.textContent !== "") return;

    cell.textContent = currentPlayer;

    if (checkWinner(currentPlayer)) {
        endGame(false);
    } else if (cells.every(cell => cell.textContent !== "")) {
        endGame(true);
    } else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusText.textContent = `Sıra: ${currentPlayer}`;
        if (mode === "AI" && currentPlayer === "O") {
            aiMove();
        }
    }
}

function aiMove() {
    const emptyCells = cells.filter(c => c.textContent === "");
    if (emptyCells.length === 0) return;

    // Basit AI: rastgele seçim
    const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    randomCell.textContent = "O";

    if (checkWinner("O")) {
        endGame(false);
    } else if (cells.every(cell => cell.textContent !== "")) {
        endGame(true);
    } else {
        currentPlayer = "X";
        statusText.textContent = `Sıra: ${currentPlayer}`;
    }
}

function checkWinner(player) {
    const winPatterns = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];
    for (let pattern of winPatterns) {
        if (pattern.every(i => cells[i].textContent === player)) {
            pattern.forEach(i => cells[i].classList.add("winner"));
            return true;
        }
    }
    return false;
}

function endGame(draw) {
    gameActive = false;
    if (draw) {
        statusText.textContent = "🤝 Berabere!";
        scores.draw++;
        draws.textContent = scores.draw;
    } else {
        statusText.textContent = `🎉 Oyuncu ${currentPlayer} Kazandı!`;
        scores[currentPlayer]++;
        if (currentPlayer === "X") scoreX.textContent = scores.X;
        else scoreO.textContent = scores.O;
    }
}

function resetGame() {
    createBoard();
    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = `Sıra: ${currentPlayer}`;
}

twoPlayerBtn.addEventListener("click", () => {
    mode = "2P";
    resetGame();
});

aiBtn.addEventListener("click", () => {
    mode = "AI";
    resetGame();
});

resetBtn.addEventListener("click", resetGame);

// Başlangıçta tabloyu hazırla
createBoard();