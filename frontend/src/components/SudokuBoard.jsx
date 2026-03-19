import React, { useRef, useState } from "react";
import SudokuCell from "./SudokuCell";
import {
  isDuplicate,
  isRowComplete,
  isColComplete,
  isBoxComplete
} from "../utils/sudokuHelpers";

function SudokuBoard({
  board,
  setBoard,
  solution,
  setMistakes,
  maxMistakes,
  setGameOver,
  history,
  setHistory,
  gameOver,
  selectedCell,
  setSelectedCell,
  activeNumber
}){


  const cellRefs=useRef([]);

  const handleChange=(row,col,value)=>{

    if(gameOver) return;

    if(!/^[1-9]?$/.test(value)) return;

    const num=value===""?0:parseInt(value);

    const newBoard=[...board];

    setHistory([...history,JSON.parse(JSON.stringify(board))]);

    newBoard[row][col]=num;


    if(num!==0 && num!==solution[row][col]){
      setMistakes(prev=>{
        const m=prev+1;
        if(m>=maxMistakes) setGameOver(true);
        return m;
      });
    }

    setBoard(newBoard);
  };

  const isHighlighted=(row,col)=>{
    if(!selectedCell) return false;

    return (
      row===selectedCell.row ||
      col===selectedCell.col ||
      (
        Math.floor(row/3)===Math.floor(selectedCell.row/3) &&
        Math.floor(col/3)===Math.floor(selectedCell.col/3)
      )
    );
  };

  // ✅ FIXED SAME NUMBER LOGIC
  const sameNumber=(value,row,col)=>{

    let target = null;

    // Priority 1 → selected cell value
    if(selectedCell){
      const selectedValue = board[selectedCell.row][selectedCell.col];
      if(selectedValue !== 0){
        target = selectedValue;
      }
    }

    // Priority 2 → keypad / last typed number
    if(!target && activeNumber){
      target = activeNumber;
    }

    if(!target) return false;

    return value === target;
  };

  const handleKeyDown=(e,row,col)=>{
    if(gameOver) return;

    const move=(r,c)=>{
      if(r<0||r>8||c<0||c>8) return;
      setSelectedCell({row:r,col:c});
      const index=r*9+c;
      cellRefs.current[index]?.focus();
    };

    if(e.key==="ArrowUp") move(row-1,col);
    if(e.key==="ArrowDown") move(row+1,col);
    if(e.key==="ArrowLeft") move(row,col-1);
    if(e.key==="ArrowRight") move(row,col+1);
  };

  return(
    <div className="grid">

      {board.map((row,i)=>
        row.map((cell,j)=>(
          <SudokuCell
            key={i+"-"+j}
            i={i}
            j={j}
            cell={cell}
            board={board}
            solution={solution}
            selectedCell={selectedCell}
            setSelectedCell={setSelectedCell}
            handleChange={handleChange}
            handleKeyDown={handleKeyDown}
            gameOver={gameOver}
            cellRef={(el)=>cellRefs.current[i*9+j]=el}
            isHighlighted={isHighlighted}
            sameNumber={sameNumber}
            isDuplicate={isDuplicate}
            isRowComplete={isRowComplete}
            isColComplete={isColComplete}
            isBoxComplete={isBoxComplete}
          />
        ))
      )}

    </div>
  );
}

export default SudokuBoard;