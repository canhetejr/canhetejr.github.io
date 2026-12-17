export function whatsappDestino(numero, mensagem) {
  const digitos = String(numero).replace(/\D/g, '');
  if (!digitos || digitos === '5544900000000') return null;
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensagem)}`;
}
