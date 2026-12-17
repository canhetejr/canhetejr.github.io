import { whatsappDestino } from './contato.js';
const dialog = document.querySelector('#aviso-demo');
const floating = document.querySelector('.floating');
const hero = document.querySelector('.hero-v2');
if (floating && hero && 'IntersectionObserver' in window) {
  new IntersectionObserver(entries => { floating.hidden = entries[0].isIntersecting; }, {threshold: 0.03}).observe(hero);
} else if (floating) floating.hidden = false;
function abrir(numero, mensagem, form) {
  const destino = whatsappDestino(numero, mensagem);
  if (destino) { window.open(destino, '_blank', 'noopener,noreferrer'); return; }
  if (form) { const aviso = form.querySelector('[data-aviso]'); if (aviso) aviso.hidden = false; }
  else if (dialog && !dialog.open) dialog.showModal();
}
document.addEventListener('click', e => {
  const button = e.target.closest('[data-whatsapp], [data-fechar-aviso]');
  if (!button) return;
  if (button.hasAttribute('data-fechar-aviso')) { dialog?.close(); return; }
  const { whatsapp, mensagem = '', item } = button.dataset;
  abrir(whatsapp, item ? `${mensagem} Gostaria de ${item}.` : mensagem);
});
document.querySelectorAll('form[data-whatsapp-form]').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(form);
  const detalhes = data.has('servico') ? `\nServiço: ${data.get('servico')}\nDia preferido: ${data.get('dia')}` : '';
  abrir(form.dataset.whatsappForm, `${form.dataset.mensagem || ''}${detalhes}\n${data.get('texto') || ''}`, form);
}));
