const fs = require('node:fs');

const arquivos = [
  'src/features/feature11.js',
  'test/feature11.test.js',
  'scripts/smoke.js',
  'scripts/format-check.js',
];

let falhou = false;

for (const arquivo of arquivos) {
  const conteudo = fs.readFileSync(arquivo, 'utf8');
  const linhas = conteudo.split('\n');

  linhas.forEach((linha, indice) => {
    if (/\s+$/.test(linha) && linha.length > 0) {
      console.error(`${arquivo}:${indice + 1}: espaço em branco no fim da linha`);
      falhou = true;
    }
  });

  if (!conteudo.endsWith('\n')) {
    console.error(`${arquivo}: deve terminar com quebra de linha`);
    falhou = true;
  }
}

if (falhou) {
  process.exit(1);
}

console.log('✓ Verificação de formatação concluída sem problemas');
