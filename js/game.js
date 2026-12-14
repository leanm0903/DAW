var Game = (function start () {
    'use strict';
    var gameBoard = document.getElementById('game-board');
    gameBoard.classList.remove('hidden');

    function start() {
        gameScreen.innerHTML = '<p class="panel__text">¡Luces fuera!</p>';
    }
    return {
        start: start
    };
})();
