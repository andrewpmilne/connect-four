const gameBoard = document.querySelector(".game-board");

const rows = 6;
const cols = 7;

for (let r = 0; r < rows; r++) {
    const rowDiv = document.createElement("div");
    rowDiv.classList.add("row");

    for (let c = 0; c < cols; c++) {
        const button = document.createElement("button");

        button.dataset.row = r;
        button.dataset.col = c;

        rowDiv.appendChild(button);
    }

    gameBoard.appendChild(rowDiv);
}
