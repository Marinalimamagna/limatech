// Ano no rodapé, menu mobile, tema claro/escuro e active-link
const menu = document.querySelector('#menu-icon');
const navlist = document.querySelector('.navlist');

menu?.addEventListener('click', () => {
  menu.classList.toggle('bx-x');
  navlist.classList.toggle('open');
});
window.addEventListener('scroll', () => {
  menu.classList.remove('bx-x');
  navlist.classList.remove('open');
});

// links ativos
const links = document.querySelectorAll('[name="nav-a"]');
links.forEach(a => a.addEventListener('click', function(){
  links.forEach(el=>el.classList.remove('active'));
  this.classList.add('active');
}));

// Tema
function toggleMode(){
  document.documentElement.classList.toggle('light');
}
window.toggleMode = toggleMode;
