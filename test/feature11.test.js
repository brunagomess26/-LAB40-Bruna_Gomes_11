const test = require('node:test');
const assert = require('node:assert/strict');

const feature = require('../src/features/feature11');

test('inverte texto comum corretamente', () => {
  const result = feature.execute({ texto: 'Node.js' });

  assert.deepEqual(result, {
    textoInvertido: 'sj.edoN',
  });
});

test('inverte string vazia', () => {
  const result = feature.execute({ texto: '' });

  assert.deepEqual(result, {
    textoInvertido: '',
  });
});

test('mantém um único caractere', () => {
  const result = feature.execute({ texto: 'A' });

  assert.deepEqual(result, {
    textoInvertido: 'A',
  });
});

test('preserva espaços e pontuação', () => {
  const result = feature.execute({ texto: 'Olá mundo!' });

  assert.deepEqual(result, {
    textoInvertido: '!odnum álO',
  });
});

test('inverte texto com emoji usando Unicode', () => {
  const result = feature.execute({ texto: 'Oi🙂' });

  assert.deepEqual(result, {
    textoInvertido: '🙂iO',
  });
});

test('rejeita entrada com tipo diferente de string', () => {
  assert.throws(
    () => feature.execute({ texto: 123 }),
    /Texto deve ser string/,
  );
});

test('rejeita campo texto ausente', () => {
  assert.throws(
    () => feature.execute({}),
    /Texto deve ser string/,
  );
});
