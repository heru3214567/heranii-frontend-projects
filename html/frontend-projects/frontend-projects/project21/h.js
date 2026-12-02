const canvas = document.getElementById("galaxyCanvas");
const ctx = canvas.getContext("2d");

const music = document.getElementById("bgMusic");

// Try autoplay, fallback to first click
window.addEventListener("load", () => {
    const music = new Audio("b.mp3"); // load your file

    if (music) {
        music.volume = 0.8;

        music.play().catch(() => {
            document.addEventListener(
                "click",
                () => music.play(),
                { once: true }
            );
        });
    }
});


function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const images = [
    document.getElementById("imgA"),
    document.getElementById("imgB"),
    document.getElementById("imgC"),
    document.getElementById("imgD"),
    document.getElementById("imgE"),
    document.getElementById("imgF"),
    document.getElementById("imgG"),
    document.getElementById("imgH")
].filter(img => img);
const messages = [
"❤️ You are my favorite notification.",
"💖 Every heartbeat whispers your name.",
"💕 My world became brighter because of you.",
"💘 You are the best thing that happened to me.",
"🌹 Forever isn't enough with you.",
"✨ You are my dream come true."
];
const texts = [
    "mercilass my cute bestie ❤️",
    "ma crazy✨",
    "my everything ",
    "i have no word to express my love",
    "my sunshine💕"

];

const particles = [];
const numParticles = 320;
const smallHearts = [];

for (let i = 0; i < 180; i++) {
    smallHearts.push({
        x: (Math.random() - 0.5) * 180,
        y: (Math.random() - 0.5) * 150,
        size: Math.random() * 10 + 6
    });
}

function getHeartPoint(t) {
    const scale = 15;

    const x = scale * 16 * Math.pow(Math.sin(t), 3);

    const y = -scale * (
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
    );

    return { x, y };
}

class Particle {
    constructor(index) {
        this.index = index;
        this.progress = -index * 0.02;
        this.reset();
    }

    reset() {
        this.angle = Math.random() * Math.PI * 2;
        this.radius = Math.random() * 50 + 10;

        const r = Math.random();

        if (r > 0.4) {
            this.type = "sparkle";
        } else if (r > 0.2) {
            this.type = "text";
        } else {
            this.type = "image";
        }

        this.color = `hsl(${Math.random() * 30 + 330}, 100%, ${Math.random() * 20 + 70}%)`;

        this.img = images.length
            ? images[Math.floor(Math.random() * images.length)]
            : null;

        this.txt = texts[Math.floor(Math.random() * texts.length)];

        this.size =
            this.type === "image"
                ? Math.random() * 10 + 24
                : Math.random() * 8 + 8;

        this.speed = Math.random() * 0.01 + 0.005;
    }
        update() {
        this.progress += this.speed;

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        if (this.progress < 0) {
            this.x = centerX;
            this.y = centerY;
            return;
        }

        // Spiral phase
        if (this.progress <= 1) {
            const currentAngle =
                this.angle + this.progress * Math.PI * 4;

            const currentRadius =
                this.progress * (canvas.width * 0.25) + this.radius;

            this.x =
                centerX +
                Math.cos(currentAngle) * currentRadius;

            this.y =
                centerY +
                Math.sin(currentAngle) * currentRadius;
        }

        // Move into heart shape
        else if (this.progress <= 2) {
            const t =
                (this.index / numParticles) * Math.PI * 2;

            const heartTarget = getHeartPoint(t);

            const spiralAngle =
                this.angle + Math.PI * 4;

            const spiralRadius =
                canvas.width * 0.25 + this.radius;

            const startX =
                centerX +
                Math.cos(spiralAngle) * spiralRadius;

            const startY =
                centerY +
                Math.sin(spiralAngle) * spiralRadius;

            const lerp = this.progress - 1;

            this.x =
                startX +
                (centerX + heartTarget.x - startX) * lerp;

            this.y =
                startY +
                (centerY + heartTarget.y - startY) * lerp;
        }

        // Heart beat phase
        else {
            const t =
                (this.index / numParticles) * Math.PI * 2;

            const beat =
                1 + Math.sin(Date.now() * 0.004) * 0.08;

            const heartTarget = getHeartPoint(t);

            heartTarget.x *= beat;
            heartTarget.y *= beat;

            this.x =
                centerX +
                heartTarget.x +
                Math.sin(Date.now() * 0.001 + this.index) * 2;

            this.y =
                centerY +
                heartTarget.y +
                Math.cos(Date.now() * 0.001 + this.index) * 2;
        }
    } // <-- THIS BRACE WAS MISSING

    draw() {
        if (this.progress < 0) return;

        ctx.save();

        ctx.shadowBlur = 20;
        ctx.shadowColor = this.color;

        if (this.type === "sparkle") {
            ctx.fillStyle = this.color;

            ctx.beginPath();
            ctx.arc(
                this.x,
                this.y,
                this.size / 3,
                0,
                Math.PI * 2
            );
            ctx.fill();
        }

        else if (this.type === "text") {
            ctx.fillStyle = this.color;
            ctx.font = `${this.size}px Arial`;
            ctx.textAlign = "center";

            ctx.fillText(
                this.txt,
                this.x,
                this.y
            );
        }

        else if (
            this.type === "image" &&
            this.img &&
            this.img.complete
        ) {
            ctx.drawImage(
                this.img,
                this.x - this.size / 2,
                this.y - this.size / 2,
                this.size,
                this.size
            );
        }

        ctx.restore();
    }
}
for (let i = 0; i < numParticles; i++) {
    particles.push(new Particle(i));
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle) => {
        particle.update();
        particle.draw();
    });

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    ctx.save();

    smallHearts.forEach((h) => {
        ctx.fillStyle = "#8e0e68"
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#3d064c";

        ctx.font = `${h.size}px Arial`;

        ctx.fillText(
            "❤",
            centerX + h.x,
            centerY + h.y
        );
    });

    ctx.restore();

    requestAnimationFrame(animate);
}

animate();