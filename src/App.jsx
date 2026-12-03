import { useContext } from "react";
import { QuizContext } from "./context/quiz";

import Welcome from "./components/Welcome";
import Question from "./components/Question";
import GameOver from "./components/GameOver";

import WordSearch from "./components/WordSearch";
import MatrixRain from "./components/MatrixRain";
import PickCategory from "./components/PickCategory";

import "./App.css";

function App() {
  const [quizState, dispatch] = useContext(QuizContext);

  return (
    <div className="App">
      <MatrixRain />
      <h1>Quiz de Programação</h1>
      {quizState.gameStage !== "Start" && (
        <button className="back" onClick={() => dispatch({ type: "NEW_GAME" })}>
          ← Menu principal
        </button>
      )}
      {/* key reinicia a animação de entrada a cada troca de tela */}
      <div className="stage" key={quizState.gameStage}>
        {quizState.gameStage === "Start" && <Welcome />}
        {quizState.gameStage === "Category" && <PickCategory />}
        {quizState.gameStage === "Playing" && <Question />}
        {quizState.gameStage === "End" && <GameOver />}
        {quizState.gameStage === "Search" && <WordSearch key={`${quizState.category}-${quizState.run}`} />}
      </div>
    </div>
  );
}

export default App;
