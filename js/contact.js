(function () {
    'use strict';

    var CONTACT_EMAIL = 'contacto@memotest.com';

    function showError(input, errorElement, message) {
        errorElement.textContent = message;
        if (message) {
            input.classList.add('is-invalid');
        } else {
            input.classList.remove('is-invalid');
        }
    }

    function initContactForm() {
        var form = document.getElementById('contact-form');
        var nameInput = document.getElementById('contact-name');
        var emailInput = document.getElementById('contact-email');
        var messageInput = document.getElementById('contact-message');
        var successElement = document.getElementById('contact-success');

        form.addEventListener('submit', function (event) {
            var name = Validations.trim(nameInput.value);
            var email = Validations.trim(emailInput.value);
            var message = Validations.trim(messageInput.value);
            var nameMessage = Validations.validateName(name);
            var emailMessage = Validations.validateEmail(email);
            var messageMessage = Validations.validateMessage(message);

            event.preventDefault();
            successElement.textContent = '';

            showError(nameInput, document.getElementById('contact-name-error'), nameMessage);
            showError(emailInput, document.getElementById('contact-email-error'), emailMessage);
            showError(messageInput, document.getElementById('contact-message-error'), messageMessage);

            if (nameMessage || emailMessage || messageMessage) {
                return;
            }

            window.location.href = 'mailto:' + CONTACT_EMAIL +
                '?subject=' + encodeURIComponent('Contacto Memotest - ' + name) +
                '&body=' + encodeURIComponent(message + '\n\n' + name + ' (' + email + ')');

            successElement.textContent = 'Se abrió tu programa de correo para enviar el mensaje.';
            form.reset();
        });
    }

    document.addEventListener('DOMContentLoaded', initContactForm);
})();
