const particleArray = [];

const mouse = {
  x: null,
  y: null,
};

canvas.addEventListener("click", (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
  for (let i = 0; i < 100; i++) {
    particleArray.push(new Particle());
  }
});
canvas.addEventListener("mousemove", (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
  for (let i = 0; i < 5; i++) {
    particleArray.push(new Particle());
  }
});

class Particle {
  constructor() {
    // this.x = Math.random() * canvas.width;
    // this.y = Math.random() * canvas.height;
    this.x = mouse.x;
    this.y = mouse.y;
    this.size = Math.random() * 5 + 1;
    this.speedX = Math.random() * 3 - 1.5;
    this.speedY = Math.random() * 3 - 1.5;
    this.image = document.getElementById("spritesheet");
    this.spriteWidth = 50;
    this.spriteHeight = 50;
    this.sizeModifier = Math.random() + 0.2;
    this.width = this.spriteWidth * this.sizeModifier;
    this.height = this.spriteHeight * this.sizeModifier;
    this.halfWidth = this.width * 0.5;
    this.halfHeight = this.height * 0.5;
    this.frameX = Math.floor(Math.random() * 3);
    this.frameY = Math.floor(Math.random() * 3);
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.size >= 0.2) this.size -= 0.1;
  }

  draw(context) {
    context.drawImage(
      this.image,
      this.frameX * this.spriteWidth,
      this.frameY * this.spriteHeight,
      this.spriteWidth,
      this.spriteHeight,
      this.x - this.halfWidth,
      this.y - this.halfHeight,
      this.width,
      this.height
    );
  }
}

function handleParticle(context) {
  for (let i = 0; i < particleArray.length; i++) {
    particleArray[i].draw(context);
    particleArray[i].update();
    if (particleArray[i].size <= 0.3) {
      particleArray.splice(i, 1);
    }
  }
}

window.addEventListener("load", () => {
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "black";

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    handleParticle(ctx);
    requestAnimationFrame(animate);
  }

  animate();
});
