// ===== CUSTOMIZE YOUR GIF HERE =====
// Paste your GIF URL below. You can find GIFs at giphy.com
const GIF_URL = 'https://media0.giphy.com/media/v1.Y2lkPTZjMDliOTUyMHhzcnpleWU4Yzd6OHNsOHc2b2lhejZobmp2bms4ZHV5OHpicG9hMiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/y93x7gLXTO5dnSWCEI/200w_d.gif';
// ===== END CUSTOMIZATION =====

// Envelope opening functionality
function openEnvelope() {
    const envelope = document.querySelector('.envelope');
    envelope.classList.add('open');
    releaseGif();
    releaseHearts();
    showValentinePage();
}

// Release GIF from envelope
function releaseGif() {
    const container = document.querySelector('body');
    const envelope = document.querySelector('.envelope');
    const envelopeRect = envelope.getBoundingClientRect();
    const envelopeCenterX = envelopeRect.left + envelopeRect.width / 2;
    const envelopeCenterY = envelopeRect.top + envelopeRect.height / 2;
    
    // GIF comes out immediately with hearts
    const gif = document.createElement('img');
    gif.classList.add('envelope-gif');
    gif.src = GIF_URL;
    gif.style.left = envelopeCenterX + 'px';
    gif.style.top = envelopeCenterY + 'px';
    
    // Slight upward explosion offset
    const offsetX = 0;
    const offsetY = -100;
    gif.style.setProperty('--offset-x', offsetX + 'px');
    gif.style.setProperty('--offset-y', offsetY + 'px');
    
    container.appendChild(gif);
    
    setTimeout(() => gif.remove(), 3500);
}

// Release floating hearts from envelope
function releaseHearts() {
    const container = document.querySelector('body');
    const envelope = document.querySelector('.envelope');
    const envelopeRect = envelope.getBoundingClientRect();
    const envelopeCenterX = envelopeRect.left + envelopeRect.width / 2;
    const envelopeCenterY = envelopeRect.top + envelopeRect.height / 2;
    
    // Delay hearts to come out after flap opens
    setTimeout(() => {
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤️';
            heart.style.left = envelopeCenterX + 'px';
            heart.style.top = envelopeCenterY + 'px';
            
            // Random angle for explosion effect
            const angle = (Math.random() * Math.PI * 2);
            const distance = 50 + Math.random() * 50;
            const offsetX = Math.cos(angle) * distance;
            const offsetY = Math.sin(angle) * distance;
            
            // Set initial explosion position
            heart.style.setProperty('--offset-x', offsetX + 'px');
            heart.style.setProperty('--offset-y', offsetY + 'px');
            
            heart.style.animationDelay = Math.random() * 0.3 + 's';
            container.appendChild(heart);
            
            setTimeout(() => heart.remove(), 3000);
        }
    }, 300);
}

// Show valentine page with image and text
function showValentinePage() {
    const page = document.querySelector('.valentine-page');
    page.classList.add('show');
}

// Handle yes button click
function handleYes() {
    window.location.href = 'correctresponce.html';
}

// Add event listeners
document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.envelope')?.addEventListener('click', openEnvelope);
    document.querySelector('.yes-btn')?.addEventListener('click', handleYes);
    
    // No button escapes when hovering over it
    const noBtn = document.querySelector('.no-btn');
    if (noBtn) {
        noBtn.addEventListener('mouseover', () => {
            const noBtnRec = noBtn.getBoundingClientRect();
            const maxX = window.innerWidth - noBtnRec.width;
            const maxY = window.innerHeight - noBtnRec.height;

            const randomX = Math.floor(Math.random() * maxX);
            const randomY = Math.floor(Math.random() * maxY);

            noBtn.style.position = 'absolute';
            noBtn.style.left = randomX + 'px';
            noBtn.style.top = randomY + 'px';
        });
    }
});

// Removed redirection to home.html