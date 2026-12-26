const canvas = document.getElementById('snakeGame');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const restartBtn = document.getElementById('restartBtn');

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let score = 0;
let dx = 0;
let dy = 0;
let snake = [{ x: 10, y: 10 }];
let food = { x: 5, y: 5 };
let gameInterval;

// Touch control variables
let touchStartX = 0;
let touchStartY = 0;

function startGame() {
    score = 0;
    scoreElement.textContent = score;
    dx = 1;
    dy = 0;
    snake = [{ x: 10, y: 10 }];
    createFood();
    if (gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(draw, 100);
}

function createFood() {
    food.x = Math.floor(Math.random() * tileCount);
    food.y = Math.floor(Math.random() * tileCount);
    snake.forEach(part => {
        if (part.x === food.x && part.y === food.y) {
            createFood();
        }
    });
}

function draw() {
    moveSnake();

    if (checkGameOver()) {
        clearInterval(gameInterval);
        alert(`Game Over! Your score: ${score}`);
        return;
    }

    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);

    ctx.fillStyle = 'lime';
    snake.forEach(part => {
        ctx.fillRect(part.x * gridSize, part.y * gridSize, gridSize - 2, gridSize - 2);
    });
}

function moveSnake() {
    let headX = snake[0].x + dx;
    let headY = snake[0].y + dy;

    if (headX < 0) headX = tileCount - 1;
    else if (headX >= tileCount) headX = 0;

    if (headY < 0) headY = tileCount - 1;
    else if (headY >= tileCount) headY = 0;

    const head = { x: headX, y: headY };
    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreElement.textContent = score;
        createFood();
    } else {
        snake.pop();
    }
}

function checkGameOver() {
    const head = snake[0];
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

// Keyboard controls
window.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'ArrowUp':
            if (dy !== 1) { dx = 0; dy = -1; }
            break;
        case 'ArrowDown':
            if (dy !== -1) { dx = 0; dy = 1; }
            break;
        case 'ArrowLeft':
            if (dx !== 1) { dx = -1; dy = 0; }
            break;
        case 'ArrowRight':
            if (dx !== -1) { dx = 1; dy = 0; }
            break;
    }
});

// Touch controls (Swipe detection)
canvas.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
}, false);

canvas.addEventListener('touchend', (e) => {
    let touchEndX = e.changedTouches[0].screenX;
    let touchEndY = e.changedTouches[0].screenY;
    handleSwipe(touchStartX, touchStartY, touchEndX, touchEndY);
}, false);

function handleSwipe(startX, startY, endX, endY) {
    const diffX = endX - startX;
    const diffY = endY - startY;

    // Check if movement is horizontal or vertical
    if (Math.abs(diffX) > Math.abs(diffY)) {
        // Horizontal swipe
        if (diffX > 30) { // Swipe Right
            if (dx !== -1) { dx = 1; dy = 0; }
        } else if (diffX < -30) { // Swipe Left
            if (dx !== 1) { dx = -1; dy = 0; }
        }
    } else {
        // Vertical swipe
        if (diffY > 30) { // Swipe Down
            if (dy !== -1) { dx = 0; dy = 1; }
        } else if (diffY < -30) { // Swipe Up
            if (dy !== 1) { dx = 0; dy = -1; }
        }
    }
}

restartBtn.addEventListener('click', startGame);

startGame();
