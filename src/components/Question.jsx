import { useContext } from "react";

import { QuizContext } from "../context/quiz";

import Option from "./Option";

import "./Question.css";

const Question = () => {
  const [quizState, dispatch] = useContext(QuizContext);
  const { questions, currentQuestion: index } = quizState;
  const currentQuestion = questions[index];

  const onSelectOption = (option) => {
    dispatch({
      type: "CHECK_ANSWER",
      payload: { answer: currentQuestion.answer, option },
    });
  };

  return (
    <div id="question">
      <p className="counter">
        Pergunta {index + 1} de {questions.length}
      </p>
      <div className="progress">
        <div style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>
      {/* key remonta o bloco e reinicia as animações a cada pergunta */}
      <div key={index}>
        <h2>{currentQuestion.question}</h2>
        <div id="options-container">
          {currentQuestion.options.map((option, i) => (
            <Option
              option={option}
              key={option}
              index={i}
              answer={currentQuestion.answer}
              selectOption={() => onSelectOption(option)}
              hide={quizState.optionToHide === option}
            />
          ))}
        </div>
      </div>
      <div className="actions">
        {!quizState.answerSelected && !quizState.help && (
          <>
            {currentQuestion.tip && (
              <button onClick={() => dispatch({ type: "SHOW_TIP" })}>
                💡 Dica
              </button>
            )}
            <button onClick={() => dispatch({ type: "REMOVE_OPTION" })}>
              ✂️ Excluir uma
            </button>
          </>
        )}
        {quizState.answerSelected && (
          <button
            className="next"
            onClick={() => dispatch({ type: "CHANGE_QUESTION" })}
          >
            {index + 1 === questions.length ? "Ver resultado" : "Continuar"} →
          </button>
        )}
      </div>
      {!quizState.answerSelected && quizState.help === "tip" && (
        <p className="tip">💡 {currentQuestion.tip}</p>
      )}
    </div>
  );
};

export default Question;
