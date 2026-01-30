document.addEventListener("mousemove", (e) => {
        const particle = document.createElement("div");
        particle.className = "particle";
        particle.style.left = '${e.clientX} px';
        particle.style.top = '${e.clientY} px';
        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 800);
    });

            const quotes = document.querySelectorAll('.quote');
            const dots = documnets.querySelectorAll('.dot');
            const leftArrow = document.querySelectorAll('.arrow.left');
            const rightArrow = document.querySelectorAll('.arrow.right');

            let currentIndex = 0;
            function showQuote(index) {
                quotes.forEach((quote, i) => {
                    quote.classList.toggle('active', i === index);
                });
                currentIndex = index;
            }

            leftArrow.addEventListener('click', ()=> {
                let newIndex = (currentIndex - 1 + quotes.length) % quotes.length;
                showQuote(newIndex)
            });

            rightarrow.addEventListener('click',() => {
                let newIndex = (currentIndex + 1) % quotes.length;
                showQuote(newindex);
            });

            dots.forEach(dot => {
                dot.addEventListener('click', () => {
                    let index = parseInt(dot.dataset.index);
                    showQuote(index);
                });
            });

            showQuote(currentIndex);

        <div class="heart-container"></div>

            const heartContainer = document.querySelector('.heart-container');
const heartEmojis = ["💗","💖","💕","💞","💘","💓","💝"];

function createHeart() {
    const heart = document.createElement('span');
    heart.classList.add('heart');
    heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    heart.style.left = Math.random() * 100 + "vw";

    const duration = Math.random() * 3 + 4;
    heart.style.animationDuration = duration + "s";

    heart.style.fontSize = Math.random() * 20 + 20 + "px";

    heartContainer.appendChild(heart);
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}
createHeart();

setInterval(createHeart, 500);
    
const text= "Welcome to My First Project";
let i = 0;

function type() {
    if (i < text.lenght) {

        document.getElementById("typewriter").textContent += text.charAt(i); i++;
        setTimeout(type, 100);
    }
}

window.addEventListener("DOMContentLoaded", type);

// Dynamically create and position glowing stars around the personal message section
window.addEventListener('DOMContentLoaded', function() {
    const starsContainer = document.querySelector('.stars-container');
    if (!starsContainer) return;
    const numStars = 18;
    const width = starsContainer.offsetWidth;
    const height = starsContainer.offsetHeight;
    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        // Random position near the border
        let angle = Math.random() * 2 * Math.PI;
        let radius = Math.min(width, height) / 2 - 12;
        let cx = width / 2;
        let cy = height / 2;
        let x = cx + radius * Math.cos(angle) - 8;
        let y = cy + radius * Math.sin(angle) - 8;
        star.style.left = `${x}px`;
        star.style.top = `${y}px`;
        // Random animation duration and delay for variety
        star.style.animationDuration = `${2 + Math.random() * 2}s`;
        star.style.animationDelay = `${Math.random() * 2}s`;
        starsContainer.appendChild(star);
    }
});