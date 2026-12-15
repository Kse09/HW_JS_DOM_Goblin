import Board from './Board';
import Goblin from './Goblin';
import Score from './Score';

export default class Game {
  constructor(container) {
    this.board = new Board(container);
    this.goblin = new Goblin();
    this.score = new Score(5);
    this.currentIndex = -1;
    this.timerId = null;
    this.isRunning = false;
    this.SHOW_TIME = 1000; // 1 секунда

    this._bindEvents();
  }

  _bindEvents() {
    this.board.container.addEventListener('click', (e) => {
      if (!this.isRunning) return;

      const cell = e.target.closest('.cell');
      if (!cell) return;

      if (this.goblin.isIn(cell)) {
        // Попал!
        this.score.addPoint();
        this.goblin.hide();
        this._stopTimer();
        this._scheduleNext();
      }
      // Если клик мимо - ничего не делаем (промах засчитывается только когда гоблин ушёл сам)
    });
  }

  start() {
    this.isRunning = true;
    this.score.reset();
    this._scheduleNext();
  }

  stop() {
    this.isRunning = false;
    this._stopTimer();
    this.goblin.hide();
  }

  _scheduleNext() {
    this._stopTimer();
    this.timerId = setTimeout(() => {
      this._showGoblin();
    }, 300); // небольшая пауза перед следующим появлением
  }

  _showGoblin() {
    if (!this.isRunning) return;

    const { cell, index } = this.board.getRandomCell(this.currentIndex);
    this.currentIndex = index;
    this.goblin.showIn(cell);

    // Через 1 секунду гоблин уходит
    this.timerId = setTimeout(() => {
      if (this.goblin.currentCell) {
        this.goblin.hide();
        const isGameOver = this.score.addMiss();
        if (isGameOver) {
          this._gameOver();
          return;
        }
      }
      this._scheduleNext();
    }, this.SHOW_TIME);
  }

  _stopTimer() {
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  _gameOver() {
    this.isRunning = false;
    this._stopTimer();
    alert(`Игра окончена! Ваш счёт: ${this.score.points}`);
  }
}