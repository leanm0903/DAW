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

    var currentPlayer = '';
    var currentLevel = '';

    function showResult(result) {
        document.getElementById('result-player').textContent = currentPlayer;
        document.getElementById('result-level').textContent = LEVEL_LABELS[currentLevel];
        document.getElementById('result-attempts').textContent = result.attempts;
        document.getElementById('result-errors').textContent = result.errors;
        document.getElementById('result-time').textContent = Game.formatTime(result.seconds);
        document.getElementById('result-score').textContent = result.score;
        document.getElementById('modal').classList.remove('hidden');
    }

    function playAgain() {
        document.getElementById('modal').classList.add('hidden');
        Game.start(currentLevel, showResult);
    }

    function changePlayer() {
        Game.stopTimer();
        document.getElementById('modal').classList.add('hidden');
        document.getElementById('game-screen').classList.add('hidden');
        document.getElementById('start-screen').classList.remove('hidden');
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

            currentPlayer = playerName;
            currentLevel = level;
            initGame(level);
        });
    }

    function initGame(level) {
        var gameScreen = document.getElementById('game-screen');
        gameScreen.classList.remove('hidden');
        Game.start(level, showResult);
    }

    document.addEventListener('DOMContentLoaded', function () {
        document.getElementById('play-again-button').addEventListener('click', playAgain);
        document.getElementById('restart-button').addEventListener('click', playAgain);
        document.getElementById('change-player-button').addEventListener('click', changePlayer);
        initStartForm();
    });
})();
