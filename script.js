document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navright = document.getElementById('navright');
    const container = document.querySelector('.container');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navright.classList.toggle('active');
        container.classList.toggle('menu-open');
    });
});