const CANVAS_WIDTH = 300;
const CANVAS_HEIGHT = 600;
const BLOCK_SIZE = 30;
const COLS = 10;
const ROWS = 20;

const COLORS = [
    null,
    '#FF0D72', // T - Magenta
    '#0DC2FF', // I - Cyan
    '#0DFF72', // S - Green
    '#F538FF', // Z - Purple (Custom tweak for aesthetic, standard is red usually)
    '#FF8E0D', // L - Orange
    '#FFE138', // O - Yellow
    '#3877FF', // J - Blue
];

const SHAPES = [
    [],
    [[0, 1, 0], [1, 1, 1], [0, 0, 0]], // T
    [[0, 2, 0, 0], [0, 2, 0, 0], [0, 2, 0, 0], [0, 2, 0, 0]], // I
    [[0, 3, 3], [3, 3, 0], [0, 0, 0]], // S (Green) matches Z shape logic usually but mapped to id 3
    [[4, 4, 0], [0, 4, 4], [0, 0, 0]], // Z (Red/Purple) - id 4
    [[0, 0, 5], [5, 5, 5], [0, 0, 0]], // L
    [[6, 6], [6, 6]], // O
    [[7, 0, 0], [7, 7, 7], [0, 0, 0]], // J
];

// Note: Standard Tetris shapes are usually:
// I (Cyan), J (Blue), L (Orange), O (Yellow), S (Green), T (Purple), Z (Red)
// Adjusting IDs to match standard colors better if needed, but using index for now.

class Board {
    constructor(ctx) {
        this.ctx = ctx;
        this.grid = this.getEmptyGrid();
    }

    getEmptyGrid() {
        return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
    }

    reset() {
        this.grid = this.getEmptyGrid();
    }

    collide(piece) {
        for (let y = 0; y < piece.shape.length; y++) {
            for (let x = 0; x < piece.shape[y].length; x++) {
                if (piece.shape[y][x] !== 0) {
                    // Check bounds
                    let boardX = piece.x + x;
                    let boardY = piece.y + y;

                    if (boardX < 0 || boardX >= COLS || boardY >= ROWS) {
                        return true;
                    }
                    // Check collision with locked pieces
                    if (boardY >= 0 && this.grid[boardY][boardX] !== 0) {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    merge(piece) {
        piece.shape.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value !== 0) {
                    if (piece.y + y >= 0) {
                        this.grid[piece.y + y][piece.x + x] = value;
                    }
                }
            });
        });
    }

    sweep() {
        let linesCleared = 0;
        outer: for (let y = this.grid.length - 1; y > 0; --y) {
            for (let x = 0; x < this.grid[y].length; ++x) {
                if (this.grid[y][x] === 0) {
                    continue outer;
                }
            }
            const row = this.grid.splice(y, 1)[0].fill(0);
            this.grid.unshift(row);
            linesCleared++;
            y++; // Check same row index again as everything moved down
        }
        return linesCleared;
    }

    draw() {
        this.grid.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value > 0) {
                    this.drawBlock(x, y, COLORS[value]);
                }
            });
        });
    }

    drawBlock(x, y, color) {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
        
        // Pseudo-3D effect
        this.ctx.lineWidth = 2;
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        this.ctx.strokeRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
        
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        this.ctx.fillRect(x * BLOCK_SIZE + 2, y * BLOCK_SIZE + 2, BLOCK_SIZE - 4, BLOCK_SIZE - 4);
    }
}

class Piece {
    constructor(ctx) {
        this.ctx = ctx;
        this.spawn();
    }

    spawn() {
        // Random shape 1-7
        const typeId = Math.floor(Math.random() * 7) + 1;
        this.shape = SHAPES[typeId];
        this.color = COLORS[typeId];
        this.x = 3; // Center-ish
        this.y = 0;
        
        // Hardcoded offset for I and O to center better if needed, 
        // but simple spawn at x=3 is standard enough.
    }

    draw() {
        this.shape.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value > 0) {
                    this.drawBlock(this.x + x, this.y + y, this.color);
                }
            });
        });
    }

    drawBlock(x, y, color) {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
        
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        this.ctx.strokeRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    }

    move(p) {
        this.x = p.x;
        this.y = p.y;
    }

    rotate() {
        // Transpose + Reverse for rotation
        const newShape = this.shape[0].map((val, index) =>
            this.shape.map(row => row[index]).reverse()
        );
        this.shape = newShape;
    }
}

