import { useContext } from "react";
import { QuizContext } from "./context/quiz";

import Welcome from "./components/Welcome";
import Question from "./components/Question";
import GameOver from "./components/GameOver";

import WordSearch from "./components/WordSearch";
import PickCategory from "./components/PickCategory";

import "./App.css";

function App() {
  const [quizState] = useContext(QuizContext);

  return (
    <div className="App">
      <h1>Quiz de Programação</h1>
      {/* key reinicia a animação de entrada a cada troca de tela */}
      <div className="stage" key={quizState.gameStage}>
        {quizState.gameStage === "Start" && <Welcome />}
        {quizState.gameStage === "Category" && <PickCategory />}
        {quizState.gameStage === "Playing" && <Question />}
        {quizState.gameStage === "End" && <GameOver />}
        {quizState.gameStage === "Search" && <WordSearch />}
      </div>
    </div>
  );
}

export default App;
