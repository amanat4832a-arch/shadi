const canvas = document.getElementById("petalCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let petals = [];

class Petal {

    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height;
        this.size = Math.random() * 8 + 4;

        this.speedY = Math.random() * 1 + 0.5;
        this.speedX = Math.random() * 1 - 0.5;

        this.gravity = 0.01;
        this.angle = Math.random() * Math.PI;
        this.spin = Math.random() * 0.02;
    }

    update() {

        this.speedY += this.gravity;
        this.y += this.speedY;

        this.x += Math.sin(this.angle);
        this.angle += this.spin;

        // wind effect
        this.x += Math.sin(Date.now() * 0.001) * 0.3;

        if (this.y > canvas.height) {
            this.y = -10;
            this.x = Math.random() * canvas.width;
            this.speedY = Math.random() * 1 + 0.5;
        }
    }

    draw() {
        ctx.beginPath();
        ctx.fillStyle = "rgba(255,182,193,0.9)";
        ctx.ellipse(this.x, this.y, this.size, this.size / 2, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    for (let i = 0; i < 80; i++) {
        petals.push(new Petal());
    }
}

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    petals.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animate);
}

init();
animate();