const canvas = document.getElementById('game-board');
const ctx = canvas.getContext('2d');

let board = new Board(ctx);
let piece = new Piece(ctx);
let animationId = null;
let lastTime = 0;
let dropCounter = 0;
let dropInterval = 1000;
let score = 0;
let level = 1;
let isGameOver = false;

function update(time = 0) {
    if (isGameOver) return;

    const deltaTime = time - lastTime;
    lastTime = time;

    dropCounter += deltaTime;
    if (dropCounter > dropInterval) {
        handleDrop();
    }

    draw();
    animationId = requestAnimationFrame(update);
}

function draw() {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    board.draw();
    piece.draw();
}

function handleDrop() {
    piece.y++;
    if (board.collide(piece)) {
        piece.y--;
        board.merge(piece);
        resetPiece();
        const lines = board.sweep();
        updateScore(lines);
    }
    dropCounter = 0;
}

function resetPiece() {
    piece.spawn();
    // Immediate collision on spawn = Game Over
    if (board.collide(piece)) {
        gameOver();
    }
}

function playerMove(dir) {
    piece.x += dir;
    if (board.collide(piece)) {
        piece.x -= dir;
    }
}

function playerRotate() {
    const originalShape = piece.shape; // Copy ref? No, Array in JS is ref.
    // Deep clone for revert
    const backup = JSON.parse(JSON.stringify(piece.shape));
    
    piece.rotate();
    // Basic wall kick (try moving left/right if stuck)
    let offset = 1;
    while (board.collide(piece)) {
        piece.x += offset;
        offset = -(offset + (offset > 0 ? 1 : -1));
        if (offset > piece.shape[0].length) {
            // Failed to rotate
            piece.shape = backup;
            piece.x -= offset; // Reset x logic too complicated for simple undo, just revert fully
            // Actually undoing the x shifts from the loop is tricky. 
            // Simplified:
            return; 
        }
    }
}

// Improved Rotate with Reset on Fail
// Retrying rotation logic to keep it simple:
// Just rotate. If collide, verify if moving x helps. If not, rotate back.
function safeRotate() {
    const backupShape = piece.shape;
    const backupX = piece.x;
    
    piece.rotate();
    if (!board.collide(piece)) return;
    
    // Wall kick left
    piece.x -= 1; 
    if (!board.collide(piece)) return;
    
    // Wall kick right
    piece.x += 2; // -1 + 2 = +1
    if (!board.collide(piece)) return;
    
    // Wall kick 2 left (long bar)
    piece.x -= 3; // +1 - 3 = -2
    if (!board.collide(piece)) return;

     // Wall kick 2 right (long bar)
    piece.x += 4; // -2 + 4 = +2
    if (!board.collide(piece)) return;

    // Revert
    piece.x = backupX;
    piece.shape = backupShape;
}


function updateScore(lines) {
    if (lines === 0) return;
    
    const points = [0, 40, 100, 300, 1200];
    score += points[lines] * level;
    document.getElementById('score').innerText = score;
    
    // Level up every 10 lines (simplified to just score based or lines based? using simple score/1000 for now)
    // Or just speed up every 10 lines
}

function gameOver() {
    isGameOver = true;
    cancelAnimationFrame(animationId);
    document.getElementById('game-over-modal').classList.remove('hidden');
    document.getElementById('final-score').innerText = score;
}

function startGame() {
    board.reset();
    piece.spawn();
    score = 0;
    level = 1;
    dropInterval = 1000;
    isGameOver = false;
    document.getElementById('score').innerText = 0;
    document.getElementById('level').innerText = 1;
    document.getElementById('game-over-modal').classList.add('hidden');
    update();
}

document.addEventListener('keydown', event => {
    if (isGameOver) return;

    if (event.keyCode === 37) { // Left
        playerMove(-1);
    } else if (event.keyCode === 39) { // Right
        playerMove(1);
    } else if (event.keyCode === 40) { // Down
        handleDrop();
    } else if (event.keyCode === 38) { // Up
        safeRotate();
    }
});

document.getElementById('start-btn').addEventListener('click', startGame);
document.getElementById('restart-btn').addEventListener('click', startGame);

startGame();
