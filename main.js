const Player = function (name, score, marker) {
    return { name, score, marker };
};

// when checking for makers make sure the markers match. check for each marker sepreatly in one pass I dont want to pass twice.
// for rows loop through the first row if the first row is is filled with the same marker than the marker that is associted with that player wins.
// for columns check the second 2nd row if there is a marker above and bellow than we can than the marker that is associated with that player wins.
// for diagonal 1 check the 2nd row 2nd column if there is a marker, than check row 1 and column 1 than if there is a marker there check if there is a marker at row 3 column 3
// for diagonal 2 check the 2nd row 2nd column if there is a marker, than check row 1 and column 3 than if there is a marker there check if there is a marker at row 3 column 1.
// tie if the board is full and no checks pass than it is a tie
// store a array with winning positions a popular method online
//https://www.codedex.io/projects/build-tic-tac-toe-with-javascript / this is the store array with winning positions method repurosed for my code

const gameboard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => {
        return board;
    };
    const checkWin = (player) => {
        const conditions = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];
        return conditions.some((condition) => {
            //array destructuring
            const [a, b, c] = condition;
            return (
                board[a] === player.marker &&
                board[b] === player.marker &&
                board[c] === player.marker
            );
        });
    };

    const checkTie = () => {
        return board.every((value) => {
            return value !==  "";
        });
    };

    const placeMark = (index, marker) => {
        if (board[index] === "") {
            board[index] = marker;
            return true;
        } else {
            return false;
        }
    };

    const resetBoard = () => {
        board = ["", "", "", "", "", "", "", "", ""];
    };

    return { getBoard, placeMark, resetBoard, checkWin, checkTie };
})();

const game = (() => {
    let gameOver = false;
    let p1 = Player("Player 1", 0, "X");
    let p2 = Player("Player 2", 0, "O");
    let currPlayer = p1;
    const init = () => {
        displayDriver.renderScore(p1,p2)

    };

    const createResetBtn = () => {
            const resetDiv = document.querySelector("#reset-div");
            const resetBtn = document.createElement("button");
            resetBtn.id = "reset-btn";
            resetBtn.textContent = "Rematch?";
            resetDiv.appendChild(resetBtn);
    };

    const delResetBtn = () => {
        const resetDiv = document.querySelector("#reset-div");
        const resetBtn = document.querySelector("#reset-btn");
        resetDiv.removeChild(resetBtn);
    };

    const playTurn = (index) => {
        //make it so the board pops up

        if (gameOver) return;
        
        if (gameboard.placeMark(index, currPlayer.marker)) {
            displayDriver.renderBoard();
            if (gameboard.checkWin(currPlayer)) {
                //logic for winning
                console.log(`${currPlayer.name} Wins!`);
                //
                currPlayer.score++;
                displayDriver.renderScore(p1,p2);
                gameOver = true;
                createResetBtn();
                return;
            }
            //bassicaly if currPlayer is p1 switch to p2 if its p2 than switch to p1 tenary opreators are silly
            currPlayer === p1 ? (currPlayer = p2) : (currPlayer = p1);
        }
        if(gameboard.checkTie()){
            gameOver = true;
            createResetBtn();
            return;
        }
    };
    const resetGame = () => {
        //if reset btn is pushed than reset the board and the display driver
        const resetDiv = document.querySelector("#reset-div");
        resetDiv.addEventListener("click", () =>{
            displayDriver.resetBoard();
            gameboard.resetBoard();
            delResetBtn();
            gameOver = false;
        });
    };
    return { playTurn, init, resetGame };
})();

const displayDriver = (() => {
    const board = document.querySelector("#gameboard");
    const sqElements = document.querySelectorAll(".sq");

    const init = (() => {
        board.addEventListener("click", (e) => {
            //place current marker
            const sq = e.target.closest("[data-sq]");

            if (!sq) return;

            const index = Number(sq.dataset.sq);

            game.playTurn(index);
        });
    });

    const renderBoard = () => {
        const board = gameboard.getBoard();

        board.forEach((marker, index ) => {
            const sq = document.querySelector(`[data-sq="${index}"]`);
            sq.textContent = marker;
        });
    }

        const renderScore = (p1, p2) => {
            const p1Text = document.querySelector("#p1");
            const p2Text = document.querySelector("#p2")

            p1Text.textContent = `${p1.name} Score: ${p1.score}`;
            p2Text.textContent = `${p2.name} Score: ${p2.score}`;
        }

        const resetBoard = () => {
            sqElements.forEach((sq) => {
                sq.textContent = "";
            })
        }

    return { init, renderBoard, renderScore, resetBoard }
})();

displayDriver.init();
game.init();
game.resetGame();




//win conditions
// a row a column or diagonal

//  X  X  X
// "" "" ""
// "" "" ""

// "" "" ""
//  X  X  X
// "" "" ""

// "" "" ""
// "" "" ""
//  X  X  X

// X "" ""
// X "" ""
// X "" ""

// ""  X ""
// ""  X ""
// ""  X ""

// "" "" X
// "" "" X
// "" "" X

// X "" ""
// "" X ""
// "" "" X

// "" "" X
// "" X ""
// X "" ""
