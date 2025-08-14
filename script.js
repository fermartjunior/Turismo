const btn = document.getElementById('hamburguer');
const menu = document.getElementById('menu');

btn.addEventListener('click', () => {
    menu.classList.toggle('ativo');
});

const links = document.querySelectorAll('nav a');
links.forEach(link => {
    link.addEventListener('click', function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target){
            target.scrollIntoView({ behavior: 'smooth' });
        }

        if(window.innerWidth <= 768){
            menu.classList.remove('ativo');
        }
    });
});

const whatsappButtons = document.querySelectorAll('.whatsapp-btn, .whatsapp-btn2');
whatsappButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const numero = btn.getAttribute('data-whatsapp');
        if(numero){
            const mensagem = encodeURIComponent("Olá, gostaria de reservar um passeio com a Josias Taxi e Turismo!");
            const url = `https://wa.me/${numero}?text=${mensagem}`;
            window.open(url, '_blank');
        }
    });
});


