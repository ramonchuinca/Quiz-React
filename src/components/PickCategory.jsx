import { useContext } from "react";

import { QuizContext } from "../context/quiz";

import Category from "../img/category.svg";

import "./PickCategory.css";

const PickCategory = () => {
  const [quizState, dispatch] = useContext(QuizContext);

  return (
    <div id="category">
      <h2>Escolha uma categoria</h2>
      <p>
        {quizState.mode === "search"
          ? "As palavras serão sobre um dos temas abaixo:"
          : "As perguntas serão referentes a uma das linguagens abaixo:"}
      </p>
      <div className="categories">
        {quizState.questions.map((item, i) => (
          <button
            className="category-card"
            style={{ animationDelay: `${i * 70}ms` }}
            onClick={() =>
              dispatch({ type: "START_GAME", payload: item.category })
            }
            key={item.category}
          >
            <span className="icon">{item.icon}</span>
            {item.category}
            <small>
              {quizState.mode === "search"
                ? "8 palavras"
                : `${item.questions.length} perguntas`}
            </small>
          </button>
        ))}
      </div>

      <img src={Category} alt="Categoria do Quiz" />
    </div>
  );
};

export default PickCategory;
