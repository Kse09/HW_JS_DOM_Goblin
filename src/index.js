import './style.css';
import goblinImg from './img/goblin.png';

// 1. Создаём игровое поле 4x4
const board = document.getElementById('game-board');
const cells = [];

for (let i = 0; i < 16; i++) {
  const cell = document.createElement('div');
  cell.classList.add('cell');
  board.appendChild(cell);
  cells.push(cell);
}

// 2. Создаём персонажа (img) и добавляем в случайную ячейку
const goblin = document.createElement('img');
goblin.src = goblinImg;
goblin.classList.add('goblin');

let currentIndex = Math.floor(Math.random() * 16);
cells[currentIndex].appendChild(goblin);

// 3. Функция для перемещения в случайную ячейку (кроме текущей)
function moveGoblin() {
  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * 16);
  } while (newIndex === currentIndex); // Не перемещаем в ту же самую ячейку

  // Меняем родителя. appendChild автоматически удалит элемент из старой ячейки.
  cells[newIndex].appendChild(goblin);
  currentIndex = newIndex;
}

// 4. Запускаем интервал
setInterval(moveGoblin, 1000); // Перемещение раз в секунду