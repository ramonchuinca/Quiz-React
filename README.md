# Quiz de Programação

Um jogo de perguntas e um caça-palavras sobre linguagens e ferramentas de programação, feito em React. O visual é escuro, com animações e uma chuva de caracteres estilo Matrix ao fundo.

## O que dá para fazer

Na tela inicial você escolhe entre dois modos e depois uma das 8 categorias: **HTML, CSS, JavaScript, React, Python, Git, SQL e TypeScript**.

### Quiz
- Perguntas de múltipla escolha, embaralhadas a cada partida.
- Barra de progresso e feedback na hora: a resposta certa fica verde e a errada treme em vermelho.
- Duas ajudas por pergunta: **Dica** e **Excluir uma** (esconde uma alternativa errada).
- No fim, placar com uma mensagem conforme o desempenho.

### Caça-palavras
- Grid 10×10 gerado a cada partida, com 8 palavras sorteadas de uma lista de 16 por categoria.
- As palavras ficam na horizontal (→), na vertical (↓) ou na diagonal (↘).
- Para marcar uma palavra, **arraste** da primeira à última letra, ou toque nas duas. Funciona com mouse, toque e teclado (Enter). Enquanto arrasta, as letras ficam rosa como prévia.
- Ao achar todas, mostra o tempo gasto.

### Em todos os modos
- Botão **Próximo** ao terminar, que leva à categoria seguinte na ordem acima.
- Botão **Menu principal** para voltar ao início.
- A partida é salva na aba do navegador, então recarregar a página não perde o progresso. Fechar a aba começa do zero.
- Responsivo e com respeito à preferência de sistema "reduzir movimento".

## Tecnologias

- [React 18](https://react.dev/) com hooks, `useReducer` e Context API
- [Vite 8](https://vite.dev/)
- CSS puro (animações, variáveis CSS e `canvas` para o fundo Matrix)
- Testes com o executor nativo do Node (`node --test`)

## Como rodar

Precisa do [Node.js](https://nodejs.org/) instalado.

```bash
npm install --legacy-peer-deps
npm run dev
```

O `--legacy-peer-deps` é necessário porque o plugin do React para o Vite pede, de forma opcional, uma versão do Babel que este projeto não usa.

Depois abra o endereço que o terminal mostrar, normalmente `http://localhost:5173`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Abre a versão de produção localmente |
| `npm test` | Testa o gerador do caça-palavras |

Para abrir no celular na mesma rede Wi-Fi, rode `npm run dev -- --host` e use o endereço "Network" que aparecer.

## Como o código está organizado

```
src/
├── App.jsx                  # escolhe qual tela mostrar
├── context/quiz.jsx         # estado do jogo (reducer) e salvamento na aba
├── components/
│   ├── Welcome.jsx          # escolha do modo
│   ├── PickCategory.jsx     # escolha da categoria
│   ├── Question.jsx         # tela do quiz (e Option.jsx, cada alternativa)
│   ├── GameOver.jsx         # resultado do quiz
│   ├── WordSearch.jsx       # tela do caça-palavras
│   └── MatrixRain.jsx       # fundo animado em canvas
├── data/
│   ├── questions_complete.js  # perguntas por categoria
│   └── words.js               # palavras do caça-palavras por categoria
└── utils/
    ├── wordsearch.js          # gera o grid e lê a seleção
    └── wordsearch.test.mjs    # teste do gerador
```

O fluxo do jogo é uma máquina de estados simples no reducer: **Início → Categoria → Jogando (quiz ou caça-palavras) → Fim**. Cada tela é um componente que lê o estado e dispara ações.

## Para adicionar conteúdo

- **Perguntas:** inclua um objeto em `src/data/questions_complete.js` com `question`, `options`, `answer` e, se quiser, `tip`. A resposta precisa estar entre as opções.
- **Palavras do caça-palavras:** inclua em `src/data/words.js`. Use só letras de A a Z maiúsculas, sem acento e com no máximo 10 letras.
- **Nova categoria:** crie uma entrada em `questions_complete.js` (com `category`, `icon` e `questions`) e uma lista com o mesmo nome em `words.js`.
