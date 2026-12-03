// Termos curtos (A-Z, sem acento, até 10 letras) por categoria, usados no caça-palavras.
// Cada partida sorteia 8 deles.
const words = {
  HTML: ["HREF", "FOOTER", "INPUT", "BODY", "HEAD", "FORM", "TABLE", "LINK", "DIV", "SPAN", "HEADER", "NAV", "LABEL", "BUTTON", "SECTION", "ARTICLE"],
  CSS: ["COLOR", "FLEX", "GRID", "PADDING", "MARGIN", "BORDER", "FONT", "HOVER", "DISPLAY", "WIDTH", "HEIGHT", "OPACITY", "POSITION", "SELECTOR", "ANIMATION", "RADIUS"],
  JavaScript: ["ARRAY", "LENGTH", "CONST", "FUNCTION", "OBJECT", "STRING", "LOOP", "EVENT", "PROMISE", "ASYNC", "AWAIT", "CLASS", "NULL", "FETCH", "SCOPE", "CLOSURE"],
  React: ["HOOK", "STATE", "PROPS", "EFFECT", "CONTEXT", "REDUCER", "JSX", "COMPONENT", "RENDER", "MEMO", "REF", "KEY", "ROUTER", "DISPATCH", "CALLBACK", "FRAGMENT"],
  Python: ["PRINT", "TUPLE", "LIST", "IMPORT", "DEF", "DICT", "CLASS", "LAMBDA", "RANGE", "SET", "INT", "FLOAT", "MODULE", "PIP", "LOOP", "STRING"],
  Git: ["COMMIT", "BRANCH", "MERGE", "PUSH", "PULL", "CLONE", "STASH", "REBASE", "FETCH", "INIT", "DIFF", "TAG", "STATUS", "REMOTE", "CHECKOUT", "RESET"],
  SQL: ["SELECT", "WHERE", "JOIN", "INSERT", "UPDATE", "DELETE", "TABLE", "INDEX", "GROUP", "ORDER", "COUNT", "VIEW", "LIMIT", "UNION", "SCHEMA", "HAVING"],
  TypeScript: ["TYPE", "INTERFACE", "ENUM", "GENERIC", "UNION", "TUPLE", "ANY", "READONLY", "CLASS", "NEVER", "VOID", "UNKNOWN", "STRING", "NUMBER", "MODULE", "NAMESPACE"],
};

export default words;
