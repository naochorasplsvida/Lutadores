# Lutadores

Jogo de carreira de lutador em HTML, CSS e JavaScript puro, feito para celular (em pé e deitado) e PC.

## Como abrir
Abra `index.html` no navegador.

## Arquivos
- `index.html`: telas do jogo
- `estilo.css`: visual
- `js/`: código, carregado nesta ordem: base, carreira, telas, treinos, esteira, esquiva, motor-luta, luta, config, inicio
- `testes/bateria.py`: bateria de testes automáticos (`python3 testes/bateria.py .`, precisa de Playwright)
- `testes/simulador-estilos.js`: simula milhares de lutas para conferir o equilíbrio das personalidades e do físico (`node testes/simulador-estilos.js js/motor-luta.js 600 estilos|matriz|corpo`)
- `versoes-antigas/`: cópias de versões anteriores em arquivo único, para abrir direto no navegador

## Versões
Cada versão é um commit no histórico (aba Commits): v0.41, v0.44 e v0.45. As versões antigas também estão em `versoes-antigas/`.
