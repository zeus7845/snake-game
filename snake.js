const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const grid = 20;
const tileCount = canvas.width / grid;

let snake = [{ x: 10, y: 10 }];
let direction = { x: 0, y: 0 };
let food = { x: 5, y: 5 };
let gameOver = false;

function getRandomPosition() {
  return {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount)
  };
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw snake
  ctx.fillStyle = 'lime';
  snake.forEach(part => {
    ctx.fillRect(part.x * grid, part.y * grid, grid - 2, grid - 2);
  });

  // Draw food
  ctx.fillStyle = 'red';
  ctx.fillRect(food.x * grid, food.y * grid, grid - 2, grid - 2);

  if (gameOver) {
    ctx.fillStyle = 'white';
    ctx.font = '30px Arial';
    ctx.fillText('Game Over!', 110, 200);
  }
}

function update() {
  if (gameOver) return;

  // Move snake
  const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

  // Check wall collision
  if (
    head.x < 0 || head.x >= tileCount ||
    head.y < 0 || head.y >= tileCount
  ) {
    gameOver = true;
    return;
  }

  // Check self collision
  for (let part of snake) {
    if (head.x === part.x && head.y === part.y) {
      gameOver = true;
      return;
    }
  }

  snake.unshift(head);

  // Check food collision
  if (head.x === food.x && head.y === food.y) {
    food = getRandomPosition();
  } else {
    snake.pop();
  }
}

document.addEventListener('keydown', e => {
  switch (e.key) {
    case 'ArrowLeft':
      if (direction.x !== 1) direction = { x: -1, y: 0 };
      break;
    case 'ArrowUp':
      if (direction.y !== 1) direction = { x: 0, y: -1 };
      break;
    case 'ArrowRight':
      if (direction.x !== -1) direction = { x: 1, y: 0 };
      break;
    case 'ArrowDown':
      if (direction.y !== -1) direction = { x: 0, y: 1 };
      break;
  }
});

function gameLoop() {
  update();
  draw();
  setTimeout(gameLoop, 100);
}

draw();
gameLoop();