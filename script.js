const canvas = document.getElementById("asciiCanvas");
const ctx = canvas.getContext("2d");

/* ---------- FIELD CONFIG ---------- */
const bgChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_-+=/\\|{}[]<>";
const denseChars = [" ", ".", ":", "*", "#", "@"];

const fontSize = 12;
const cw = fontSize;
const ch = fontSize;

let cols, rows;
let asciiGrid = [];

/* ---------- BLOCK (CHARACTER) ---------- */
const block = {
    x: 10,
    y: 10,
    w: 6,
    h: 6,
    speed: 0.4
};

/* ---------- INPUT ---------- */
const keys = { up:false, down:false, left:false, right:false };

document.addEventListener("keydown", e => {
    if (e.key === "ArrowUp") keys.up = true;
    if (e.key === "ArrowDown") keys.down = true;
    if (e.key === "ArrowLeft") keys.left = true;
    if (e.key === "ArrowRight") keys.right = true;
});

document.addEventListener("keyup", e => {
    if (e.key === "ArrowUp") keys.up = false;
    if (e.key === "ArrowDown") keys.down = false;
    if (e.key === "ArrowLeft") keys.left = false;
    if (e.key === "ArrowRight") keys.right = false;
});

/* ---------- INIT ---------- */
function initGrid() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    cols = Math.floor(canvas.width / cw);
    rows = Math.floor(canvas.height / ch);

    asciiGrid = [];
    for (let r = 0; r < rows; r++) {
        asciiGrid[r] = [];
        for (let c = 0; c < cols; c++) {
            asciiGrid[r][c] =
                bgChars[Math.floor(Math.random() * bgChars.length)];
        }
    }
}

window.addEventListener("resize", initGrid);
initGrid();

/* ---------- UPDATE ---------- */
function updateBlock() {
    if (keys.up) block.y -= block.speed;
    if (keys.down) block.y += block.speed;
    if (keys.left) block.x -= block.speed;
    if (keys.right) block.x += block.speed;

    block.x = Math.max(0, Math.min(cols - block.w, block.x));
    block.y = Math.max(0, Math.min(rows - block.h, block.y));
}

/* ---------- FIELD EVOLUTION ---------- */
function evolveField() {

    // background drift (always)
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (Math.random() < 0.015) {
                asciiGrid[r][c] =
                    bgChars[Math.floor(Math.random() * bgChars.length)];
            }
        }
    }

    // block disturbs field values
    for (let y = 0; y < block.h; y++) {
        for (let x = 0; x < block.w; x++) {
            const gx = Math.floor(block.x + x);
            const gy = Math.floor(block.y + y);

            if (gx >= 0 && gx < cols && gy >= 0 && gy < rows) {
                asciiGrid[gy][gx] =
                    denseChars[Math.floor(Math.random() * denseChars.length)];
            }
        }
    }
}

/* ---------- DRAW ---------- */
function draw() {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px monospace`;
    ctx.textBaseline = "top";

    /* --- draw background (grey) --- */
    ctx.fillStyle = "#555";
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            ctx.fillText(
                asciiGrid[r][c],
                c * cw,
                r * ch
            );
        }
    }

    /* --- draw block again (white) --- */
    ctx.fillStyle = "#fff";
    for (let y = 0; y < block.h; y++) {
        for (let x = 0; x < block.w; x++) {
            const gx = Math.floor(block.x + x);
            const gy = Math.floor(block.y + y);

            if (gx >= 0 && gx < cols && gy >= 0 && gy < rows) {
                ctx.fillText(
                    asciiGrid[gy][gx],
                    gx * cw,
                    gy * ch
                );
            }
        }
    }
}

/* ---------- LOOP ---------- */
function loop() {
    updateBlock();
    evolveField();
    draw();
    requestAnimationFrame(loop);
}

loop();
