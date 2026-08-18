// Navigation function
function nextPage(pageNumber) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    const targetPage = document.getElementById('page' + pageNumber);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// Letter Reveal Logic
function revealLetter() {
    const envelope = document.querySelector('.envelope-wrapper');
    const letter = document.getElementById('letter-content');
    
    if (envelope && letter) {
        envelope.style.display = 'none';
        letter.style.display = 'block';
    }
}

// Surprise Box Open & Confetti Logic
function openSurprise() {
    const giftBox = document.getElementById('gift-box');
    const finalSurprise = document.getElementById('final-surprise');
    
    if (giftBox && finalSurprise) {
        giftBox.style.display = 'none';
        finalSurprise.style.display = 'block';
        
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 150,
                spread: 80,
                origin: { y: 0.6 }
            });
        }
    }
}