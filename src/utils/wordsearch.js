// Direções: → ↓ ↘ (sem palavras invertidas, para ficar mais fácil)
const DIRECTIONS = [
  [0, 1],
  [1, 0],
  [1, 1],
];

const randomInt = (n) => Math.floor(Math.random() * n);

const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// Cada letra da palavra, a partir de (row, col) na direção (dr, dc)
export const lineCells = (row, col, dr, dc, length) =>
  Array.from({ length }, (_, i) => [row + dr * i, col + dc * i]);

const fits = (grid, word, cells) =>
  cells.every(
    ([r, c], i) => grid[r]?.[c] !== undefined && (grid[r][c] === "" || grid[r][c] === word[i])
  );

// Devolve { grid, words } com `count` palavras sorteadas já posicionadas
export const generate = (wordList, count = 6, size = 10) => {
  const grid = Array.from({ length: size }, () => Array(size).fill(""));
  const placed = [];

  for (const word of shuffle(wordList)) {
    if (placed.length === count) break;

    for (let attempt = 0; attempt < 200; attempt++) {
      const [dr, dc] = DIRECTIONS[randomInt(DIRECTIONS.length)];
      const cells = lineCells(randomInt(size), randomInt(size), dr, dc, word.length);

      if (fits(grid, word, cells)) {
        cells.forEach(([r, c], i) => (grid[r][c] = word[i]));
        placed.push(word);
        break;
      }
    }
  }

  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const filled = grid.map((row) => row.map((cell) => cell || letters[randomInt(26)]));

  return { grid: filled, words: placed };
};

// Lê as letras de uma seleção reta entre duas células; null se não for reta
export const readSelection = (grid, [r1, c1], [r2, c2]) => {
  const dr = r2 - r1;
  const dc = c2 - c1;
  const length = Math.max(Math.abs(dr), Math.abs(dc)) + 1;

  if (length < 2 || (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc))) return null;

  const cells = lineCells(r1, c1, Math.sign(dr), Math.sign(dc), length);
  if (cells.some(([r, c]) => grid[r]?.[c] === undefined)) return null;
  return { cells, text: cells.map(([r, c]) => grid[r][c]).join("") };
};
