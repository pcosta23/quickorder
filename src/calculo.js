const DESCONTO_PREMIUM = 0.10;
const DESCONTOS_CUPOM = { BLACK20: 0.20 };
const FRETE_PADRAO = 10;
const FRETE_EXPRESSO = 25;

export function calcularSubtotal(itens) {
  return itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
}

export function obterDesconto(tipoCliente, cupom) {
  const porCliente = tipoCliente === 'premium' ? DESCONTO_PREMIUM : 0;
  const porCupom = Object.hasOwn(DESCONTOS_CUPOM, cupom) ? DESCONTOS_CUPOM[cupom] : 0;
  return Math.max(porCliente, porCupom);
}

export function obterFrete(expresso) {
  return expresso ? FRETE_EXPRESSO : FRETE_PADRAO;
}

export function arredondarMoeda(valor) {
  return Math.round(Number((valor * 100).toFixed(6))) / 100;
}

export function calcularTotal({ itens, tipoCliente, cupom, expresso }) {
  const subtotal = calcularSubtotal(itens);
  const desconto = subtotal * obterDesconto(tipoCliente, cupom);
  return arredondarMoeda(subtotal - desconto + obterFrete(expresso));
}
