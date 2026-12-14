var Game = (function () {
    'use strict';

    var IMAGES_PATH = 'assets/images/';
    var timerInterval = null;
    var attempts = 0;
    var attemptsElement = document.getElementById('attempts');
    var attemptsCorrect = 0;
    var attemptsCorrectElement = document.getElementById('attempts-correct');
    var seconds = 0;
    var onFinish = null;
    var isLocked = false;
    var errors = 0;
    var score = 0;
    var errorPenalty = 2;
    var POINTS_PER_MATCH = 10;
    var DRIVERS = [
        'colapinto', 'gasly', 'verstappen', 'hadjar', 'hamilton', 'leclerc',
        'norris', 'piastri', 'alonso', 'stroll', 'russell', 'antonelli',
        'sainz', 'albon', 'lawson', 'lindblad', 'bearman', 'camara',
        'hulkenberg', 'bortoleto', 'perez', 'bottas'
    ];


    function createCard(driver) {
        var card = document.createElement('div');
        var inner = document.createElement('div');
        var front = document.createElement('div');
        var back = document.createElement('div');
        var image = document.createElement('img');

        card.className = 'game-card';
        card.setAttribute('data-driver', driver);

        inner.className = 'inner';
        front.className = 'front';
        back.className = 'back';
        image.className = 'image';
        image.src = IMAGES_PATH + driver + '.png';
        image.alt = 'Piloto ' + driver;

        front.appendChild(image);
        inner.appendChild(front);
        inner.appendChild(back);
        card.appendChild(inner);

        card.addEventListener("click", function() {
            handleCardClick(card);
        });

        return card;
    }

    function renderBoard(drivers) {
        var board = document.getElementById('game-board');
        var i;
        var cards = [];

        attemptsElement.textContent = 'Intentos:' + attempts;

        board.innerHTML = '';
        for (i = 0; i < drivers.length; i++) {
            cards.push(createCard(drivers[i]));
            cards.push(createCard(drivers[i]));
        }

        cards = shuffle(cards);
        board.className = 'game-board cards-' + cards.length;

        for (i = 0; i < cards.length; i++) {
            board.appendChild(cards[i]);
        }
    }

    function resetCounters() {
        attempts = 0;
        attemptsCorrect = 0;
        isLocked = false;
        errors = 0;
        score = 0;
        attemptsElement.textContent = 'Intentos: ' + attempts;
        attemptsCorrectElement.textContent = 'Aciertos: ' + attemptsCorrect;
        renderScore();
    }

    function renderScore() {
        document.getElementById('errors').textContent = 'Errores: ' + errors;
        document.getElementById('score').textContent = 'Puntaje: ' + score;
    }

    function start(level, finishCallback) {
        onFinish = finishCallback || null;
        errorPenalty = { easy: 2, medium: 4, hard: 6 }[level];
        resetTimer();
        resetCounters();

        var driversToUse = shuffle(DRIVERS).slice(0, 18);

        if(level  === 'easy') {
            driversToUse = driversToUse.slice(0, 8);
        } else if(level === 'medium') {
            driversToUse = driversToUse.slice(0,10);
        } else {
            driversToUse = driversToUse.slice(0, 18);
        }

        var neededPairs = { easy: 8, medium: 10, hard: 18 }[level];

        if (driversToUse.length < neededPairs) {
            document.getElementById('game-board').textContent = 'No hay pilotos suficientes para este nivel.';
            return;
        }

        renderBoard(driversToUse);
    }
    function formatTime(totalSeconds) {
        var minutes = Math.floor(totalSeconds / 60);
        var rest = totalSeconds % 60;

        return (minutes < 10 ? '0' : '') + minutes + ':' + (rest < 10 ? '0' : '') + rest;
    }

    function renderTimer() {
        document.getElementById('timer').textContent = formatTime(seconds);
    }

    function startTimer() {
        if (timerInterval !== null) {
            return;
        }

        timerInterval = setInterval(function () {
            seconds++;
            renderTimer();
        }, 1000);
    }

    function stopTimer() {
        if (timerInterval !== null) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    function resetTimer() {
        stopTimer();
        seconds = 0;
        renderTimer();
    }

    function getElapsedSeconds() {
        return seconds;
    }

    function shuffle(array) {
        var copy = array.slice();
        var i, j, temp;

        for (i = copy.length - 1; i > 0; i--) {
            j = Math.floor(Math.random() * (i + 1));
            temp = copy[i];
            copy[i] = copy[j];
            copy[j] = temp;
        }
        return copy;
    }

    return {
        start: start,
        stopTimer: stopTimer,
        getElapsedSeconds: getElapsedSeconds,
        formatTime: formatTime
    };


       function handleCardClick(card) {

        if (isLocked || card.classList.contains('matched') || card.classList.contains('flipped'))
            return;

        startTimer();
        card.classList.add('flipped');
       
        var flippedCards = document.querySelectorAll(".game-card.flipped:not(.matched)");;
 


        if (flippedCards.length === 2) {
            var card1 = flippedCards[0];
            var card2 = flippedCards[1];
            
            attempts++;
            attemptsElement.textContent = 'Intentos: ' + attempts;
            
            if (card1.getAttribute('data-driver') === card2.getAttribute('data-driver')) {
                // Las cartas coinciden, se quedan volteadas
                card1.classList.add('matched');
                card2.classList.add('matched');
                attemptsCorrect++;
                attemptsCorrectElement.textContent = 'Aciertos: ' + attemptsCorrect;
                score = score + POINTS_PER_MATCH;
                renderScore();

                if (document.querySelectorAll('.game-card:not(.matched)').length === 0) {
                    stopTimer();
                    if (onFinish) {
                        onFinish({
                            attempts: attempts,
                            matches: attemptsCorrect,
                            errors: errors,
                            score: score,
                            seconds: seconds
                        });
                    }
                }
            } else {
                // Las cartas no coinciden, se voltean nuevamente después de un tiempo
                errors++;
                score = Math.max(0, score - errorPenalty);
                renderScore();
                isLocked = true;
                setTimeout(function () {
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');
                    isLocked = false;
                }, 700);
            }
        }
}
})();
