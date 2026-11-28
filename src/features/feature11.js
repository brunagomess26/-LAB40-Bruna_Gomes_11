// Funcionalidade 11: Inversor de texto.
 
// Objetivo: Inverte a sequência de caracteres de um texto.
 
// Exemplo de entrada: { texto: 'Node.js' }
 
// Implemente conforme as regras e critérios do enunciado fornecido pelo professor.
 
const implemented = true;
 
function execute(input) {
  const { texto } = input || {};
 
  if (typeof texto !== 'string') {
    throw new Error('Texto deve ser string.');
  }
 
  return {
    textoInvertido: Array.from(texto).reverse().join(''),
  };
}
 
// Mantém o contrato de integração utilizado pela API central.
 
module.exports = {
  id: 11,
  name: 'Inversor de texto',
  description: 'Inverte a sequência de caracteres de um texto.',
  implemented,
  execute,
};
 