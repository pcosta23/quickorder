const pedidos = [];

export function salvar(pedido) {
  pedidos.push(structuredClone(pedido));
}

export function listar() {
  return structuredClone(pedidos);
}

export function limpar() {
  pedidos.length = 0;
}
