document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const statusDiv = document.getElementById('form-status');
    const btnText = form.querySelector('.btn-text');
    const btnSpinner = form.querySelector('.btn-spinner');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Show loading state
        btnText.style.display = 'none';
        btnSpinner.style.display = 'inline-block';
        statusDiv.textContent = '';
        statusDiv.className = 'form-status';

        // NOTE: User must configure EmailJS with their own keys
        // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
        // For demonstration, simulating network request:
        
        setTimeout(() => {
            // Restore button
            btnText.style.display = 'inline-block';
            btnSpinner.style.display = 'none';
            
            // Show success
            statusDiv.textContent = currentLang === 'es' 
                ? '¡Mensaje enviado con éxito! Te contactaré pronto.' 
                : 'Message sent successfully! I will contact you soon.';
            statusDiv.classList.add('success');
            
            form.reset();
            
            // Note for User
            console.log("Nota: Para que el formulario envíe emails reales, debes configurar EmailJS en js/contact.js y poner tu PUBLIC_KEY en index.html");
        }, 1500);
    });
});
