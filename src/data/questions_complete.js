const data = [
    {
      category: "HTML",
      icon: "🌐",
      questions: [
        {
          question: "Qual tag cria um parágrafo?",
          options: ["<p>", "<h1>", "<text>", "<ul>"],
          answer: "<p>",
          tip: "É uma tag de uma letra apenas",
        },
        {
          question: "Qual atributo adiciona um link para a tag a?",
          options: ["alt", "href", "src", "link"],
          answer: "href",
          tip: "Hyperlink Reference",
        },
        {
          question: "As listas não ordenadas tem a tag de:",
          options: ["<ol>", "<ul>", "<li>", "<list>"],
          answer: "<ul>",
        },
        {
          question: "Qual atributo deixa o input obrigatório?",
          options: ["placeholder", "value", "required", "maxlength"],
          answer: "required",
        },
        {
          question: "A tag semântica indicada para rodapés é a:",
          options: ["div", "main", "section", "footer"],
          answer: "footer",
        },
      ],
    },
    {
      category: "CSS",
      icon: "🎨",
      questions: [
        {
          question: "Qual regra altera a cor de um elemento?",
          options: ["color", "background-color", "font-size", "transition"],
          answer: "color",
          tip: "Cor em inglês",
        },
        {
          question: "Para aumentar a fonte de um elemento utilizamos:",
          options: ["font", "text-transform", "font-size", "hover"],
          answer: "font-size",
        },
        {
          question: "A posição que deixa um elemento fixo é a:",
          options: ["static", "absolute", "fixed", "relative"],
          answer: "fixed",
        },
        {
          question: "Qual propriedade muda a cor do texto?",
          options: ["font-color", "text-color", "color", "foreground"],
          answer: "color",
        },
        {
          question: "Qual display ativa o layout flexível?",
          options: ["flex", "block", "inline", "stack"],
          answer: "flex",
          tip: "Flexbox",
        },
        {
          question: "Qual seletor escolhe um elemento pelo id?",
          options: [".nome", "#nome", "*nome", "@nome"],
          answer: "#nome",
        },
        {
          question: "Qual propriedade cria espaço por dentro da borda?",
          options: ["margin", "gap", "padding", "spacing"],
          answer: "padding",
        },
        {
          question: "Qual regra cria animações com etapas?",
          options: ["@keyframes", "@animate", "@motion", "@steps"],
          answer: "@keyframes",
        },
      ],
    },
    {
      category: "JavaScript",
      icon: "⚡",
      questions: [
        {
          question: "O que é Vanilla JavaScript?",
          options: [
            "JavaScript puro",
            "Uma biblioteca JavaScript",
            "Um framework JavaScript",
            "Um compilador de JavaScript",
          ],
          answer: "JavaScript puro",
        },
        {
          question: "Com qual instrução declaramos uma constante em JavaScript?",
          options: ["const", "let", "var", "define"],
          answer: "const",
        },
        {
          question: "Qual dos tipos de dado a seguir não existe em JavaScript?",
          options: ["string", "number", "boolean", "float"],
          answer: "float",
        },
        {
          question: "Qual dos métodos a seguir seleciona um elemento?",
          options: ["querySelector", "parseInt", "sort", "reduce"],
          answer: "querySelector",
        },
        {
          question:
            "Qual destas propriedades da a quantidade de elementos de um array?",
          options: ["qty", "length", "items", "index"],
          answer: "length",
        },
      ],
    },
    {
      category: "React",
      icon: "⚛️",
      questions: [
        {
          question: "Qual hook cria um estado local em um componente?",
          options: ["useEffect", "useState", "useRef", "useMemo"],
          answer: "useState",
          tip: "O nome diz: usar o ...",
        },
        {
          question: "O que o JSX retorna no final das contas?",
          options: ["Uma string HTML", "Elementos React (objetos)", "Um template Handlebars", "Um arquivo CSS"],
          answer: "Elementos React (objetos)",
        },
        {
          question: "Qual prop ajuda o React a identificar itens em uma lista?",
          options: ["id", "index", "key", "ref"],
          answer: "key",
          tip: "É uma chave",
        },
        {
          question: "Qual hook executa efeitos colaterais após a renderização?",
          options: ["useEffect", "useReducer", "useContext", "useCallback"],
          answer: "useEffect",
        },
        {
          question: "Como se passa dados de um componente pai para um filho?",
          options: ["Por props", "Por cookies", "Por eventos DOM", "Por CSS"],
          answer: "Por props",
          tip: "Propriedades",
        },
        {
          question: "Qual hook consome um Context?",
          options: ["useStore", "useProvider", "useContext", "useGlobal"],
          answer: "useContext",
        },
        {
          question: "Componentes React devem ter nome começando com:",
          options: ["letra minúscula", "underline", "número", "letra maiúscula"],
          answer: "letra maiúscula",
        },
        {
          question: "Qual hook é uma alternativa ao useState para lógica complexa?",
          options: ["useReducer", "useLayout", "useId", "useFetch"],
          answer: "useReducer",
          tip: "Este projeto usa ele!",
        },
      ],
    },
    {
      category: "Python",
      icon: "🐍",
      questions: [
        {
          question: "Qual função mostra algo na tela?",
          options: ["echo()", "print()", "console.log()", "write()"],
          answer: "print()",
        },
        {
          question: "Qual destes é um comentário de uma linha?",
          options: ["// comentário", "/* comentário */", "# comentário", "<!-- comentário -->"],
          answer: "# comentário",
          tip: "Hashtag",
        },
        {
          question: "Qual estrutura é imutável?",
          options: ["list", "dict", "set", "tuple"],
          answer: "tuple",
        },
        {
          question: "Como se define uma função em Python?",
          options: ["function f():", "def f():", "fun f():", "func f():"],
          answer: "def f():",
          tip: "Abreviação de define",
        },
        {
          question: "Qual é o resultado de len([1, 2, 3])?",
          options: ["2", "4", "3", "Erro"],
          answer: "3",
        },
        {
          question: "Qual palavra-chave importa um módulo?",
          options: ["import", "require", "include", "using"],
          answer: "import",
        },
        {
          question: "Qual é o resultado de 7 // 2?",
          options: ["3.5", "4", "3", "1"],
          answer: "3",
          tip: "Divisão inteira",
        },
        {
          question: "Como a Python delimita blocos de código?",
          options: ["Chaves { }", "Indentação", "begin / end", "Parênteses"],
          answer: "Indentação",
        },
      ],
    },
    {
      category: "Git",
      icon: "🌿",
      questions: [
        {
          question: "Qual comando cria um repositório novo?",
          options: ["git start", "git new", "git init", "git create"],
          answer: "git init",
        },
        {
          question: "Qual comando envia commits para o repositório remoto?",
          options: ["git push", "git pull", "git send", "git upload"],
          answer: "git push",
        },
        {
          question: "Qual comando adiciona arquivos à área de stage?",
          options: ["git index .", "git commit .", "git add .", "git save ."],
          answer: "git add .",
        },
        {
          question: "Qual comando mostra o histórico de commits?",
          options: ["git history", "git log", "git status", "git show-all"],
          answer: "git log",
          tip: "Registro",
        },
        {
          question: "Qual comando cria e troca para uma nova branch?",
          options: ["git branch -d x", "git merge x", "git checkout -b x", "git new x"],
          answer: "git checkout -b x",
        },
        {
          question: "Qual comando baixa e integra mudanças do remoto?",
          options: ["git pull", "git fetch-all", "git push", "git clone"],
          answer: "git pull",
        },
        {
          question: "Qual arquivo diz ao Git o que ignorar?",
          options: [".gitkeep", ".gitignore", ".ignore", ".gitconfig"],
          answer: ".gitignore",
        },
        {
          question: "Qual comando copia um repositório remoto para a sua máquina?",
          options: ["git copy", "git download", "git clone", "git fork"],
          answer: "git clone",
        },
      ],
    },
    {
      category: "SQL",
      icon: "🗄️",
      questions: [
        {
          question: "Qual comando consulta dados de uma tabela?",
          options: ["GET", "SELECT", "FETCH", "READ"],
          answer: "SELECT",
        },
        {
          question: "Qual cláusula filtra os resultados?",
          options: ["WHERE", "FILTER", "HAVING ONLY", "IF"],
          answer: "WHERE",
          tip: "Onde...",
        },
        {
          question: "Qual comando insere um novo registro?",
          options: ["ADD ROW", "PUT", "INSERT INTO", "APPEND"],
          answer: "INSERT INTO",
        },
        {
          question: "Qual cláusula ordena o resultado?",
          options: ["SORT", "ORDER BY", "GROUP BY", "ARRANGE"],
          answer: "ORDER BY",
        },
        {
          question: "Qual comando altera registros existentes?",
          options: ["MODIFY", "CHANGE", "UPDATE", "EDIT"],
          answer: "UPDATE",
        },
        {
          question: "Qual junção retorna só os registros com correspondência nas duas tabelas?",
          options: ["LEFT JOIN", "INNER JOIN", "FULL JOIN", "CROSS JOIN"],
          answer: "INNER JOIN",
        },
        {
          question: "Qual função conta registros?",
          options: ["SUM()", "TOTAL()", "COUNT()", "NUM()"],
          answer: "COUNT()",
        },
        {
          question: "O que identifica unicamente cada registro de uma tabela?",
          options: ["Foreign key", "Primary key", "Index", "View"],
          answer: "Primary key",
          tip: "Chave primária",
        },
      ],
    },
    {
      category: "TypeScript",
      icon: "🔷",
      questions: [
        {
          question: "TypeScript é um superconjunto de qual linguagem?",
          options: ["Java", "JavaScript", "C#", "Python"],
          answer: "JavaScript",
        },
        {
          question: "Como se tipa uma variável como número?",
          options: ["let x = number", "let x: number", "number x", "let x -> number"],
          answer: "let x: number",
        },
        {
          question: "Qual extensão de arquivo o TypeScript usa?",
          options: [".tsx apenas", ".typescript", ".ts", ".tj"],
          answer: ".ts",
        },
        {
          question: "Qual palavra-chave define a forma de um objeto?",
          options: ["interface", "struct", "shape", "model"],
          answer: "interface",
        },
        {
          question: "Qual tipo aceita qualquer valor, desligando a checagem?",
          options: ["unknown", "any", "void", "never"],
          answer: "any",
        },
        {
          question: "Em que momento o TypeScript checa os tipos?",
          options: ["Em tempo de compilação", "Só em produção", "Durante cada requisição", "Nunca"],
          answer: "Em tempo de compilação",
        },
        {
          question: "O que significa o ? em name?: string?",
          options: ["Obrigatório", "Opcional", "Nulo sempre", "Privado"],
          answer: "Opcional",
        },
        {
          question: "Qual comando compila arquivos TypeScript?",
          options: ["tsc", "ts-run", "tsbuild", "typescript"],
          answer: "tsc",
        },
      ],
    },
  ];
  
  export default data;