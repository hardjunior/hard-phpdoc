import * as vscode from "vscode";

// --- Funções auxiliares ---
function detectParamName(param) {
  // Remove valor padrão primeiro (ex: $checkDate = null → $checkDate)
  param = param.split("=")[0].trim();
  // Remove tipo se existir e espaços (incluindo tipos nullable como ?string)
  param = param
    .trim()
    .replace(
      /^(\??(int|float|double|string|bool|array|object|callable|iterable|[A-Z][A-Za-z0-9_\\]+))\s+/,
      ""
    );
  // Captura o nome do parâmetro (começa com $)
  const match = param.match(/\$[A-Za-z0-9_]+/);
  return match ? match[0] : null;
}

function detectParamType(param) {
  // Remove valor padrão primeiro
  param = param.split("=")[0].trim();
  // Captura o tipo se especificado antes do $ (incluindo nullable ?Type)
  const typeMatch = param.match(
    /^(\??(int|float|double|string|bool|array|object|callable|iterable|[A-Z][A-Za-z0-9_\\]+))\s+\$/i
  );
  if (typeMatch) return typeMatch[1];
  // Detecta arrays do tipo "Tipo[] $param"
  const arrayMatch = param.match(/^([A-Z][A-Za-z0-9_\\]+)\[\]\s+\$/);
  if (arrayMatch) return arrayMatch[1] + "[]";
  return "mixed";
}

function detectReturnType(line) {
  const match = line.match(
    /function\s+[A-Za-z0-9_]+\s*\(.*\)\s*:\s*([A-Za-z0-9_\\\[\]]+)/
  );
  return match ? match[1] : "void";
}

function suggestParamDescription(name) {
  if (!name) return "";
  name = name.toLowerCase();
  if (name.includes("date")) return "Data relacionada";
  if (name.includes("id")) return "Identificador";
  if (name.includes("name")) return "Nome";
  if (name.includes("email")) return "Email";
  if (name.includes("status")) return "Status";
  if (name.includes("password")) return "Senha";
  if (name.includes("token")) return "Token de autenticação";
  if (name.includes("count") || name.includes("total")) return "Quantidade";
  return "";
}

function generatePHPDoc(
  functionName,
  params = [],
  returnType = "void",
  description = "",
  methodType = "GET",
  apiType = "Web",
  depends = []
) {
  const paramLines = params
    .filter((p) => p.name)
    .map(
      (p) =>
        ` * @param ${p.type || "mixed"} ${p.name.replace(/\$/g, "\\$")}${p.description ? " // " + p.description : ""}`
    )
    .join("\n");

  const dependsLine = depends.length
    ? ` * @depends ${depends.join(", ")}\n`
    : "";
  const methodLine = methodType ? ` * @method ${methodType}\n` : "";
  const apiLine = apiType ? ` * @api ${apiType}\n *` : "*";

  return `\n/**
 * ${description || functionName.charAt(0).toUpperCase() + functionName.slice(1)}
 *
${paramLines ? paramLines + "\n" : ""}${dependsLine}${methodLine}${apiLine}
 * @return ${returnType}
 */
`;
}

// --- Processa cada linha para detectar classes, propriedades e funções ---
function processLine(editor, lineText, lineNumber) {
  const config = vscode.workspace.getConfiguration("hardphpdoc");
  const author = config.get("authorName");
  const email = config.get("authorEmail");
  const url = config.get("baseUrl");
  const pkg = config.get("package");
  const category = config.get("category");

  const line = lineText.trim();

  // --- CLASSE ---
  if (/^class\s+([A-Za-z0-9_]+)/.test(line)) {
    const className = line.match(/^class\s+([A-Za-z0-9_]+)/)[1];
    const template = `\n/**
 * ${className} Class
 *
 * @category ${category}
 * @package  ${pkg}
 * @author   ${author} <${email}>
 * @license  http://www.gnu.org/copyleft/gpl.html GNU General Public License
 * @link     ${url}
 */`;
    editor.insertSnippet(
      new vscode.SnippetString(template),
      new vscode.Position(lineNumber, 0)
    );
    return;
  }

  // --- PROPRIEDADE ---
  if (/^(public|protected|private)\s+\$[A-Za-z0-9_]+/.test(line)) {
    const propName = line.match(/\$([A-Za-z0-9_]+)/)[1];
    const template = `\n/**
 * ${propName}
 *
 * @var mixed
 */`;
    editor.insertSnippet(
      new vscode.SnippetString(template),
      new vscode.Position(lineNumber, 0)
    );
    return;
  }

  // --- FUNÇÃO / MÉTODO / ARROW FUNCTION ---
  const funcMatch = line.match(
    /(?:public|protected|private)?\s*function\s+([A-Za-z0-9_]+)\s*\((.*?)\)(?:\s*:\s*[A-Za-z0-9_\\[\]]+)?|(?:\$[A-Za-z0-9_]+\s*=\s*)?fn\s*\((.*?)\)\s*=>/
  );
  if (funcMatch) {
    const functionName = funcMatch[1] || "anonymous";
    const paramsRaw =
      funcMatch[2] !== undefined ? funcMatch[2] : funcMatch[3] || "";

    let params = [];
    if (paramsRaw.length > 0) {
      const split = paramsRaw.split(",");
      params = split.map((p) => {
        // Remove valor padrão, ex: $checkDate = null → $checkDate
        let cleanParam = p.split("=")[0].trim();
        const name = detectParamName(cleanParam);
        const type = detectParamType(cleanParam);
        const description = suggestParamDescription(name);
        return { name, type, description };
      });
    }

    const returnType = detectReturnType(line);
    const phpDoc = generatePHPDoc(functionName, params, returnType);

    editor.insertSnippet(
      new vscode.SnippetString(phpDoc),
      new vscode.Position(lineNumber, 0)
    );
    return;
  }
}

// --- Ativação da extensão ---
export function activate(context) {
  const disposableSelection = vscode.commands.registerCommand(
    "hardphpdoc.generateSelection",
    () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) return;
      const lineNumber = editor.selection.active.line;
      const lineText = editor.document.lineAt(lineNumber).text;
      processLine(editor, lineText, lineNumber);
    }
  );

  const disposableFile = vscode.commands.registerCommand(
    "hardphpdoc.generateFile",
    () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) return;
      const totalLines = editor.document.lineCount;
      for (let i = 0; i < totalLines; i++) {
        const lineText = editor.document.lineAt(i).text;
        processLine(editor, lineText, i);
      }
    }
  );

  context.subscriptions.push(disposableSelection, disposableFile);
}

export function deactivate() {}
