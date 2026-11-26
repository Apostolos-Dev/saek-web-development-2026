let remaining = 10;
let timerId = null;

const countDisplay = document.getElementById("countDisplay");
const statusText = document.getElementById("statusText");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

function step() {
    remaining = remaining - 1;
    countDisplay.textContent = remaining;

    if (remaining === 0) {
        clearInterval(timerId);
        timerId = null;
        statusText.textContent = "Ο χρόνος έληξε!";
        statusText.style.color = "#b71c1c";
        countDisplay.style.color = "#b71c1c";
        countDisplay.style.backgroundColor = "#fdecea";
    }
}

function startCountdown() {
    // Αν τρέχει ήδη ή έχει μηδενίσει, δεν ξεκινάμε δεύτερο timer
    if (timerId !== null || remaining === 0) {
        return;
    }

    statusText.textContent = "Η μέτρηση βρίσκεται σε εξέλιξη...";
    statusText.style.color = "#174b8a";
    timerId = setInterval(step, 1000);
}

function pauseCountdown() {
    if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
        statusText.textContent = "Παύση.";
        statusText.style.color = "#e65100";
    }
}

function resetCountdown() {
    clearInterval(timerId);
    timerId = null;
    remaining = 10;
    countDisplay.textContent = remaining;
    countDisplay.style.color = "#174b8a";
    countDisplay.style.backgroundColor = "#eaf2ff";
    statusText.textContent = "Έτοιμο για εκκίνηση.";
    statusText.style.color = "#555555";
}

startBtn.addEventListener("click", startCountdown);
pauseBtn.addEventListener("click", pauseCountdown);
resetBtn.addEventListener("click", resetCountdown);
