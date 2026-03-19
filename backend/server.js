const express = require("express");
const cors = require("cors");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: "*"
}));


app.use(express.json());

function createGrid(){
    return Array.from({ length : 9}, ()=>
        Array(9).fill(0)
    );
}

function isValid(board, row, col, num){

    for(let x = 0; x < 9; x++){
        if(board[row][x] == num) return false;
    }
    for(let y = 0; y < 9; y++){
        if(board[y][col] == num) return false;
    }

    let startRow = row - row % 3;
    let startCol = col - col % 3;

    for(let i = 0; i < 3; i++){
        for(let j = 0; j < 3; j++){
            if(board[startRow+i][startCol+j] === num){
                return false;
            }
        }
    }

    return true;
}

function solve(board){
    for(let row = 0; row < 9; row++){
        for(let col = 0; col < 9; col++){

            if(board[row][col] === 0){

                for(let num = 1; num <= 9; num++){

                    if(isValid(board,row,col,num)){
                        
                        board[row][col] = num;

                        if(solve(board)) return true;

                        board[row][col] = 0;
                    }
                }

                return false;
            }
        }
    }

    return true;
}

function generateFullGrid() {
  let board = createGrid();
  solve(board);
  return board;
}

function removeCells(board, difficulty = 40) {

    let removed = 0;

    while (removed < difficulty) {

    let row = Math.floor(Math.random() * 9);
    let col = Math.floor(Math.random() * 9);

    if (board[row][col] !== 0) {
      board[row][col] = 0;
      removed++;
    }
  }

  return board;
}

app.get("/generate", (req, res) => {

    let fullGrid = generateFullGrid();
    const difficulty = parseInt(req.query.remove) || 40;

    let puzzle = removeCells(
        JSON.parse(JSON.stringify(fullGrid)),
        difficulty
    );

    res.json({
        puzzle,
        solution: fullGrid
    });

});


app.listen(PORT, ()=>{
    console.log("Server running on Port 5000");
});