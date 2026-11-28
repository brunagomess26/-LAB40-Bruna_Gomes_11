#!/usr/bin/env bash
set -euo pipefail

printf '\n=== LAB40 - Feature 11 | Preparação e validação no WSL ===\n\n'

printf 'Node: '; node -v
printf 'npm:  '; npm -v
printf 'Git:  '; git --version

printf '\n[1/7] Instalando dependências e atualizando package-lock.json...\n'
npm install

printf '\n[2/7] Verificando formatação...\n'
npm run format:check

printf '\n[3/7] Executando testes automatizados...\n'
npm test

printf '\n[4/7] Executando análise estática (ESLint)...\n'
npm run lint

printf '\n[5/7] Executando auditoria de dependências...\n'
npm audit --audit-level=high

printf '\n[6/7] Executando smoke test da aplicação e da Feature 11...\n'
npm run test:smoke

printf '\n[7/7] Docker...\n'
if command -v docker >/dev/null 2>&1; then
  if ! docker info >/dev/null 2>&1; then
    echo 'Docker existe, mas o serviço não está ativo.'
    echo 'Tente em outro terminal: sudo service docker start'
    echo 'Depois execute novamente: bash executar-wsl.sh'
    exit 1
  fi

  docker rm -f lab40-container >/dev/null 2>&1 || true
  docker build --pull -t lab40:feature11 .
  docker run -d --name lab40-container -p 3000:3000 lab40:feature11 >/dev/null

  trap 'docker rm -f lab40-container >/dev/null 2>&1 || true' EXIT

  for i in {1..20}; do
    if curl --fail --silent http://localhost:3000/health >/dev/null; then
      break
    fi
    sleep 1
  done

  curl --fail http://localhost:3000/health
  echo
  curl --fail -X POST http://localhost:3000/api/features/11 \
    -H 'Content-Type: application/json' \
    -d '{"texto":"Node.js"}'
  echo

  docker save lab40:feature11 -o lab40-feature11.tar
  echo '✓ Imagem salva em lab40-feature11.tar'
  docker rm -f lab40-container >/dev/null
  trap - EXIT
else
  echo 'Docker não encontrado no WSL. As etapas Node.js foram concluídas.'
fi

printf '\n✓ Validação concluída. Confira git status e versione package.json + package-lock.json e demais arquivos alterados.\n'
