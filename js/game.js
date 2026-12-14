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
    var DRIVERS = [
    ['Colapinto', 'Gasly'],
    ['Verstappen', 'Hadjar'],
    ['Hamilton', 'Leclerc'],
    ['Norris', 'Piastri'],
    ['Alonso', 'Stroll'],
    ['Russell', 'Antonelli'],
    ['Sainz', 'Albon'],
    ['Lawson', 'Lindblad'],
    ['Bearman', 'Camara'],
    ['Hulkenberg', 'Bortoleto'],
    ['Perez', 'Bottas']
];


    function createCard(driver, index) {
        var card = document.createElement('div');
        var inner = document.createElement('div');
        var front = document.createElement('div');
        var back = document.createElement('div');
        var image = document.createElement('img');
        var input = document.createElement('input');

        card.className = 'game-card';
        card.setAttribute('data-driver', driver);

        inner.className = 'inner';
        front.className = 'front';
        back.className = 'back';
        input.type = 'text';
        input.className = 'driverInput';
        input.value = index;
        image.className = 'image';
        image.src = IMAGES_PATH + driver + '.png';
        image.alt = 'Piloto ' + driver;

        front.appendChild(image);
        inner.appendChild(front);
        inner.appendChild(back);
        card.appendChild(inner);
        card.appendChild(input);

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
            cards.push(createCard(drivers[i][0], i));
            cards.push(createCard(drivers[i][1], i));
        }

        cards = shuffle(cards);

        for (i = 0; i < cards.length; i++) {
            board.appendChild(cards[i]);
        }
    }

    function resetCounters() {
        attempts = 0;
        attemptsCorrect = 0;
        attemptsElement.textContent = 'Intentos: ' + attempts;
        attemptsCorrectElement.textContent = 'Aciertos: ' + attemptsCorrect;
    }

    function start(level, finishCallback) {
        onFinish = finishCallback || null;
        resetTimer();
        resetCounters();

        var driversToUse = shuffle(DRIVERS).slice(0, 6);

        if(level  === 'easy') {
            driversToUse = driversToUse.slice(0, 4);
        } else if(level === 'medium') {
            driversToUse = driversToUse.slice(0,5);
        } else {
            driversToUse = driversToUse.slice(0, 9);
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

        if ( card.classList.contains('matched')  )
            return;

        startTimer();
        card.classList.toggle('flipped');
       
        var flippedCards = document.querySelectorAll(".game-card.flipped:not(.matched)");;
 


        if (flippedCards.length === 2) {
            var card1 = flippedCards[0];
            var card2 = flippedCards[1];
            
            attempts++;
            attemptsElement.textContent = 'Intentos: ' + attempts;
            
            if (card1.getElementsByClassName("driverInput")[0].value === card2.getElementsByClassName("driverInput")[0].value) {
                // Las cartas coinciden, se quedan volteadas
                card1.classList.add('matched');
                card2.classList.add('matched');
                attemptsCorrect++;
                attemptsCorrectElement.textContent = 'Aciertos: ' + attemptsCorrect;

                if (document.querySelectorAll('.game-card:not(.matched)').length === 0) {
                    stopTimer();
                    if (onFinish) {
                        onFinish({
                            attempts: attempts,
                            matches: attemptsCorrect,
                            errors: attempts - attemptsCorrect,
                            seconds: seconds
                        });
                    }
                }
            } else {
                // Las cartas no coinciden, se voltean nuevamente después de un tiempo
                setTimeout(function () {
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');
                }, 500);
            }
        }
}
})();
