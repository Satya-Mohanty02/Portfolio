const bar1 = document.querySelector('.bar1');
const navMenu = document.querySelector('nav');

bar1.addEventListener('click', () => {
    bar1.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('nav a').forEach(n => n.addEventListener('click', () => {
    bar1.classList.remove('active');
    navMenu.classList.remove('active');
}));