import { describe, it, expect, beforeEach } from 'vitest';
import { criarPedido, listarPedidos, limparPedidos } from '../src/pedidos.js';

const itens = [{ preco: 50, quantidade: 2 }];

describe('regras de negócio', () => {
  beforeEach(() => limparPedidos());

  it('R4 - premium com BLACK20 aplica só o maior desconto', () => {
    expect(criarPedido('Ana', 'premium', itens, 'BLACK20', false).total).toBe(90);
  });

  it.each([
    ['R1 - lista vazia', 'Ana', 'comum', [], false],
    ['R1 - itens ausentes', 'Ana', 'comum', undefined, false],
    ['R2 - preço zero', 'Ana', 'comum', [{ preco: 0, quantidade: 1 }], false],
    ['R2 - preço negativo', 'Ana', 'comum', [{ preco: -5, quantidade: 1 }], false],
    ['R2 - quantidade zero', 'Ana', 'comum', [{ preco: 5, quantidade: 0 }], false],
    ['R2 - quantidade negativa', 'Ana', 'comum', [{ preco: 5, quantidade: -1 }], false],
    ['R7 - preço como texto', 'Ana', 'comum', [{ preco: '5', quantidade: 1 }], false],
    ['R7 - item nulo', 'Ana', 'comum', [null], false],
    ['R7 - cliente vazio', '  ', 'comum', itens, false],
    ['R7 - tipo de cliente desconhecido', 'Ana', 'vip', itens, false],
    ['R7 - entrega não booleana', 'Ana', 'comum', itens, 'nao'],
  ])('%s: erro claro e nenhum registro', (_, cliente, tipo, lista, expresso) => {
    expect(() => criarPedido(cliente, tipo, lista, null, expresso)).toThrow(/Pedido inválido/);
    expect(listarPedidos()).toHaveLength(0);
  });

  it('R6 - arredonda 11,005 para 11,01', () => {
    expect(criarPedido('Ana', 'comum', [{ preco: 1.005, quantidade: 1 }], null, false).total).toBe(11.01);
  });

  it('estado: alterar a lista retornada não altera o registro', () => {
    criarPedido('Ana', 'comum', [{ preco: 50, quantidade: 2 }], null, false);
    const copia = listarPedidos();
    copia[0].total = 0;
    copia.push({});
    expect(listarPedidos()).toHaveLength(1);
    expect(listarPedidos()[0].total).toBe(110);
  });
});
