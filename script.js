const canvas = document.getElementById('interactive-bg');
const ctx = canvas.getContext('2d');
let particles = [];
const mouse = { x: null, y: null };

// Track mouse position
window.addEventListener('mousemove', (e) => { 
    mouse.x = e.x; 
    mouse.y = e.y; 
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.baseX = this.x; 
        this.baseY = this.y;
        this.density = (Math.random() * 30) + 1;
    }

    draw() {
        ctx.fillStyle = '#00f2ff';
        ctx.beginPath(); 
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath(); 
        ctx.fill();
    }

    update() {
        let dx = mouse.x - this.x; 
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        let forceDirectionX = dx / distance; 
        let forceDirectionY = dy / distance;
        let maxDistance = 150; 
        let force = (maxDistance - distance) / maxDistance;

        if (distance < maxDistance) {
            this.x -= forceDirectionX * force * this.density;
            this.y -= forceDirectionY * force * this.density;
        } else {
            if (this.x !== this.baseX) { 
                let dx = this.x - this.baseX; 
                this.x -= dx / 10; 
            }
            if (this.y !== this.baseY) { 
                let dy = this.y - this.baseY; 
                this.y -= dy / 10; 
            }
        }
    }
}

function init() {
    canvas.width = window.innerWidth; 
    canvas.height = window.innerHeight;
    particles = []; 
    for (let i = 0; i < 150; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particles.length; i++) { 
        particles[i].draw(); 
        particles[i].update(); 
    }
    
    connect(); 
    requestAnimationFrame(animate);
}

function connect() {
    for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
            let dx = particles[a].x - particles[b].x;
            let dy = particles[a].y - particles[b].y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                ctx.strokeStyle = 'rgba(0, 242, 255, 0.1)';
                ctx.lineWidth = 1; 
                ctx.beginPath();
                ctx.moveTo(particles[a].x, particles[a].y); 
                ctx.lineTo(particles[b].x, particles[b].y); 
                ctx.stroke();
            }
        }
    }
}

// Initialize and handle resize
init(); 
animate(); 
window.addEventListener('resize', init);

// --- SLIDESHOW FUNCTIONALITY ---
let slideIndex = 1;

// Initialize slideshow only if the elements exist
if (document.getElementsByClassName("mySlides").length > 0) {
    showSlides(slideIndex);

    // Auto slideshow
    setInterval(() => {
        plusSlides(1);
    }, 5000);
}

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");
    if (slides.length === 0) return;
    if (n > slides.length) {slideIndex = 1}    
    if (n < 1) {slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    slides[slideIndex-1].style.display = "block";  
    dots[slideIndex-1].className += " active";
}
