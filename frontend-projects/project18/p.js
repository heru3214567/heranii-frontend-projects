const canvas = document.getElementById("funCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 500;
canvas.height = 300;

const display = document.getElementById("display");
const message = document.getElementById("message");

const addMusic = document.getElementById("addMusic");
const subMusic = document.getElementById("subMusic");
const divMusic = document.getElementById("divMusic");

let currentAnimation = null;

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function stopAnimation() {
    if (currentAnimation) {
        clearInterval(currentAnimation);
    }
}

function stopAllMusic() {

    addMusic.pause();
    subMusic.pause();
    divMusic.pause();

    addMusic.currentTime = 0;
    subMusic.currentTime = 0;
    divMusic.currentTime = 0;
}

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {

    display.value = "";
    message.innerHTML = "";

    stopAllMusic();
    stopAnimation();
    clearCanvas();
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {

    const funnyReplies = [
        " you crazy😂dont you know this",
        "🤨 You thought I'd calculate that?",
        "💖 Heru, I'm a drama machine not a calculator!",
        "😎 Math cancelled today.",
        "🤪 Error: Too much beauty detected.",
        "🦄 The answer ran away."
    ];

    display.value =
        funnyReplies[Math.floor(Math.random() * funnyReplies.length)];
}

function addition() {

    appendValue("+");

    stopAnimation();
    stopAllMusic();

    addMusic.play();

    message.innerHTML =
        "💖 Herani is collecting hearts instead of numbers!";

    let hearts = [];

    for (let i = 0; i < 30; i++) {
        hearts.push({
            x: Math.random() * canvas.width,
            y: canvas.height + Math.random() * 200,
            size: 20 + Math.random() * 20
        });
    }

    currentAnimation = setInterval(() => {

        clearCanvas();

        hearts.forEach(h => {

            ctx.font = h.size + "px Arial";
            ctx.fillText("💖", h.x, h.y);

            h.y -= 2;

            if (h.y < -20) {
                h.y = canvas.height + 20;
            }

        });

    }, 30);
}

function subtraction() {

    appendValue("-");

    stopAnimation();
    stopAllMusic();

    subMusic.play();

    message.innerHTML =
        "⭐ Heru stole all the stars from the sky! 😂";

    let stars = [];

    for (let i = 0; i < 50; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height
        });
    }

    currentAnimation = setInterval(() => {

        clearCanvas();

        stars.forEach(s => {

            ctx.font = "20px Arial";
            ctx.fillText("⭐", s.x, s.y);

            s.y += 3;

            if (s.y > canvas.height) {
                s.y = -20;
            }

        });

    }, 30);
}

function division() {

    appendValue("/");

    stopAnimation();
    stopAllMusic();

    divMusic.play();

    message.innerHTML =
        "💔 Herani divided the hearts... now everybody is crying 😭";

    let y = canvas.height;

    currentAnimation = setInterval(() => {

        clearCanvas();

        ctx.font = "100px Arial";
        ctx.fillText("💔", 180, y);

        y -= 3;

        if (y < -100) {
            y = canvas.height;
        }

    }, 30);
}

function multiplication() {

    appendValue("*");

    stopAnimation();
    stopAllMusic();
    divMusic.play();

    message.innerHTML =
        "🌌 HERANI CREATED A NEW GALAXY 🌌";

    let angle = 0;

    currentAnimation = setInterval(() => {

        clearCanvas();

        ctx.save();

        ctx.translate(250, 150);

        for (let i = 0; i < 40; i++) {

            ctx.rotate(0.2);

            ctx.font = "20px Arial";

            ctx.fillText("✨", i * 4, 0);
        }

        ctx.restore();

        angle += 0.1;

    }, 30);
}