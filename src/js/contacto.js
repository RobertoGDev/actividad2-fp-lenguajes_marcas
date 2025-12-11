const contactForm = document.querySelector('#contactForm');
const confirmSend = document.querySelector('#confirmSend');
const honeypot = document.querySelector('#trap');
const correoInput = document.querySelector('#correo');


// Manejo del formulario de contacto
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Haaay pícaro!
    if (honeypot.value !== '') {
        contactForm.reset();
        return;
    }

    // Validación del correo electrónico
    const email = correoInput.value;
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(email)) {
        alert('Por favor, introduce un email válido.');
        return;
    }

    // Muestra del alert
    confirmSend.classList.remove('d-none');
    setTimeout(() => {
        confirmSend.classList.add('d-none');
        contactForm.reset();
    }, 3000);
});