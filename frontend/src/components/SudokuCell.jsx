import React, { useEffect, useRef } from "react";

function SudokuCell({
  i,j,
  cell,
  board,
  solution,
  selectedCell,
  setSelectedCell,
  handleChange,
  handleKeyDown,
  gameOver,
  cellRef,
  isHighlighted,
  sameNumber,
  isDuplicate,
  isRowComplete,
  isColComplete,
  isBoxComplete,
  animationKey   
}){

  const localRef = useRef();

  const highlighted = isHighlighted(i,j);
  const duplicate = isDuplicate(board,i,j,cell);

  const rowComplete = isRowComplete(board,solution,i);
  const colComplete = isColComplete(board,solution,j);
  const boxComplete = isBoxComplete(board,solution,i,j);

  const isWrong = (
    cell !== 0 &&
    cell !== solution[i][j]
  );

  
  let delay = "0s";

  if(rowComplete) delay = `${j * 0.1}s`;
  else if(colComplete) delay = `${i * 0.1}s`;
  else if(boxComplete){
    const boxIndex = (i%3)*3 + (j%3);
    delay = `${boxIndex * 0.1}s`;
  }

  
  useEffect(() => {

    if(!localRef.current) return;

    if(rowComplete || colComplete || boxComplete){

      localRef.current.classList.remove("animate");

      void localRef.current.offsetWidth; // 🔥 force reflow

      localRef.current.classList.add("animate");

    }

  }, [animationKey, boxComplete, colComplete, rowComplete]);

  const sameBox =
    
    selectedCell &&
    Math.floor(i/3) === Math.floor(selectedCell.row/3) &&
    Math.floor(j/3) === Math.floor(selectedCell.col/3);


  return(
    <input
      ref={(el)=>{
        localRef.current = el;
        cellRef(el);
      }}
      className={`cell
        ${highlighted ? "highlight":""}
        ${sameNumber(cell,i,j) ? "same-number":""}
        ${duplicate ? "duplicate":""}
        ${isWrong ? "wrong" : ""}
        ${sameBox ? "box-highlight" : ""}
      `}
      style={{animationDelay:delay}}
      value={cell===0?"":cell}
      onClick={()=>setSelectedCell({row:i,col:j})}
      onChange={(e)=>handleChange(i,j,e.target.value)}
      onKeyDown={(e)=>handleKeyDown(e,i,j)}
      disabled={gameOver}
    />
  );
}

export default SudokuCell;