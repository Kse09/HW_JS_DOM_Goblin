export default class Board {
  constructor(container) {
    this.container = container;
    this.cells = [];
    this._createBoard();
  }

  _createBoard() {
    for (let i = 0; i < 16; i++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.index = i;
      this.container.appendChild(cell);
      this.cells.push(cell);
    }
  }

  getRandomCell(excludeIndex = -1) {
    let index;
    do {
      index = Math.floor(Math.random() * this.cells.length);
    } while (index === excludeIndex);
    return { cell: this.cells[index], index };
  }

  clear() {
    this.cells.forEach((cell) => {
      cell.innerHTML = '';
    });
  }
}