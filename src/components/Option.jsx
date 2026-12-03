import { useContext } from "react";

import { QuizContext } from "../context/quiz";

import "./Option.css";

const Option = ({ option, selectOption, answer, hide, index }) => {
  const [quizState] = useContext(QuizContext);
  const { answerSelected } = quizState;

  let status = "";
  if (answerSelected) {
    if (option === answer) status = "correct";
    else if (option === answerSelected) status = "wrong";
    else status = "faded";
  }

  return (
    <button
      type="button"
      onClick={selectOption}
      disabled={Boolean(answerSelected)}
      className={`option ${status} ${hide ? "hide" : ""}`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {option}
    </button>
  );
};

export default Option;
