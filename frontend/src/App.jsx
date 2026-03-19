import React, { useState ,useEffect} from "react";
import axios from "axios";
import SudokuBoard from "./components/SudokuBoard";
import useTimer from "./hooks/useTimer";
import giveHint from "./utils/giveHint";
import undoMove from "./utils/undoMove";
import "./App.css";

function App(){

  const [board, setBoard] = useState([]);
  const [solution, setSolution] = useState([]);
  const [difficulty, setDifficulty] = useState(40);
  const [showDropdown, setShowDropdown] = useState(false);

  const [mistakes, setMistakes] = useState(0);
  const maxMistakes = 3;

  const [hintUsed,setHintUsed] = useState(false);
  const [darkMode,setDarkMode]=useState(true);
  const [history,setHistory] = useState([]);
  const [selectedCell, setSelectedCell] = useState(null);
  const [score, setScore] = useState(0);

  const [activeNumber, setActiveNumber] = useState(null);

  const {
    time,
    setTime,
    setGameStarted,
    gameOver,
    setGameOver
  } = useTimer();

  /* ================= LOAD GAME FROM LOCAL STORAGE ================= */

  useEffect(()=>{
    const savedGame = localStorage.getItem("sudoku-game");

    if(savedGame){
      const data = JSON.parse(savedGame);

      setBoard(data.board || []);
      setSolution(data.solution || []);
      setMistakes(data.mistakes || 0);
      setTime(data.time || 0);
      setDifficulty(data.difficulty || 40);
      setGameStarted(true);
      setGameOver(data.gameOver || false);
    }
  },[setGameOver, setGameStarted, setTime]);

  /* ================= SAVE GAME ================= */

  useEffect(()=>{
    if(board.length > 0){
      localStorage.setItem("sudoku-game", JSON.stringify({
        board,
        solution,
        mistakes,
        time,
        difficulty,
        gameOver
      }));
    }
  },[board, mistakes, time, difficulty, gameOver]);

  /* ================= GENERATE ================= */

  const generatePuzzle = async ()=>{

    const res = await axios.get(
      `${import.meta.env.VITE_API_URL}/generate?remove=${difficulty}`
    );

    setBoard(res.data.puzzle);
    setSolution(res.data.solution);

    setTime(0);
    setGameStarted(true);
    setGameOver(false);
    setMistakes(0);
    setHintUsed(false);
    setHistory([]);
    setScore(0);

    localStorage.removeItem("sudoku-game"); // reset old game
  };

  /* ================= SOLVED CHECK ================= */

  const isSolved = () => {

    if(board.length === 0) return false;

    for(let i=0;i<9;i++){
      for(let j=0;j<9;j++){
        if(board[i][j] !== solution[i][j]){
          return false;
        }
      }
    }

    return true;
  };

  /* ================= INSERT ================= */

  const insertNumber = (num)=>{

    setActiveNumber(num);

    if(!selectedCell || gameOver) return;

    const newBoard = [...board];
    newBoard[selectedCell.row][selectedCell.col] = num;

    if(num !== solution[selectedCell.row][selectedCell.col]){
      setMistakes(prev=>{
        const m = prev + 1;
        if(m >= maxMistakes) setGameOver(true);
        return m;
      });
    }

    setBoard(newBoard);
  };

  /* ================= SCORE ================= */

  const calculateScore = ()=>{

    const base = 1000;
    const timePenalty = time * 2;
    const mistakePenalty = mistakes * 50;
    const difficultyBonus = parseInt(difficulty) * 5;

    return Math.max(
      base + difficultyBonus - timePenalty - mistakePenalty,
      0
    );
  };

  /* ================= GAME END LOGIC ================= */

  useEffect(()=>{

    if(isSolved()){
      setGameOver(true);

      if(score === 0){
        setScore(calculateScore());
      }
    }

  }, [board]);

  /* ================= 15 MIN TIMER LIMIT ================= */

  useEffect(()=>{
    if(time >= 900){ // 15 minutes = 900 sec
      setGameOver(true);
    }
  },[time]);

  /* ================= UI ================= */

  return(

    <div className={darkMode ? "dark app-container" : "light app-container"}>

      <h1>Sudoku Master</h1>

      <h2>
        Time: {Math.floor(time/60)}:
        {(time%60).toString().padStart(2,"0")}
      </h2>

      <h3>Mistakes: {mistakes} / {maxMistakes}</h3>

      <div className="controls">

        <div className="dropdown">

          <div 
            className="dropdown-selected"
            onClick={()=>setShowDropdown(prev=>!prev)}
          >
            {difficulty === 25 && "🟢 Easy"}
            {difficulty === 35 && "🟡 Medium"}
            {difficulty === 45 && "🔴 Hard"}
            {difficulty === 55 && "🔥 Expert"}
            {difficulty === 60 && "💀 Extreme"}
          </div>

          {showDropdown && (
            <div className="dropdown-menu">
              <div onClick={()=>setDifficulty(25)}>🟢 Easy</div>
              <div onClick={()=>setDifficulty(35)}>🟡 Medium</div>
              <div onClick={()=>setDifficulty(45)}>🔴 Hard</div>
              <div onClick={()=>setDifficulty(55)}>🔥 Expert</div>
              <div onClick={()=>setDifficulty(60)}>💀 Extreme</div>
            </div>
          )}

        </div>

        <button onClick={generatePuzzle}>New Game</button>

        <button
          onClick={()=>giveHint(board,setBoard,solution,hintUsed,setHintUsed)}
          disabled={gameOver}
        >
          Hint
        </button>

        <button 
          onClick={()=>undoMove(history,setBoard,setHistory)}
          disabled={gameOver}
        >
          Undo
        </button>

        <button onClick={()=>setDarkMode(!darkMode)}>
          Toggle Theme
        </button>

      </div>

      {board.length > 0 && (
        <div className="board-wrapper">
          <SudokuBoard
            board={board}
            setBoard={setBoard}
            solution={solution}
            mistakes={mistakes}
            setMistakes={setMistakes}
            maxMistakes={maxMistakes}
            gameOver={gameOver}
            setGameOver={setGameOver}
            history={history}
            setHistory={setHistory}
            selectedCell={selectedCell}
            setSelectedCell={setSelectedCell}
            activeNumber={activeNumber}
          />
        </div>
      )}

      <div className="keypad">
        {[1,2,3,4,5,6,7,8,9].map(num=>(
          <button key={num} onClick={()=>insertNumber(num)}>
            {num}
          </button>
        ))}
      </div>

      {gameOver && mistakes >= maxMistakes && (
        <h2 className="game-over">❌ Game Over! Too many mistakes.</h2>
      )}

      {isSolved() && (
        <>
          <h2 className="win">🎉 Congratulations! Puzzle Solved</h2>
          <h2>🏆 Score: {score}</h2>        
        </>
      )}

    </div>
  );
}

export default App;