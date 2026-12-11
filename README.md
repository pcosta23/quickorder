# QuickOrder - manutenção de sistema legado

Engenharia de Software - Prof. Jonathas Walbert - CEUMETA

## Requisitos
Node.js 18 ou superior e npm.

## Instalação e execução
    npm install
    npm test

## Estrutura
- `src/pedidos.js`: orquestra o pedido (contrato público)
- `src/validacao.js`: regras de entrada (R1, R2, R7)
- `src/calculo.js`: subtotal, desconto, frete e arredondamento (R3-R6)
- `src/repositorio.js`: armazenamento em memória
- `tests/`: caracterização e regras de negócio
- `docs/evidencias/`: saídas dos testes antes e depois

## Origem do código
O projeto-base foi montado a partir do trecho legado do enunciado (página 4).

## Integrantes
- Pedro Henrique Barbosa Pires da Costa
- (preencher integrante 2)
