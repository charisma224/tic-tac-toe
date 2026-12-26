// Factory Function for players
// IIFE for Gameboard, Game Controller , Display Controller

function createPlayer(name, marker) {
    return {
        name,
        marker,
    };
};

const Gameboard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;

    console.log(getBoard());

    const placeMark = (index, marker) => {
        if (index < 0 || index > 8 || board[index] !== "") {
            return false;
        }
        board[index] = marker;
        return true
    };
    // console.log(placeMark(1, 'X'));
    const resetBoard = () => {
        board = ["", "", "", "", "", "", "", "", ""];
    };

    return {
        getBoard,
        placeMark,
        resetBoard
    };

})();

const GameController = (() => {
    let players = [];
    let activePlayer;
    let gameOver = false;
    let statusMessage = "";


    const winningCombo = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    const getActivePlayer = () => activePlayer;
    const getStatusMessage = () => statusMessage;
    const isGameOver = () => gameOver;
    
    const switchPlayerTurn = () => {
        if (activePlayer === players[0]){
            activePlayer = players[1];
        } else {
            activePlayer = players[0];
        }
    }

    const checkWinner = (board) => {
        for (const[a, b, c] of winningCombo) {
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }
        if (!board.includes("")){
            return "TIE";
        }
        return null;
    };

  const startGame = (player1Name = "Player 1", player2Name = "Player 2") => {
    players = [
        createPlayer(player1Name.trim() || "Player 1", "X"),
        createPlayer(player2Name.trim() || "Player 2", "O"),
    ];
    activePlayer = players[0];
    gameOver = false;
    Gameboard.resetBoard();
    statusMessage = `${activePlayer.name}'s turn (${activePlayer.marker}).`;
  }
    
    const playRound = (index) => {
        if (gameOver || !activePlayer) {
            return;
        }

        const placed = Gameboard.placeMark(index, activePlayer.marker);

        if (!placed) {
            return;
        }
       

        const result = checkWinner(Gameboard.getBoard());
        if (result === "X" || result === "O") {
            gameOver = true;
            statusMessage = `${activePlayer.name} (${activePlayer.marker}) wins!`;
            return;
        }

        if (result === "TIE"){
            gameOver = true;
            statusMessage = 'It is a tie!';
            return;
        }
        switchPlayerTurn();
        statusMessage = `${activePlayer.name}'s turn (${activePlayer.marker}).`;
    };

    return{
        playRound,
        startGame,
        getActivePlayer,
        getStatusMessage,
        isGameOver,
    };
})();


const DisplayController = (() => {
    const boardElement = document.getElementById("board");
    const statusElement = document.getElementById("status");
    const formElement = document.getElementById("player-form");
    const player1Input = document.getElementById("player1");
    const player2Input = document.getElementById("player2");

    const render = () => {
        const board = Gameboard.getBoard();
        const gameOver = GameController.isGameOver();

        boardElement.innerHTML = "";
        statusElement.textContent = GameController.getStatusMessage();

        board.forEach((cell, index) => {
            const button = document.createElement("button");
            button.classList.add("cell");
            button.textContent = cell;
            button.dataset.index = index;
            button.disabled = cell !== "" || gameOver;
            boardElement.appendChild(button);

        });
    };

    boardElement.addEventListener('click', (event) => {
        if (!event.target.classList.contains("cell")) return;
        const index = Number(event.target.dataset.index);
        GameController.playRound(index);
        render();
    });
    formElement.addEventListener('submit', (e) => {
        e.preventDefault();
        GameController.startGame(player1Input.value, player2Input.value);
        render();
    });

    GameController.startGame(player1Input.value, player2Input.value);
    render();
})();

