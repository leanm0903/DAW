

var Game = (function () {
    'use strict';

    var IMAGES_PATH = 'assets/images/';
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

        card.addEventListener('click', function () {
            card.classList.toggle('flipped');
        });

        return card;
    }

    function renderBoard(drivers) {
        var board = document.getElementById('game-board');
        var i;
        var cards = [];

        board.innerHTML = '';
        for (i = 0; i < drivers.length; i++) {
            cards.push(createCard(drivers[i][0]));
            cards.push(createCard(drivers[i][1]));
        }

        cards = shuffle(cards);

        for (i = 0; i < cards.length; i++) {
            board.appendChild(cards[i]);
        }
    }

    function start(level) {
       
        var driversToUse = shuffle(DRIVERS).slice(0, 6);

        if(level  === 'easy') {
            driversToUse = driversToUse.slice(0, 8);
        } else if(level === 'medium') {
            driversToUse = driversToUse.slice(0, 10);
        } else {
            driversToUse = driversToUse.slice(0, 18);
        }

        renderBoard(driversToUse);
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
        start: start
    };
})();
