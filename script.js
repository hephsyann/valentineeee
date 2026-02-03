const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const mainCard = document.getElementById('main-card');
const successCard = document.getElementById('success-card');
const heartsContainer = document.getElementById('hearts-container');

// Move No button randomly within the viewport
function moveButton() {
    const margin = 20;
    const maxX = window.innerWidth - noBtn.offsetWidth - margin;
    const maxY = window.innerHeight - noBtn.offsetHeight - margin;

    // Ensure the button jumps to a new random location within the visible screen
    const newX = Math.floor(Math.random() * maxX);
    const newY = Math.floor(Math.random() * maxY);

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
    noBtn.style.zIndex = '100';
}

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Stop the touch from clicking the button
    moveButton();
});
noBtn.addEventListener('mousedown', moveButton); // Also move on click attempt

// Yes button action
yesBtn.addEventListener('click', async () => {
    // Call backend to record the "Yes"
    // Note: When deployed, localhost will not work. 
    // You would need to replace this with your actual backend URL (e.g., on Render or Vercel)
    const backendUrl = window.location.hostname === 'localhost'
        ? 'http://localhost:8000/yes'
        : '/api/yes'; // This is for serverless setups like Vercel

    try {
        await fetch(backendUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });
    } catch (error) {
        console.error('Error recording response:', error);
    }

    mainCard.classList.add('hidden');
    setTimeout(() => {
        mainCard.style.display = 'none';
        successCard.classList.remove('hidden');
        successCard.style.display = 'block';
        createCelebration();
    }, 300);
});

// Heart animation
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300);

function createCelebration() {
    for (let i = 0; i < 50; i++) {
        setTimeout(createHeart, i * 50);
    }
}
