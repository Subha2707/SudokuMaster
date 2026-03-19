function undoMove(history,setBoard,setHistory){

  if(history.length===0) return;

  const previous=history[history.length-1];

  setBoard(previous);
  setHistory(history.slice(0,-1));

}

export default undoMove;