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
  const [end, setEnd] = useState(null); // ponta da seleção em andamento (prévia)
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
    setEnd(null);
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

  // Letra sob o dedo/mouse, pelas coordenadas (o toque prende o evento na letra inicial)
  const cellAt = (e) => {
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-r]");
    return el ? [Number(el.dataset.r), Number(el.dataset.c)] : null;
  };

  // Um único tratamento no grid: serve para arrastar (mouse e dedo) e para tocar início e fim
  const onDown = (e) => {
    const cell = cellAt(e);
    if (!cell) return;
    e.currentTarget.setPointerCapture(e.pointerId); // o arrasto não se perde ao sair da letra
    if (start) finishSelection(cell);
    else {
      setStart(cell);
      setEnd(cell);
    }
  };

  const onMove = (e) => {
    const cell = cellAt(e);
    if (start && cell) setEnd(cell);
  };

  const onUp = (e) => {
    const cell = cellAt(e);
    if (start && cell && (start[0] !== cell[0] || start[1] !== cell[1])) finishSelection(cell);
  };

  const preview = new Set(
    (start && end ? readSelection(puzzle.grid, start, end)?.cells ?? [start] : []).map(
      ([r, c]) => `${r},${c}`
    )
  );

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

      <div
        className="grid"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => {
          setStart(null);
          setEnd(null);
        }}
      >
        {puzzle.grid.map((row, r) =>
          row.map((letter, c) => (
            <button
              key={`${r},${c}`}
              type="button"
              className={`cell ${foundCells.includes(`${r},${c}`) ? "found" : ""} ${
                preview.has(`${r},${c}`) ? "start" : ""
              }`}
              data-r={r}
              data-c={c}
              onKeyDown={(e) => e.key === "Enter" && (start ? finishSelection([r, c]) : (setStart([r, c]), setEnd([r, c])))}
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
