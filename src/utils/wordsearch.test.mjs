import test from "node:test";
import assert from "node:assert";
import { generate, readSelection } from "./wordsearch.js";
import words from "../data/words.js";

test("todas as categorias geram um grid com as 8 palavras encontráveis", () => {
  for (const list of Object.values(words)) {
    for (let run = 0; run < 200; run++) {
      const { grid, words: placed } = generate(list);
      assert.equal(placed.length, 8);
      assert.equal(grid.length, 10);

      // cada palavra aparece em alguma linha reta do grid
      for (const word of placed) {
        let found = false;
        for (let r = 0; r < 10; r++)
          for (let c = 0; c < 10; c++)
            for (const [dr, dc] of [[0, 1], [1, 0], [1, 1]]) {
              const sel = readSelection(grid, [r, c], [r + dr * (word.length - 1), c + dc * (word.length - 1)]);
              if (sel && sel.text === word) found = true;
            }
        assert.ok(found, `${word} não encontrada`);
      }
    }
  }
});

test("seleção torta não vale", () => {
  const { grid } = generate(words.Git);
  assert.equal(readSelection(grid, [0, 0], [1, 3]), null);
});
