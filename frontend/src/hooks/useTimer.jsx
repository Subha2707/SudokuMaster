import { useState, useEffect } from "react";

function useTimer(){

  const [time,setTime] = useState(0);
  const [gameStarted,setGameStarted] = useState(false);
  const [gameOver,setGameOver] = useState(false);

  const maxTime = 15*60;

  useEffect(()=>{

    if(!gameStarted || gameOver) return;

    const timer = setInterval(()=>{

      setTime(t=>{
        if(t>=maxTime){
          clearInterval(timer);
          setGameOver(true);
          return maxTime;
        }
        return t+1;
      });

    },1000);

    return ()=>clearInterval(timer);

  },[gameStarted,gameOver,maxTime]);

  return {
    time,
    setTime,
    gameStarted,
    setGameStarted,
    gameOver,
    setGameOver
  };

}

export default useTimer;