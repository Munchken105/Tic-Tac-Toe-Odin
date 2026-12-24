const player = function(name,score,marker){
    return {name,score,marker};
}();

const gameboard = (() => {
    let board = ["","","","","","","","",""];

    const getBoard = () => {
        return board;
    };

    const placeMark =  (index, marker) => {
        if(board[index] === ""){
            board[index] = marker;
            return true;
        }
        else {
            return false;
        }
    };

    const resetBoard = () => {
        board = ["","","","","","","","",""];
    };
    
    return { getBoard, placeMark, resetBoard };
})();

