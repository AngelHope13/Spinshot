// ==================== UI MANAGEMENT ====================

class UIManager {
    constructor() {
        this.updateIntervals = [];
    }
    
    updateScore(score) {
        document.getElementById('score').textContent = score;
    }
    
    updateRound(round) {
        document.getElementById('round').textContent = round;
    }
    
    updateCombo(combo) {
        document.getElementById('combo').textContent = combo + 'x';
    }
    
    updateDarts(count) {
        document.getElementById('dartCount').textContent = count;
    }
    
    updateActiveEffect(effectName) {
        document.getElementById('activeEffect').textContent = effectName || 'None';
    }
    
    showGameScreen() {
        this.switchScreen('gameScreen');
    }
    
    showEndScreen() {
        this.switchScreen('endScreen');
    }
    
    showStartScreen() {
        this.switchScreen('startScreen');
    }
    
    switchScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }
    
    displayFinalStats(score, round, combo) {
        document.getElementById('finalScore').textContent = score;
        document.getElementById('finalRound').textContent = round;
        document.getElementById('finalCombo').textContent = combo + 'x';
    }
    
    showWheelEffect(effectName, color) {
        const element = document.getElementById('wheelEffect');
        element.textContent = `✨ ${effectName}!`;
        element.style.color = color;
    }
    
    enableSpinButton() {
        document.getElementById('spinBtn').disabled = false;
    }
    
    disableSpinButton() {
        document.getElementById('spinBtn').disabled = true;
    }
    
    destroy() {
        this.updateIntervals.forEach(id => clearInterval(id));
    }
}

// Instantiate UI Manager
const uiManager = new UIManager();
