import './style.css';
import Game from './js/Game';

const boardContainer = document.getElementById('game-board');
const startBtn = document.getElementById('start-btn');

const game = new Game(boardContainer);

startBtn.addEventListener('click', () => {
  game.start();
});