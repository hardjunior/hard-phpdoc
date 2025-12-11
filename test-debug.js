// Teste de debug para verificar a extração de parâmetros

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

// Teste
const line =
  "function validateDrivingLicense($birthDate, $issueDate, $category, $checkDate = null)";
const funcMatch = line.match(
  /(?:public|protected|private)?\s*function\s+([A-Za-z0-9_]+)\s*\((.*?)\)(?:\s*:\s*[A-Za-z0-9_\\[\]]+)?|(?:\$[A-Za-z0-9_]+\s*=\s*)?fn\s*\((.*?)\)\s*=>/
);

if (funcMatch) {
  const functionName = funcMatch[1] || "anonymous";
  const paramsRaw =
    funcMatch[2] !== undefined ? funcMatch[2] : funcMatch[3] || "";

  console.log("Function name:", functionName);
  console.log("Params raw:", paramsRaw);
  console.log("---");

  const split = paramsRaw.split(",");
  split.forEach((p, i) => {
    let cleanParam = p.split("=")[0].trim();
    const name = detectParamName(cleanParam);
    console.log(`Param ${i}:`, p);
    console.log(`  Clean:`, cleanParam);
    console.log(`  Name:`, name);
  });
}
