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

        GameStorage.saveResult({
            player: currentPlayer,
            score: result.score,
            level: currentLevel,
            attempts: result.attempts,
            errors: result.errors,
            seconds: result.seconds,
            date: new Date().getTime()
        });
    }

    var LEVEL_ORDER = {
        easy: 1,
        medium: 2,
        hard: 3
    };

    function twoDigits(number) {
        return (number < 10 ? '0' : '') + number;
    }

    function formatDate(time) {
        var date = new Date(time);

        return twoDigits(date.getDate()) + '/' + twoDigits(date.getMonth() + 1) + '/' + date.getFullYear() +
            ' ' + twoDigits(date.getHours()) + ':' + twoDigits(date.getMinutes());
    }

    function sortResults(results, sortBy) {
        return results.sort(function (a, b) {
            if (sortBy === 'date') {
                return b.date - a.date;
            }
            if (sortBy === 'duration') {
                return a.seconds - b.seconds;
            }
            if (sortBy === 'level') {
                return LEVEL_ORDER[b.level] - LEVEL_ORDER[a.level];
            }
            return b.score - a.score;
        });
    }

    function renderRanking() {
        var sortBy = document.getElementById('ranking-sort').value;
        var results = sortResults(GameStorage.getResults(), sortBy);
        var body = document.getElementById('ranking-body');
        var values, row, cell, i, j;

        body.innerHTML = '';
        document.getElementById('ranking-empty').classList.toggle('hidden', results.length > 0);

        for (i = 0; i < results.length; i++) {
            values = [
                i + 1,
                results[i].player,
                results[i].score,
                LEVEL_LABELS[results[i].level],
                results[i].attempts,
                results[i].errors,
                Game.formatTime(results[i].seconds),
                formatDate(results[i].date)
            ];
            row = document.createElement('tr');
            for (j = 0; j < values.length; j++) {
                cell = document.createElement('td');
                cell.textContent = values[j];
                row.appendChild(cell);
            }
            body.appendChild(row);
        }
    }

    function openRanking(event) {
        event.preventDefault();
        renderRanking();
        document.getElementById('ranking-modal').classList.remove('hidden');
    }

    function closeRanking() {
        document.getElementById('ranking-modal').classList.add('hidden');
    }

    function askClearRanking() {
        document.getElementById('confirm-modal').classList.remove('hidden');
    }

    function closeConfirm() {
        document.getElementById('confirm-modal').classList.add('hidden');
    }

    function clearRanking() {
        GameStorage.clearResults();
        closeConfirm();
        renderRanking();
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
        document.getElementById('ranking-link').addEventListener('click', openRanking);
        document.getElementById('ranking-sort').addEventListener('change', renderRanking);
        document.getElementById('ranking-close-button').addEventListener('click', closeRanking);
        document.getElementById('ranking-clear-button').addEventListener('click', askClearRanking);
        document.getElementById('confirm-yes-button').addEventListener('click', clearRanking);
        document.getElementById('confirm-no-button').addEventListener('click', closeConfirm);
        initStartForm();
    });
})();
