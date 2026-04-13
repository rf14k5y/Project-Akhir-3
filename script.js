const basket = document.getElementById("basket");
const fruit = document.getElementById("fruit");

const scoreText = document.getElementById("score");
const livesText = document.getElementById("lives");

const catchSound = document.getElementById("catchSound");
const loseSound = document.getElementById("loseSound");
const bgMusic = document.getElementById("bgMusic");

const gameOverDiv = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");

// buah
const fruits = [
    "img/buah1.png",
    "img/buah2.png",
    "img/buah3.png",
    "img/buah4.png",
    "img/buah5.png"
];

let basketX = 160;
let fruitX = 0;
let fruitY = 0;

let score = 0;
let miss = 0;

let gameRunning = false;
let gameStarted = false;

let speed = 5;
let isNight = false;

// kontrol
let leftPressed = false;
let rightPressed = false;

// volume
bgMusic.volume = 0.25;

// start game
function startGame() {
    document.getElementById("startScreen").style.display = "none";
    gameRunning = true;
    gameStarted = true;
    bgMusic.play();
}

// kontrol keyboard
document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") leftPressed = true;
    if (e.key === "ArrowRight") rightPressed = true;
});

document.addEventListener("keyup", e => {
    if (e.key === "ArrowLeft") leftPressed = false;
    if (e.key === "ArrowRight") rightPressed = false;
});

// update nyawa ❤️
function updateLives() {
    let hearts = "";

    for (let i = 0; i < 5 - miss; i++) hearts += "❤️";
    for (let i = 0; i < miss; i++) hearts += "🤍";

    livesText.textContent = hearts;
}

// reset buah
function resetFruit() {
    fruitY = 0;
    fruitX = Math.random() * (400 - 40);

    let index = Math.floor(Math.random() * fruits.length);
    fruit.src = fruits[index];
}

// mode siang/malam
function toggleDayNight() {
    const gameArea = document.getElementById("gameArea");

    isNight = !isNight;

    if (isNight) {
        gameArea.style.background = "#1a1a2e";
        speed = 8;
    } else {
        gameArea.style.background = "white";
        speed = 5;
    }
}

// update game
function update() {
    if (!gameStarted || !gameRunning) return;

    // gerak
    if (leftPressed) basketX -= 5;
    if (rightPressed) basketX += 5;

    if (basketX < 0) basketX = 0;
    if (basketX > 320) basketX = 320;

    basket.style.left = basketX + "px";

    // jatuh
    fruitY += speed;
    fruit.style.top = fruitY + "px";
    fruit.style.left = fruitX + "px";

    // collision
    const basketRect = basket.getBoundingClientRect();
    const fruitRect = fruit.getBoundingClientRect();

    if (
        fruitRect.bottom >= basketRect.top &&
        fruitRect.left < basketRect.right &&
        fruitRect.right > basketRect.left
    ) {
        score++;
        scoreText.textContent = "Skor: " + score;

        catchSound.cloneNode().play();

        if (score % 10 === 0) toggleDayNight();

        resetFruit();
    }

    // jatuh
    if (fruitY > 500) {
        miss++;
        updateLives();

        loseSound.cloneNode().play();
        resetFruit();
    }

    // game over
    if (miss >= 5) {
        gameRunning = false;
        bgMusic.pause();

        finalScore.textContent = "Skor kamu: " + score;
        gameOverDiv.classList.add("show");
    }
}

// restart
function restartGame() {
    location.reload();
}

// loop
function gameLoop() {
    update();
    requestAnimationFrame(gameLoop);
}

// start awal
updateLives();
resetFruit();
gameLoop();