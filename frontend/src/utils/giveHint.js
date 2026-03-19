function giveHint(board,setBoard,solution,hintUsed,setHintUsed){

  if(hintUsed) return;

  for(let i=0;i<9;i++){

    for(let j=0;j<9;j++){

      if(board[i][j] === 0){

        const newBoard=[...board];
        newBoard[i][j]=solution[i][j];

        setBoard(newBoard);
        setHintUsed(true);

        return;
      }

    }

  }

}

export default giveHint;