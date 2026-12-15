import goblinImg from '../img/goblin.png';

export default class Goblin {
  constructor() {
    this.element = document.createElement('img');
    this.element.src = goblinImg;
    this.element.classList.add('goblin');
    this.currentCell = null;
  }

  showIn(cell) {
    this.currentCell = cell;
    cell.appendChild(this.element);
  }

hide() {
  this.element.remove();
  this.currentCell = null;
}

  isIn(cell) {
    return this.currentCell === cell;
  }
}