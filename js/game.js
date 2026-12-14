var Game = (function () {
    'use strict';

    var IMAGES_PATH = 'assets/images/';
    var TEST_DRIVERS = ['colapinto', 'verstappen', 'hamilton', 'leclerc', 'norris', 'alonso'];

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

        board.innerHTML = '';
        for (i = 0; i < drivers.length; i++) {
            board.appendChild(createCard(drivers[i]));
        }
    }

    function start() {
        renderBoard(TEST_DRIVERS);
    }

    return {
        start: start
    };
})();
