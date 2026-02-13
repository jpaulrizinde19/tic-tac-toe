const Gameboard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];
    const getBoard = () => board;
    const setCell = (index, marker) => {
        if (board[index] === "") {
            board[index] = marker;
            return true;
        }
        return false;
    };
    const getCell = (index) => board[index];
    const resetBoard = () => {
        board = ["", "", "", "", "", "", "", "", ""];
    };
    return { getBoard, setCell, getCell, resetBoard };
})();

const Player = (name, marker) => {
    return { name, marker };
};

const GameController = (() => {
    const player1 = Player("Player X", "X");
    const player2 = Player("Player O", "O");
    let currentPlayer = player1;
    let isGameOver = false;
    const getCurrentPlayer = () => currentPlayer;
    const switchPlayer = () => {
        currentPlayer = currentPlayer === player1 ? player2 : player1;
    };
    const checkWinner = () => {
        const b = Gameboard.getBoard();
        const winCombos = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];
        for (let combo of winCombos) {
            const [a, b1, c] = combo;
            if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
                return b[a];
            }
        }
        if (b.every(cell => cell !== "")) return 'Draw';
        return null;
    };
    const PlayRound = (index) => {
        if (isGameOver || !Gameboard.setCell(index, currentPlayer.marker)) return;
        DisplayController.render();
        const result = checkWinner();
        if (result) {
            isGameOver = true;
            if (result === 'Draw') {
                DisplayController.setStatus("It's a draw!");
            } else {
                DisplayController.setStatus(`${currentPlayer.name} wins!`);
            }
        } else {
            switchPlayer();
            DisplayController.setStatus(`${currentPlayer.name}'s turn`);
        }
    };
    const restart = () => {
        Gameboard.resetBoard();
        isGameOver = false;
        currentPlayer = player1;
        DisplayController.render();
        DisplayController.setStatus(`${currentPlayer.name}'s turn`);
    };
    return { PlayRound, restart, getCurrentPlayer };
})();

const DisplayController = (() => {
    const boardElement = document.getElementById('gameboard');
    const statusElement = document.getElementById('status');
    const restartBtn = document.getElementById('restart');
    const render = () => {
        boardElement.innerHTML = "";
        const board = Gameboard.getBoard();
        board.forEach((cell, index) => {
            const cellDiv = document.createElement('div');
            cellDiv.classList.add('square');
            cellDiv.textContent = cell;
            cellDiv.addEventListener('click', () => GameController.PlayRound(index));
            boardElement.appendChild(cellDiv);
        });
    };
    const setStatus = (message) => {
        statusElement.textContent = message;
    };
    restartBtn.addEventListener('click', GameController.restart);
    render();
    setStatus(`${GameController.getCurrentPlayer().name}'s turn`);
    return { render, setStatus };
})();

