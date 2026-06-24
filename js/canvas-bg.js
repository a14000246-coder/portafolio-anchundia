const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');

let width, height, particles;

// Mouse position tracking
const mouse = { x: -9999, y: -9999 };
window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});
window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
});

// ─── Config ──────────────────────────────────────────────────────────────────
const CONFIG = {
    particleCount : 90,
    connectDist   : 140,      // max px to draw a line between particles
    mouseRepelDist: 120,      // radius of mouse repulsion
    mouseForce    : 3,        // strength of repulsion
    speed         : 0.4,      // base movement speed
    dotColor      : 'rgba(180, 200, 255, 0.85)',   // small dot colour
    lineColor     : [130, 180, 255],               // [r,g,b] of connecting lines
};

// ─── Particle ─────────────────────────────────────────────────────────────────
class Particle {
    constructor() { this.reset(true); }

    reset(random = false) {
        this.x  = random ? Math.random() * width  : Math.random() * width;
        this.y  = random ? Math.random() * height : Math.random() * height;
        this.vx = (Math.random() - 0.5) * CONFIG.speed;
        this.vy = (Math.random() - 0.5) * CONFIG.speed;
        this.r  = Math.random() * 1.8 + 0.6;
    }

    update() {
        // Mouse repulsion
        const dx   = this.x - mouse.x;
        const dy   = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONFIG.mouseRepelDist && dist > 0) {
            const force = (CONFIG.mouseRepelDist - dist) / CONFIG.mouseRepelDist;
            this.vx += (dx / dist) * force * CONFIG.mouseForce * 0.08;
            this.vy += (dy / dist) * force * CONFIG.mouseForce * 0.08;
        }

        // Damping so they don't go too fast
        this.vx *= 0.98;
        this.vy *= 0.98;

        // Clamp speed
        const spd = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (spd > 2.5) {
            this.vx = (this.vx / spd) * 2.5;
            this.vy = (this.vy / spd) * 2.5;
        }

        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > width)  this.vx = -this.vx;
        if (this.y < 0 || this.y > height) this.vy = -this.vy;

        // Clamp inside canvas
        this.x = Math.max(0, Math.min(width,  this.x));
        this.y = Math.max(0, Math.min(height, this.y));
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = CONFIG.dotColor;
        ctx.fill();
    }
}

// ─── Init ─────────────────────────────────────────────────────────────────────
function init() {
    width  = canvas.width  = window.innerWidth;
    height = canvas.height = window.innerHeight;
    particles = Array.from({ length: CONFIG.particleCount }, () => new Particle());
}

// ─── Draw lines ───────────────────────────────────────────────────────────────
function connectParticles() {
    const [r, g, b] = CONFIG.lineColor;
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx   = particles[i].x - particles[j].x;
            const dy   = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < CONFIG.connectDist) {
                const alpha = (1 - dist / CONFIG.connectDist) * 0.55;
                ctx.beginPath();
                ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
                ctx.lineWidth   = 0.7;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

// ─── Animate ─────────────────────────────────────────────────────────────────
function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    requestAnimationFrame(animate);
}

window.addEventListener('resize', init);
init();
animate();
