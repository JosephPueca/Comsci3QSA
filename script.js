const gameArea = document.getElementById("gameArea");
const scoreDisplay = document.getElementById("score");
const missedDisplay = document.getElementById("missed");
const startBtn = document.getElementById("startBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const homeBtn = document.getElementById("homeBtn");
const toggleBtn = document.getElementById("toggleInstructions");
const instructions = document.getElementById("instructionsContent");

let score = 0;
let missed = 0;
let gameInterval;
let spawnRate = 1200;
let gameActive = false;
const maxMissed = 30;
const germSize = 160;

let highScore = localStorage.getItem("plagueBusterHighScore") || 0;
const highScoreDisplay = document.createElement("p");
highScoreDisplay.classList.add("high-score");
highScoreDisplay.textContent = `High Score: ${highScore}`;
document.querySelector(".stats").appendChild(highScoreDisplay);

function startGame() {
    score = 0;
    missed = 0;
    spawnRate = 1200;
    gameActive = true;
    gameArea.innerHTML = "";
    document.getElementById("gameOverModal").style.display = "none";
    scoreDisplay.textContent = score;
    missedDisplay.textContent = missed;
    highScoreDisplay.textContent = `High Score: ${highScore}`;
    startBtn.disabled = true;
    spawnGerms();
}

function spawnGerms() {
    if (!gameActive) return;
    createGerm();
    spawnRate = Math.max(400, spawnRate * 0.995);
    gameInterval = setTimeout(spawnGerms, spawnRate);
}

function createGerm() {
    if (!gameActive) return;

    const germ = document.createElement("div");
    const isGreen = Math.random() < 0.2;
    germ.classList.add("germ", isGreen ? "green-germ" : "red-germ");
    germ.textContent = "🦠";

    const x = Math.random() * (gameArea.clientWidth - germSize);
    const y = Math.random() * (gameArea.clientHeight - germSize);
    germ.style.left = `${x}px`;
    germ.style.top = `${y}px`;

    gameArea.appendChild(germ);

    germ.addEventListener("mousedown", () => {
        if (!gameActive) return;
        if (isGreen) {
            endGame(`Oops! You clicked a green germ. Final Score: ${score}`);
        } else {
            score++;
            scoreDisplay.textContent = score;
            germ.style.transform = "scale(1.5)";
            germ.style.opacity = "0";
            setTimeout(() => { if (gameArea.contains(germ)) germ.remove(); }, 150);
        }
    });

    setTimeout(() => {
        if (!gameActive) return;
        if (gameArea.contains(germ)) germ.remove();
        if (!isGreen) {
            missed++;
            missedDisplay.textContent = missed;
            if (missed >= maxMissed) {
                endGame(`Too many germs spread! Final Score: ${score}`);
            }
        }
    }, 2500);
}

function endGame(message) {
    gameActive = false;
    clearTimeout(gameInterval);
    gameArea.innerHTML = "";
    if (score > highScore) {
        highScore = score;
        localStorage.setItem("plagueBusterHighScore", highScore);
        highScoreDisplay.textContent = `High Score: ${highScore} ⭐`;
    }
    const modal = document.getElementById("gameOverModal");
    const text = document.getElementById("gameOverText");
    text.textContent = message;
    modal.style.display = "flex";
    startBtn.disabled = false;
}

startBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);
homeBtn.addEventListener("click", () => { window.location.href = "index.html"; });

toggleBtn.addEventListener("click", () => {
    instructions.classList.toggle("show");
    toggleBtn.textContent = instructions.classList.contains("show") ? "How to Play ⬆️" : "How to Play ⬇️";
});