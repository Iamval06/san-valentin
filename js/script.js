function createHearts() {
    const hearts = document.querySelector('.hearts');
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    hearts.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

setInterval(createHearts, 300);
 let yesScale = 1;
let noScale = 1;

function moveButton(button) {

    const currentStep = button.closest('.step');
    const yesButton = currentStep.querySelector('.btn-yes');

    // Aumentar tamaño dramáticamente
    yesScale += 0.4;

    yesButton.style.position = "fixed";
    yesButton.style.left = "50%";
    yesButton.style.top = "50%";
    yesButton.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
    yesButton.style.zIndex = "1000";

    // Hacer pequeño el botón "No"
    noScale -= 0.1;
    if (noScale < 0.2) {
        noScale = 0.2;
    }

    button.style.transform = `scale(${noScale})`;

    // Mover el botón "No"
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    button.style.position = "absolute";
    button.style.left = x + "px";
    button.style.top = y + "px";
}



// Navigation functions
function goToStep2() {
    document.getElementById('step1').classList.remove('active');
    document.getElementById('step2').classList.add('active');
    triggerConfetti();
}

function goToStep3() {
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.add('active');
    triggerConfetti();
}

function finalStep() {
    document.getElementById('step3').classList.remove('active');
    document.querySelector('.final-message').style.display = 'block';
    document.querySelector('.facebook-btn').style.display = 'inline-block';
    triggerConfetti();
    
    // Additional confetti for the final celebration
    setTimeout(() => triggerConfetti(), 500);
    setTimeout(() => triggerConfetti(), 1000);
    setTimeout(() => triggerConfetti(), 1500);
}

function triggerConfetti() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}