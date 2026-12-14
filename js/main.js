(function () {
    'use strict';

    var LEVEL_LABELS = {
        easy: 'Fácil',
        medium: 'Medio',
        hard: 'Difícil'
    };

    function getSelectedLevel(form) {
        var options = form.elements.level;
        var i;

        for (i = 0; i < options.length; i++) {
            if (options[i].checked) {
                return options[i].value;
            }
        }
        return '';
    }

    function showError(field, errorElement, message) {
        errorElement.textContent = message;
        if (message) {
            field.classList.add('is-invalid');
        } else {
            field.classList.remove('is-invalid');
        }
    }

    function escapeHtml(text) {
        return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function initStartForm() {
        var form = document.getElementById('start-form');
        var nameInput = document.getElementById('player-name');
        var levelGroup = document.getElementById('level-group');
        var nameError = document.getElementById('player-name-error');
        var levelError = document.getElementById('level-error');
        var startScreen = document.getElementById('start-screen');
        var gameScreen = document.getElementById('game-screen');

        nameInput.addEventListener('input', function () {
            if (nameError.textContent) {
                showError(nameInput, nameError, Validations.validateName(nameInput.value));
            }
        });

        levelGroup.addEventListener('change', function () {
            showError(levelGroup, levelError, '');
        });

        form.addEventListener('submit', function (event) {
            var playerName = Validations.trim(nameInput.value);
            var level = getSelectedLevel(form);
            var nameMessage = Validations.validateName(playerName);
            var levelMessage = Validations.validateLevel(level);

            event.preventDefault();

            showError(nameInput, nameError, nameMessage);
            showError(levelGroup, levelError, levelMessage);

            if (nameMessage) {
                nameInput.focus();
                return;
            }
            if (levelMessage) {
                return;
            }

            startScreen.classList.add('hidden');
            gameScreen.classList.remove('hidden');

            initGame(level);
        });
    }

    function initGame(level) {
        var gameScreen = document.getElementById('game-screen');
        gameScreen.classList.remove('hidden');
        Game.start(level);
    }

    document.addEventListener('DOMContentLoaded', initStartForm);
})();
