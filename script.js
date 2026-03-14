let currentPage = 1;
const totalPages = 8;

// Show first page initially
document.getElementById(`page${currentPage}`).classList.add('active');

function nextPage() {
    // Hide current page
    document.getElementById(`page${currentPage}`).classList.remove('active');

    // Increment page
    currentPage++;
    if(currentPage > totalPages) currentPage = totalPages;

    // Show next page
    const page = document.getElementById(`page${currentPage}`);
    page.classList.add('active');

    // Different animations per page
    switch(currentPage) {
        case 1:
            createFloatingHearts(5, 'soft');
            break;
        case 2:
            createConfetti();
            createFloatingHearts(10, 'bright');
            break;
        case 3:
            createFloatingHearts(8, 'soft');
            break;
        case 4:
            createSparkles(20);
            break;
        case 5:
            createFloatingHearts(12, 'bounce');
            break;
        case 6:
            fadeInImages();
            break;
        case 7:
            slideInText();
            break;
        case 8:
            createConfetti();
            createFloatingHearts(15, 'bright');
            break;
        default:
            break;
    }
}

// Floating hearts function
function createFloatingHearts(count=10, type='soft') {
    for(let i=0; i<count; i++){
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * window.innerWidth + 'px';
        
        if(type === 'bounce'){
            heart.style.animation = `floatHeart 3s ease-in-out infinite alternate`;
        } else {
            heart.style.animationDuration = 3 + Math.random()*2 + 's';
        }
        
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 4000);
    }
}

// Confetti function
function createConfetti() {
    for(let i=0;i<30;i++){
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = `hsl(${Math.random()*360}, 100%, 50%)`;
        confetti.style.left = Math.random()*window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.opacity = 0.9;
        confetti.style.zIndex = 9999;
        confetti.style.borderRadius = '50%';
        confetti.style.animation = `dropConfetti ${2+Math.random()*3}s linear forwards`;
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 5000);
    }
}

// Sparkles animation (for Weeks page)
function createSparkles(count=20){
    for(let i=0;i<count;i++){
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.width = '8px';
        sparkle.style.height = '8px';
        sparkle.style.backgroundColor = 'yellow';
        sparkle.style.borderRadius = '50%';
        sparkle.style.left = Math.random()*window.innerWidth + 'px';
        sparkle.style.top = Math.random()*window.innerHeight + 'px';
        sparkle.style.opacity = 0.8;
        sparkle.style.zIndex = 9999;
        sparkle.style.animation = `sparkle 2s ease-in-out forwards`;
        document.body.appendChild(sparkle);
        setTimeout(()=> sparkle.remove(), 2000);
    }
}

// Fade in memories images
function fadeInImages(){
    const images = document.querySelectorAll('#page6 img');
    images.forEach((img, index) => {
        setTimeout(()=> img.style.opacity = 1, index*500);
    });
}

// Slide in long messages
function slideInText(){
    const text = document.querySelector('#page7 p');
    text.style.transform = 'translateX(-100%)';
    text.style.opacity = 0;
    setTimeout(()=>{
        text.style.transition = 'all 1.5s ease-in-out';
        text.style.transform = 'translateX(0)';
        text.style.opacity = 1;
    }, 200);
}

// Add Confetti keyframes
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
@keyframes dropConfetti {
  0% { transform: translateY(0);}
  100% { transform: translateY(600px);}
}
`, styleSheet.cssRules.length);

// Sparkle keyframes
styleSheet.insertRule(`
@keyframes sparkle {
    0% {opacity: 0; transform: scale(0);}
    50% {opacity: 1; transform: scale(1);}
    100% {opacity: 0; transform: scale(0);}
}
`, styleSheet.cssRules.length);
