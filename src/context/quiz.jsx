import { createContext, useEffect, useReducer } from "react";
import questions from "../data/questions_complete";

const STAGES = ["Start", "Category", "Playing", "End", "Search"];

const initialState = {
  gameStage: STAGES[0],
  mode: "quiz",
  category: null,
  run: 0,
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

// Começa uma categoria do zero, no modo atual (quiz ou caça-palavras)
const startCategory = (state, name) => {
  if (state.mode === "search") {
    return { ...state, category: name, run: state.run + 1, gameStage: STAGES[4] };
  }

  const category = questions.find((q) => q.category === name);

  return {
    ...state,
    category: name,
    run: state.run + 1,
    questions: shuffle(category ? category.questions : []),
    currentQuestion: 0,
    score: 0,
    answerSelected: false,
    help: false,
    optionToHide: null,
    gameStage: STAGES[2],
  };
};

// Nome da categoria que vem depois, em sequência (volta à primeira no fim)
export const nextCategory = (name) => {
  const i = questions.findIndex((q) => q.category === name);
  return questions[(i + 1) % questions.length].category;
};

const quizReducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_STAGE":
      return { ...state, mode: action.payload, gameStage: STAGES[1] };

    case "START_GAME":
      return startCategory(state, action.payload);

    case "NEXT_CATEGORY":
      return startCategory(state, nextCategory(state.category));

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
      // mantém o contador de partidas para nunca repetir um grid salvo
      return { ...initialState, run: state.run };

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

const STORAGE_KEY = "quiz-state";

// Recupera a partida salva na aba (sobrevive ao reload); se algo estiver estranho, começa do zero
const loadState = () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    if (!saved || !STAGES.includes(saved.gameStage)) return initialState;

    // nas telas de menu a lista é sempre a completa e atual
    if (saved.gameStage === "Start" || saved.gameStage === "Category") {
      return { ...saved, questions };
    }
    if (saved.gameStage === "Playing" && !saved.questions?.[saved.currentQuestion]) {
      return initialState;
    }
    return saved;
  } catch {
    return initialState;
  }
};

export const QuizProvider = ({ children }) => {
  const value = useReducer(quizReducer, initialState, loadState);
  const [state] = value;

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};
