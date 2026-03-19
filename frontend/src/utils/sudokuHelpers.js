export const isDuplicate = (board,row,col,value)=>{

  if(value === 0) return false;

  for(let j=0;j<9;j++){
    if(j!==col && board[row][j]===value) return true;
  }

  for(let i=0;i<9;i++){
    if(i!==row && board[i][col]===value) return true;
  }

  const startRow = Math.floor(row/3)*3;
  const startCol = Math.floor(col/3)*3;

  for(let i=0;i<3;i++){
    for(let j=0;j<3;j++){
      const r=startRow+i;
      const c=startCol+j;

      if((r!==row || c!==col) && board[r][c]===value){
        return true;
      }
    }
  }

  return false;
};

export const isRowComplete = (board,solution,row)=>{
  return board[row].every((val,j)=>val===solution[row][j]);
};

export const isColComplete = (board,solution,col)=>{
  return board.every((row,i)=>row[col]===solution[i][col]);
};

export const isBoxComplete = (board,solution,row,col)=>{

  const sr=Math.floor(row/3)*3;
  const sc=Math.floor(col/3)*3;

  for(let i=0;i<3;i++){
    for(let j=0;j<3;j++){
      if(board[sr+i][sc+j]!==solution[sr+i][sc+j]){
        return false;
      }
    }
  }

  return true;
};