export default class Score {
  constructor(maxMisses = 5) {
    this.points = 0;
    this.misses = 0;
    this.maxMisses = maxMisses;
    this.pointsEl = document.getElementById('points');
    this.missesEl = document.getElementById('misses');
    this._render();
  }

  addPoint() {
    this.points += 1;
    this._render();
  }

  addMiss() {
    this.misses += 1;
    this._render();
    return this.misses >= this.maxMisses;
  }

  reset() {
    this.points = 0;
    this.misses = 0;
    this._render();
  }

  _render() {
    this.pointsEl.textContent = `Очки: ${this.points}`;
    this.missesEl.textContent = `Промахи: ${this.misses} / ${this.maxMisses}`;
  }
}