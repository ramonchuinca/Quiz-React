import { useContext } from "react";

import { QuizContext, nextCategory } from "../context/quiz";

import Welldone from "../img/welldone.svg";

import "./GameOver.css";

const messages = [
  [1, "🎉 Perfeito! Você mandou muito bem!"],
  [0.6, "👏 Muito bom! Quase lá!"],
  [0.3, "💪 Boa tentativa! Dá pra melhorar."],
  [0, "📚 Continue estudando, você chega lá!"],
];

const GameOver = () => {
  const [quizState, dispatch] = useContext(QuizContext);
  const { score, questions } = quizState;
  const message = messages.find(([min]) => score / questions.length >= min)[1];

  return (
    <div id="gameover">
      <h2>Fim de jogo!</h2>
      <p className="score">
        {score}/{questions.length}
      </p>
      <p>{message}</p>
      <img src={Welldone} alt="Fim do Quiz" />
      <div className="actions">
        <button onClick={() => dispatch({ type: "NEXT_CATEGORY" })}>
          Próximo: {nextCategory(quizState.category)} →
        </button>
        <button className="secondary" onClick={() => dispatch({ type: "START_GAME", payload: quizState.category })}>
          🔄 Jogar de novo
        </button>
      </div>
    </div>
  );
};

export default GameOver;
