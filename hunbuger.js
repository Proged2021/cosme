document.addEventListener('DOMContentLoaded', () => {
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('gnb');

    hamburgerMenu.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
});
