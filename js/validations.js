var Validations = (function () {
    'use strict';

    var NAME_MIN_LENGTH = 3;
    var NAME_MAX_LENGTH = 20;
    var VALID_LEVELS = ['easy', 'medium', 'hard'];

    function trim(text) {
        return String(text || '').replace(/^\s+|\s+$/g, '');
    }

    function validateName(name) {
        var value = trim(name);

        if (value.length === 0) {
            return 'Ingresá tu nombre.';
        }
        if (value.length < NAME_MIN_LENGTH) {
            return 'El nombre debe tener al menos ' + NAME_MIN_LENGTH + ' caracteres.';
        }
        if (value.length > NAME_MAX_LENGTH) {
            return 'El nombre no puede superar los ' + NAME_MAX_LENGTH + ' caracteres.';
        }
        if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 ]+$/.test(value)) {
            return 'Usá solo letras, números y espacios.';
        }
        return '';
    }

    function validateLevel(level) {
        if (!level) {
            return 'Elegí un nivel de dificultad.';
        }
        if (VALID_LEVELS.indexOf(level) === -1) {
            return 'El nivel elegido no es válido.';
        }
        return '';
    }

    function validateEmail(email) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trim(email))) {
            return 'Ingresá un mail válido.';
        }
        return '';
    }

    function validateMessage(message) {
        if (trim(message).length <= 5) {
            return 'El mensaje debe tener más de 5 caracteres.';
        }
        return '';
    }

    return {
        trim: trim,
        validateName: validateName,
        validateLevel: validateLevel,
        validateEmail: validateEmail,
        validateMessage: validateMessage
    };
})();
