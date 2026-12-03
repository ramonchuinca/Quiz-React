import { createContext, useReducer } from "react";
import questions from "../data/questions_complete";

const STAGES = ["Start", "Category", "Playing", "End", "Search"];

const initialState = {
  gameStage: STAGES[0],
  mode: "quiz",
  category: null,
  questions,
  currentQuestion: 0,
  answerSelected: false,
  score: 0,
  help: false,
  optionToHide: null,
};

// Fisher-Yates em uma cópia, sem alterar o array original dos dados
const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const quizReducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_STAGE":
      return { ...state, mode: action.payload, gameStage: STAGES[1] };

    case "START_GAME": {
      if (state.mode === "search") {
        return { ...state, category: action.payload, gameStage: STAGES[4] };
      }

      const category = state.questions.find(
        (q) => q.category === action.payload
      );

      return {
        ...state,
        questions: shuffle(category ? category.questions : []),
        gameStage: STAGES[2],
      };
    }

    case "CHANGE_QUESTION": {
      const nextQuestion = state.currentQuestion + 1;
      const endGame = !state.questions[nextQuestion];

      return {
        ...state,
        currentQuestion: nextQuestion,
        gameStage: endGame ? STAGES[3] : state.gameStage,
        answerSelected: false,
        help: false,
        optionToHide: null,
      };
    }

    case "NEW_GAME":
      return initialState;

    case "CHECK_ANSWER": {
      if (state.answerSelected) return state;

      const { answer, option } = action.payload;

      return {
        ...state,
        score: state.score + (answer === option ? 1 : 0),
        answerSelected: option,
      };
    }

    case "SHOW_TIP":
      return { ...state, help: "tip" };

    case "REMOVE_OPTION": {
      const current = state.questions[state.currentQuestion];
      const wrongOptions = current.options.filter((o) => o !== current.answer);
      const optionToHide =
        wrongOptions[Math.floor(Math.random() * wrongOptions.length)];

      return { ...state, optionToHide, help: true };
    }

    default:
      return state;
  }
};

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const value = useReducer(quizReducer, initialState);

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};
