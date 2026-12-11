import { validarPedido } from './validacao.js';
import { calcularTotal } from './calculo.js';
import * as repositorio from './repositorio.js';

export function criarPedido(cliente, tipoCliente, itens, cupom, expresso) {
  validarPedido(cliente, tipoCliente, itens, expresso);
  const total = calcularTotal({ itens, tipoCliente, cupom, expresso });
  repositorio.salvar({ cliente, tipoCliente, itens, cupom, expresso, total });
  return { sucesso: true, total };
}

export const listarPedidos = () => repositorio.listar();
export const limparPedidos = () => repositorio.limpar();
