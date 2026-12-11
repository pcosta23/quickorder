import { validarPedido } from './validacao.js';

const pedidos = [];

export function criarPedido(cliente, tipoCliente, itens, cupom, expresso) {
  validarPedido(cliente, tipoCliente, itens, expresso);
  let total = 0;
  for (let i = 0; i < itens.length; i++) {
    total = total + itens[i].preco * itens[i].quantidade;
  }
  const descontoCliente = tipoCliente === 'premium' ? 0.10 : 0;
  const descontoCupom = cupom === 'BLACK20' ? 0.20 : 0;
  total = total - total * Math.max(descontoCliente, descontoCupom);
  if (expresso) total = total + 25;
  else total = total + 10;
  const pedido = { cliente, tipoCliente, itens, cupom,
    expresso, total: Math.round(Number((total * 100).toFixed(6))) / 100 };
  pedidos.push(pedido);
  return { sucesso: true, total: pedido.total };
}

export function listarPedidos() { return pedidos; }
export function limparPedidos() { pedidos.length = 0; }
