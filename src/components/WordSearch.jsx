import { useContext, useEffect, useRef, useState } from "react";

import { QuizContext, nextCategory } from "../context/quiz";
import words from "../data/words";
import { generate, readSelection } from "../utils/wordsearch";

import "./WordSearch.css";

const WordSearch = () => {
  const [quizState, dispatch] = useContext(QuizContext);
  // o progresso fica salvo na aba para sobreviver a um reload
  const saveKey = `wordsearch-${quizState.category}-${quizState.run}`;
  const [saved] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(saveKey));
    } catch {
      return null;
    }
  });

  const [puzzle] = useState(() => saved?.puzzle ?? generate(words[quizState.category]));
  const startedAt = useRef(saved?.startedAt ?? Date.now());

  const [start, setStart] = useState(null);
  const [foundWords, setFoundWords] = useState(saved?.foundWords ?? []);
  const [foundCells, setFoundCells] = useState(saved?.foundCells ?? []);
  const [seconds, setSeconds] = useState(saved?.seconds ?? null);

  useEffect(() => {
    sessionStorage.setItem(
      saveKey,
      JSON.stringify({ puzzle, foundWords, foundCells, seconds, startedAt: startedAt.current })
    );
  }, [saveKey, puzzle, foundWords, foundCells, seconds]);

  const done = foundWords.length === puzzle.words.length;

  const finishSelection = (end) => {
    const selection = readSelection(puzzle.grid, start, end);
    setStart(null);
    if (!selection) return;

    const word = puzzle.words.find((w) => w === selection.text);
    if (!word || foundWords.includes(word)) return;

    const nextFound = [...foundWords, word];
    setFoundWords(nextFound);
    setFoundCells([...foundCells, ...selection.cells.map(([r, c]) => `${r},${c}`)]);
    if (nextFound.length === puzzle.words.length) {
      setSeconds(Math.round((Date.now() - startedAt.current) / 1000));
    }
  };

  // Clique-clique (toque) ou arrastar (mouse): início e fim da seleção
  const onDown = (cell) => (start ? finishSelection(cell) : setStart(cell));
  // Fim do arrasto: no toque o dedo fica "preso" na letra inicial,
  // então descobrimos a letra sob o dedo pelas coordenadas
  const onUp = (e) => {
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-r]");
    if (!start || !el) return;
    const cell = [Number(el.dataset.r), Number(el.dataset.c)];
    if (start[0] !== cell[0] || start[1] !== cell[1]) finishSelection(cell);
  };

  return (
    <div id="wordsearch">
      <p className="counter">
        {quizState.category} · {foundWords.length} de {puzzle.words.length} palavras
      </p>
      <div className="progress">
        <div style={{ width: `${(foundWords.length / puzzle.words.length) * 100}%` }} />
      </div>

      <p className="hint">
        Toque na <b>primeira</b> letra da palavra e depois na <b>última</b> (ou
        arraste o dedo). Elas estão em → ↓ ou ↘.
      </p>

      <div className="grid" onPointerUp={onUp}>
        {puzzle.grid.map((row, r) =>
          row.map((letter, c) => (
            <button
              key={`${r},${c}`}
              type="button"
              className={`cell ${foundCells.includes(`${r},${c}`) ? "found" : ""} ${
                start && start[0] === r && start[1] === c ? "start" : ""
              }`}
              onPointerDown={() => onDown([r, c])}
              data-r={r}
              data-c={c}
              onKeyDown={(e) => e.key === "Enter" && (start ? finishSelection([r, c]) : setStart([r, c]))}
              aria-label={`Letra ${letter}, linha ${r + 1}, coluna ${c + 1}`}
            >
              {letter}
            </button>
          ))
        )}
      </div>

      <ul className="word-list">
        {puzzle.words.map((word) => (
          <li key={word} className={foundWords.includes(word) ? "done" : ""}>
            {word}
          </li>
        ))}
      </ul>

      {done && (
        <div className="win">
          <p>🎉 Você achou todas em {seconds}s!</p>
          <div className="actions">
            <button onClick={() => dispatch({ type: "NEXT_CATEGORY" })}>
              Próximo: {nextCategory(quizState.category)} →
            </button>
            <button className="secondary" onClick={() => dispatch({ type: "START_GAME", payload: quizState.category })}>
              🔄 Jogar de novo
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default WordSearch;
