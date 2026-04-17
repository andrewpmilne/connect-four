const gameBoard = document.querySelector(".game-board");
const restartButton = document.getElementById("restart-button");
const playerSpan = document.getElementById("player");

const rows = 6;
const cols = 7;
const board = [];

let gameOver = false;

restartButton.addEventListener("click", restart);

for (let r = 0; r < rows; r++) {
    board[r] = [];
    for (let c = 0; c < cols; c++) {
        board[r][c] = null;
    }
}

const buttonRow = document.createElement("div");
buttonRow.classList.add("button-row");

for (let c = 0; c < cols; c++) {
    const btn = document.createElement("button");
    btn.classList.add("col-button");
    btn.textContent = "↓";

    btn.addEventListener("click", () => playerTurn(c));

    buttonRow.appendChild(btn);
}

gameBoard.appendChild(buttonRow);

const grid = document.createElement("div");
grid.classList.add("grid");

for (let r = 0; r < rows; r++) {
    const rowDiv = document.createElement("div");
    rowDiv.classList.add("row");

    for (let c = 0; c < cols; c++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.row = r;
        cell.dataset.col = c;
        rowDiv.appendChild(cell);
    }

    grid.appendChild(rowDiv);
}

gameBoard.appendChild(grid);

let currentPlayer = "red";
playerSpan.style.color = currentPlayer;

function playerTurn(col) {
    if (gameOver) return;

    const row = getAvailableRow(col);

    if (row === -1) return;

    board[row][col] = currentPlayer;

    updateUI(row, col);

    const hasWon = checkWin();
    if (hasWon) {
        setTimeout(() => {
            alert(`${currentPlayer} wins!`);
        }, 50);
        gameOver = true;
        return;
    }

    const draw = checkdraw();
    if (draw) {
        setTimeout(() => {
            alert("Draw!");
        }, 50);
        gameOver = true;
        return;
    }

    switchPlayer();
}

function getAvailableRow(col) {
    for (let r = rows - 1; r >= 0; r--) {
        if (board[r][col] === null) return r;
    }
    return -1;
}

function updateUI(row, col) {
    const cell = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
    cell.style.backgroundColor = currentPlayer;
}

function switchPlayer() {
    currentPlayer = currentPlayer === "red" ? "blue" : "red";

    playerSpan.textContent = currentPlayer;
    playerSpan.style.color = currentPlayer;
}

function checkWin() {
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {

            if (board[r][c] !== currentPlayer) continue;

            if (
                c + 3 < cols &&
                board[r][c] === currentPlayer &&
                board[r][c + 1] === currentPlayer &&
                board[r][c + 2] === currentPlayer &&
                board[r][c + 3] === currentPlayer
            ) {
                return true;
            }

            if (
                r + 3 < rows &&
                board[r][c] === currentPlayer &&
                board[r + 1][c] === currentPlayer &&
                board[r + 2][c] === currentPlayer &&
                board[r + 3][c] === currentPlayer
            ) {
                return true;
            }

            if (
                r + 3 < rows &&
                c + 3 < cols &&
                board[r][c] === currentPlayer &&
                board[r + 1][c + 1] === currentPlayer &&
                board[r + 2][c + 2] === currentPlayer &&
                board[r + 3][c + 3] === currentPlayer
            ) {
                return true;
            }

            if (
                r + 3 < rows &&
                c - 3 >= 0 &&
                board[r][c] === currentPlayer &&
                board[r + 1][c - 1] === currentPlayer &&
                board[r + 2][c - 2] === currentPlayer &&
                board[r + 3][c - 3] === currentPlayer
            ) {
                return true;
            }
        }
    }

    return false;
}

function checkdraw() {
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (board[r][c] === null) {
                return false;
            }
        }
    }
    return true;
}

function restart() {
    const confirmRestart = confirm("Are you sure you want to restart the game?");

    if (!confirmRestart) return;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            board[r][c] = null;

            const cell = document.querySelector(`[data-row="${r}"][data-col="${c}"]`);
            cell.style.backgroundColor = "#ddd";
        }
    }

    currentPlayer = "red";
    playerSpan.textContent = currentPlayer;
    playerSpan.style.color = currentPlayer;

    gameOver = false;
}
