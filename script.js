const rows = 10;
const cols = 10;
const totalMines = 20;
let board = [];
let gameOver = false;

// Initialize the board
function createBoard() {
    board = [];
    const boardElement = document.getElementById('board');
    boardElement.innerHTML = ''; // Clear the board

    for (let i = 0; i < rows; i++) {
        const row = [];
        for (let j = 0; j < cols; j++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.row = i;
            cell.dataset.col = j;
            cell.addEventListener('click', revealCell);
            boardElement.appendChild(cell);
            row.push({ element: cell, mine: false, revealed: false, flagged: false });
        }
        board.push(row);
    }

    placeMines();
}

// Place mines randomly
function placeMines() {
    let minesPlaced = 0;
    while (minesPlaced < totalMines) {
        const row = Math.floor(Math.random() * rows);
        const col = Math.floor(Math.random() * cols);

        if (!board[row][col].mine) {
            board[row][col].mine = true;
            minesPlaced++;
        }
    }
}

// Reveal a cell
function revealCell(event) {
    if (gameOver) return;

    const cell = event.target;
    const row = cell.dataset.row;
    const col = cell.dataset.col;

    if (board[row][col].revealed || board[row][col].flagged) return;

    board[row][col].revealed = true;
    cell.classList.add('revealed');

    if (board[row][col].mine) {
        cell.textContent = '💣';
        gameOver = true;
        alert("Game Over!");
        return;
    }

    const adjacentMines = countAdjacentMines(row, col);
    if (adjacentMines > 0) {
        cell.textContent = adjacentMines;
    } else {
        // Reveal adjacent cells if no mines nearby
        revealAdjacentCells(row, col);
    }
}

// Count mines around a cell
function countAdjacentMines(row, col) {
    let count = 0;
    for (let r = -1; r <= 1; r++) {
        for (let c = -1; c <= 1; c++) {
            const newRow = parseInt(row) + r;
            const newCol = parseInt(col) + c;
            if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols && board[newRow][newCol].mine) {
                count++;
            }
        }
    }
    return count;
}

// Reveal adjacent cells recursively
function revealAdjacentCells(row, col) {
    for (let r = -1; r <= 1; r++) {
        for (let c = -1; c <= 1; c++) {
            const newRow = parseInt(row) + r;
            const newCol = parseInt(col) + c;
            if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols && !board[newRow][newCol].revealed) {
                const cell = board[newRow][newCol].element;
                revealCell({ target: cell });
            }
        }
    }
}

// Reset the game
function resetGame() {
    gameOver = false;
    createBoard();
}

document.getElementById('reset').addEventListener('click', resetGame);

// Initialize the game
createBoard();