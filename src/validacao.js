const TIPOS_CLIENTE = ['comum', 'premium'];

function exigir(condicao, mensagem) {
  if (!condicao) throw new Error(`Pedido inválido: ${mensagem}`);
}

const ehPositivo = (valor) => Number.isFinite(valor) && valor > 0;

export function validarPedido(cliente, tipoCliente, itens, expresso) {
  exigir(typeof cliente === 'string' && cliente.trim() !== '', 'informe o cliente.');
  exigir(TIPOS_CLIENTE.includes(tipoCliente), 'tipo de cliente deve ser "comum" ou "premium".');
  exigir(Array.isArray(itens) && itens.length > 0, 'inclua pelo menos um item.');
  itens.forEach((item, i) => {
    exigir(ehPositivo(item?.preco), `preço do item ${i + 1} deve ser um número maior que zero.`);
    exigir(ehPositivo(item?.quantidade), `quantidade do item ${i + 1} deve ser um número maior que zero.`);
  });
  exigir(expresso === undefined || typeof expresso === 'boolean', 'entrega expressa deve ser true ou false.');
}
