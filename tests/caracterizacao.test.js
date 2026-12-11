import { describe, it, expect, beforeEach } from 'vitest';
import { criarPedido, limparPedidos } from '../src/pedidos.js';

const itens = [{ preco: 50, quantidade: 2 }];

describe('comportamentos válidos preservados', () => {
  beforeEach(() => limparPedidos());

  it('pedido comum com frete padrão: 100 + 10', () => {
    expect(criarPedido('Ana', 'comum', itens, null, false)).toEqual({ sucesso: true, total: 110 });
  });
  it('R3 - premium: 100 - 10% + 10', () => {
    expect(criarPedido('Bia', 'premium', itens, null, false)).toEqual({ sucesso: true, total: 100 });
  });
  it('R4 - cupom BLACK20: 100 - 20% + 10', () => {
    expect(criarPedido('Caio', 'comum', itens, 'BLACK20', false).total).toBe(90);
  });
  it('R5 - frete expresso: 100 + 25', () => {
    expect(criarPedido('Duda', 'comum', itens, null, true).total).toBe(125);
  });
});
