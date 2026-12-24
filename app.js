const menu = document.querySelector('.menu');
const links = document.querySelector('.navlinks');
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
links.addEventListener('click', event => {
  if (event.target.closest('a')) { links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
});
const formatCurrency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const contact = document.querySelector('#contact-form');
const periods = document.querySelectorAll('[data-period]');
let period = 'monthly';
periods.forEach(button => button.addEventListener('click', () => {
  period = button.dataset.period;
  periods.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll('[data-price]').forEach(price => {
    const monthly = Number(price.dataset.price);
    price.textContent = formatCurrency.format(period === 'annual' ? monthly * 0.8 : monthly);
    price.nextElementSibling.textContent = period === 'annual' ? `por mês · ${formatCurrency.format(monthly * 0.8 * 12)} ao ano` : 'por mês';
  });
}));
document.querySelectorAll('.choose').forEach(button => button.addEventListener('click', () => {
  contact.elements.plan.value = button.dataset.plan;
  document.querySelector('#contato').scrollIntoView();
  contact.elements.name.focus({ preventScroll: true });
}));
contact.addEventListener('submit', event => {
  event.preventDefault();
  const status = contact.querySelector('.status');
  const data = Object.fromEntries(new FormData(contact));
  if (!data.name.trim() || !data.message.trim()) { status.textContent = 'Preencha o nome e a mensagem.'; return; }
  try {
    const requests = JSON.parse(localStorage.getItem('nexora-requests') || '[]');
    requests.push({ ...data, period, date: new Date().toISOString() });
    localStorage.setItem('nexora-requests', JSON.stringify(requests));
    contact.reset(); status.textContent = 'Solicitação salva neste navegador. Nenhuma mensagem foi enviada.';
  } catch { status.textContent = 'Não foi possível salvar neste navegador.'; }
});
