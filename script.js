const waButton = document.querySelector('wa-Button');

if(waButton) {
    waButton.addEventListener('click', () => {
        alert('Anda Akan diarahakan ke Whatsapp')
    });
}

Document, addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
   
    if(hamburger || navMenu) return;

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
});