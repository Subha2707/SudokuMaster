function checkWin(board,solution){

  if(board.length === 0) return false;

  for(let i=0;i<9;i++){

    for(let j=0;j<9;j++){

      if(board[i][j] !== solution[i][j])
      return false;

    }

  }

  return true;
}

export default checkWin;