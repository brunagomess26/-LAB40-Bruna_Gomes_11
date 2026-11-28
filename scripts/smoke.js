const { spawn } = require('node:child_process');

const BASE_URL = 'http://127.0.0.1:3000';
const server = spawn(process.execPath, ['src/server.js'], {
  stdio: 'inherit',
});

function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function aguardarServidor() {
  for (let tentativa = 1; tentativa <= 20; tentativa += 1) {
    try {
      const response = await fetch(`${BASE_URL}/health`);
      if (response.ok) return;
    } catch {
      // O servidor pode ainda estar iniciando.
    }
    await esperar(500);
  }
  throw new Error('Servidor não iniciou dentro do tempo esperado.');
}

async function executarSmokeTest() {
  try {
    await aguardarServidor();

    const healthResponse = await fetch(`${BASE_URL}/health`);
    if (!healthResponse.ok) {
      throw new Error(`Health check falhou com HTTP ${healthResponse.status}.`);
    }
    console.log('✓ GET /health respondeu corretamente');

    const featuresResponse = await fetch(`${BASE_URL}/api/features`);
    if (!featuresResponse.ok) {
      throw new Error(
        `Consulta de funcionalidades falhou com HTTP ${featuresResponse.status}.`,
      );
    }
    console.log('✓ GET /api/features respondeu corretamente');

    const featureResponse = await fetch(`${BASE_URL}/api/features/11`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texto: 'Node.js' }),
    });

    if (!featureResponse.ok) {
      throw new Error(`Feature 11 falhou com HTTP ${featureResponse.status}.`);
    }

    const body = await featureResponse.json();
    if (body?.result?.textoInvertido !== 'sj.edoN') {
      throw new Error('Feature 11 retornou resultado diferente do esperado.');
    }

    console.log('✓ POST /api/features/11 retornou sj.edoN');
    console.log('✓ Smoke test concluído com sucesso');
  } finally {
    server.kill('SIGTERM');
  }
}

executarSmokeTest().catch((error) => {
  console.error(`✗ Smoke test falhou: ${error.message}`);
  process.exitCode = 1;
});
