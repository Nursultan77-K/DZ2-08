const themeButton = document.querySelector('#themeButton');

const theme = localStorage.getItem('theme');

if (theme === 'dark') {
  document.body.classList.add('dark');
  themeButton.textContent = 'Светлая тема';
} else {
  themeButton.textContent = 'Тёмная тема';
}

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'light');
    themeButton.textContent = 'Тёмная тема';
  }
});
