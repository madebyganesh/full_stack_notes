
let gameOver = false;
let player1;
let player2;

let player1Symbol;
let player2Symbol;
let currentplayer;

let button1 = document.createElement('button');
let button2 = document.createElement('button');

button1.textContent = 'X';
button2.textContent = 'O';

let options = document.getElementById('options');

options.appendChild(button1);
options.appendChild(button2);


// START GAME
function startGame() {

    gameOver = false;

    // Reset board when starting a new game
    board.forEach(cell => {
        cell.textContent = '';
        cell.disabled = false;
        cell.classList.remove('winner');
    });

    player1 = Math.floor(Math.random() * 2);
    player2 = player1 === 0 ? 1 : 0;

    options.style.display = 'block';

    console.log('Player 1:', player1);
    console.log('Player 2:', player2);

    document.getElementById('start-button').style.display = 'none';

    selectSymbol();
}


// SELECT SYMBOL
function selectSymbol() {

    let firstPlayer = player1 === 0 ? 2 : 1;

    currentplayer = firstPlayer;

    document.getElementById('moves').textContent =
        `Player ${firstPlayer}, please select your symbol`;

    button1.addEventListener('click', assignSymbol);
    button2.addEventListener('click', assignSymbol);
}


// ASSIGN SYMBOL
function assignSymbol() {

    let selectedSymbol = this.textContent;

    if (player1 === 1) {
        player1Symbol = selectedSymbol;
        player2Symbol = selectedSymbol === 'X' ? 'O' : 'X';
    }
    else {
        player2Symbol = selectedSymbol;
        player1Symbol = selectedSymbol === 'X' ? 'O' : 'X';
    }

    options.style.display = 'none';

    console.log('Player 1 Symbol:', player1Symbol);
    console.log('Player 2 Symbol:', player2Symbol);

    button1.removeEventListener('click', assignSymbol);
    button2.removeEventListener('click', assignSymbol);

    document.getElementById('moves').textContent =
        `Player ${currentplayer}'s turn`;
}


// GET BOARD
let board = document.querySelectorAll('.cell');

let moves = 0;


// CELL CLICK EVENT
board.forEach(cell => {

    cell.addEventListener('click', () => {

        // MISTAKE: Original code did not check gameOver.
        // This prevents players from clicking after the game ends.
        if (gameOver) {
            return;
        }

        // Prevent moves before the game starts or symbol selection finishes
        if (
            document.getElementById('start-button').style.display !== 'none' ||
            options.style.display === 'block'
        ) {
            return;
        }

        if (cell.textContent !== '') {
            alert('Cell already occupied. Please choose another cell.');
            return;
        }

        if (currentplayer === 1) {

            cell.textContent = player1Symbol;

            // MISTAKE: Original code did not stop the next turn after winning.
            if (checkWinner(player1Symbol)) {
                return;
            }

            currentplayer = 2;

            console.log('Player 2 turn');
        }

        else {

            cell.textContent = player2Symbol;

            // MISTAKE: Original code did not stop the next turn after winning.
            if (checkWinner(player2Symbol)) {
                return;
            }

            currentplayer = 1;

            console.log('Player 1 turn');
        }

        // Count moves to check draw
        moves++;

        // NEW: Check whether all cells are occupied
        if (moves === 9 && !gameOver) {
            gameOver = true;
            document.getElementById('moves').textContent = "It's a Draw!";
            board.forEach(cell => cell.disabled = true);
            return;
        }

        document.getElementById('moves').textContent =
            `Player ${currentplayer}'s turn`;

    });

});


// WINNING COMBINATIONS
let winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];


// CHECK WINNER
function checkWinner(symbol) {

    for (let combination of winningCombinations) {

        if (
            board[combination[0]].textContent === symbol &&
            board[combination[1]].textContent === symbol &&
            board[combination[2]].textContent === symbol
        ) {

            let winner = symbol === player1Symbol ? 1 : 2;

            alert(`Player ${winner} wins!`);

            gameOver = true;

            // Highlight winning combination
            combination.forEach(index => {
                board[index].classList.add('winner');
            });

            // Prevent further clicks after winning
            board.forEach(cell => cell.disabled = true);

            return true;
        }

        // MISTAKE: Original return false was inside the for loop.
        // It was checking only the first winning combination.
    }

    // CORRECTION: return false moved outside the loop.
    return false;
}


// RESET GAME
function resetGame() {

    gameOver = false;

    // Reset move count
    moves = 0;

    // Clear all cells
    board.forEach(cell => {
        cell.textContent = '';
        cell.disabled = false;
        cell.classList.remove('winner');
    });

    // Hide symbol selection
    options.style.display = 'none';

    // Show start button again
    document.getElementById('start-button').style.display = 'inline-block';

    // Clear player information
    document.getElementById('moves').textContent = '';

}
