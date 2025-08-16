// Game setup
let currentPlayer = 'X';
let gameState = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

const winningCombos = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // columns
    [0,4,8], [2,4,6] // diagonals
];

// DOM Elements
const cells = document.querySelectorAll('.cell');
const gameStatus = document.querySelector('.game-status');
const resetButton = document.querySelector('.reset-btn');

// Handle player moves
function handleCellClick(e) {
    const cellIndex = e.target.getAttribute('data-index');
    
    if (gameState[cellIndex] !== '' || !gameActive) {
        return;
    }
    
    gameState[cellIndex] = currentPlayer;
    e.target.textContent = currentPlayer;
    
    if (checkWin()) {
        gameStatus.textContent = 'Player ' + currentPlayer + ' won!';
        gameActive = false;
        return;
    }
    
    if (checkDraw()) {
        gameStatus.textContent = 'Game ended in a tie!';
        gameActive = false;
        return;
    }
    
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    gameStatus.textContent = "Player " + currentPlayer + "'s turn";
}

function checkWin() {
    for (let combo of winningCombos) {
        if (combo.every(index => gameState[index] === currentPlayer)) {
            combo.forEach(index => cells[index].classList.add('winner')); // highlight
            return true;
        }
    }
    return false;
}

function checkDraw() {
    return gameState.every(cell => cell !== '');
}

function resetGame() {
    currentPlayer = 'X';
    gameState = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    gameStatus.textContent = "Player X's turn";
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('winner'); // remove highlight
    });
}

// Event Listeners
cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetButton.addEventListener('click', resetGame);
