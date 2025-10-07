// DOM elements
const timeDisplay = document.getElementById('time-display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const focusBtn = document.getElementById('focus-btn');
const shortBreakBtn = document.getElementById('short-break-btn');
const longBreakBtn = document.getElementById('long-break-btn');
const modeButtons = document.querySelectorAll('.timer-modes button');

// Timer variables (in seconds)
const TIMES = {
    'focus': 25 * 60,
    'short': 5 * 60,
    'long': 15 * 60
};

let currentMode = 'focus';
let timeRemaining = TIMES[currentMode];
let timerInterval = null;
let isPaused = true;

// Utility function to format seconds into MM:SS
function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Function to update the time display
function updateDisplay() {
    timeDisplay.textContent = formatTime(timeRemaining);
}

// Function to handle the countdown
function countdown() {
    if (timeRemaining <= 0) {
        clearInterval(timerInterval);
        alert(`${currentMode.charAt(0).toUpperCase() + currentMode.slice(1)} finished!`);
        isPaused = true;
        
        // Auto-switch mode (optional: you might want to switch to a break after focus)
        // For simplicity, this example just stops.
        
        // Show/hide buttons
        startBtn.style.display = 'block';
        pauseBtn.style.display = 'none';
        return;
    }
    
    if (!isPaused) {
        timeRemaining--;
        updateDisplay();
    }
}

// Function to switch between timer modes
function switchMode(newMode) {
    // Clear any active timer
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // Update state
    currentMode = newMode;
    timeRemaining = TIMES[currentMode];
    isPaused = true;
    timerInterval = null;
    
    // Update display and buttons
    updateDisplay();
    startBtn.style.display = 'block';
    pauseBtn.style.display = 'none';

    // Update active button style
    modeButtons.forEach(btn => btn.classList.remove('active'));
    document.getElementById(`${newMode}-btn`).classList.add('active');
}

// Event Listeners for control buttons
startBtn.addEventListener('click', () => {
    if (isPaused) {
        isPaused = false;
        startBtn.style.display = 'none';
        pauseBtn.style.display = 'block';
        
        if (!timerInterval) {
            timerInterval = setInterval(countdown, 1000);
        }
    }
});

pauseBtn.addEventListener('click', () => {
    isPaused = true;
    startBtn.style.display = 'block';
    pauseBtn.style.display = 'none';
    // The setInterval continues to run, but the countdown logic is paused by 'isPaused' flag.
    // An alternative is to clearInterval(timerInterval) here, but keeping it running allows easy resume.
});

resetBtn.addEventListener('click', () => {
    switchMode(currentMode);
});

// Event Listeners for mode buttons
focusBtn.addEventListener('click', () => switchMode('focus'));
shortBreakBtn.addEventListener('click', () => switchMode('short'));
longBreakBtn.addEventListener('click', () => switchMode('long'));

// Initial call to set up the display
updateDisplay();