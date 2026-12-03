import { useContext } from "react";
import { QuizContext } from "../context/quiz";

import "./Welcome.css";

import Quiz from "../img/quiz.svg";

const Welcome = () => {
  const [, dispatch] = useContext(QuizContext);

  return (
    <div id="welcome">
      <h2>Seja bem-vindo</h2>
      <p>Escolha como quer jogar:</p>
      <div className="modes">
        <button onClick={() => dispatch({ type: "CHANGE_STAGE", payload: "quiz" })}>
          🧠 Quiz
          <small>Responda perguntas</small>
        </button>
        <button onClick={() => dispatch({ type: "CHANGE_STAGE", payload: "search" })}>
          🔤 Caça-palavras
          <small>Encontre os termos</small>
        </button>
      </div>
      <img src={Quiz} alt="Início do Quiz" />
    </div>
  );
};

export default Welcome;