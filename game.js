// ==================== MAIN GAME LOGIC ====================

class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.wheel = new WheelOfFate();
        
        // Setup canvas size
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
        
        // Game state
        this.state = 'idle'; // idle, spinning, throwing, roundEnd
        this.score = 0;
        this.round = 1;
        this.combo = 0;
        this.maxCombo = 0;
        this.dartsPerRound = 5;
        this.dartsLeft = this.dartsPerRound;
        
        // Targets and darts
        this.targets = [];
        this.darts = [];
        this.activeEffect = null;
        this.effectModifiers = {};
        
        // Initialize game
        this.setupEventListeners();
        this.spawnTargets();
        this.gameLoop();
    }
    
    resizeCanvas() {
        const container = this.canvas.parentElement;
        const width = container.clientWidth;
        const height = container.clientHeight;
        
        this.canvas.width = width;
        this.canvas.height = height;
    }
    
    setupEventListeners() {
        document.getElementById('spinBtn').addEventListener('click', () => this.spinWheel());
        document.getElementById('gameCanvas').addEventListener('click', (e) => this.throwDart(e));
        document.getElementById('startBtn').addEventListener('click', () => this.startGame());
        document.getElementById('restartBtn').addEventListener('click', () => this.restartGame());
    }
    
    startGame() {
        showScreen('gameScreen');
        this.state = 'spinning';
        document.getElementById('spinBtn').disabled = false;
    }
    
    spinWheel() {
        if (this.state !== 'spinning' || this.wheel.isSpinning) return;
        
        document.getElementById('spinBtn').disabled = true;
        
        if (this.wheel.spin()) {
            this.state = 'waitingForEffect';
            
            // Wait for wheel animation to complete
            setTimeout(() => {
                this.applyWheelEffect();
                this.state = 'throwing';
                this.dartsLeft = this.dartsPerRound;
                updateUI();
            }, 4100);
        }
    }
    
    applyWheelEffect() {
        const effect = this.wheel.getEffect();
        const effectName = this.wheel.getEffectName();
        
        this.activeEffect = effect;
        this.effectModifiers = {};
        
        switch (effect) {
            case 'sharpAim':
                this.effectModifiers.accuracy = 1.3;
                break;
            case 'windyMarket':
                this.effectModifiers.windForce = 15;
                break;
            case 'rubberDarts':
                this.effectModifiers.noDamage = true;
                break;
            case 'chickenStampede':
                this.spawnChickenStampede();
                break;
            case 'firecrackerMode':
                this.effectModifiers.explosionDamage = true;
                break;
            case 'doubleRound':
                this.effectModifiers.doubleScore = true;
                break;
        }
        
        document.getElementById('activeEffect').textContent = effectName;
    }
    
    spawnChickenStampede() {
        this.targets = [];
        for (let i = 0; i < 8; i++) {
            const x = this.canvas.width * 0.15 + Math.random() * this.canvas.width * 0.7;
            const y = this.canvas.height * 0.15 + Math.random() * this.canvas.height * 0.7;
            const chicken = new Chicken(x, y, this.canvas.width, this.canvas.height);
            chicken.vx = 4 + Math.random() * 3; // Faster chickens
            this.targets.push(chicken);
        }
    }
    
    spawnTargets() {
        this.targets = [];
        const targetCount = 4 + Math.floor(Math.random() * 3);
        for (let i = 0; i < targetCount; i++) {
            const target = createRandomTarget(this.canvas.width, this.canvas.height);
            this.targets.push(target);
        }
    }
    
    throwDart(event) {
        if (this.state !== 'throwing' || this.dartsLeft <= 0 || this.wheel.isSpinning) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        const dart = new Dart(x, y, this.effectModifiers, this.canvas.width, this.canvas.height);
        this.darts.push(dart);
        this.dartsLeft--;
        
        // Sound effect (would be implemented with Howler.js in future)
        
        if (this.dartsLeft <= 0) {
            this.state = 'roundEnd';
            setTimeout(() => this.endRound(), 450);
        }
        
        updateUI();
    }
    
    endRound() {
        this.round++;
        if (this.round > 5) {
            this.gameOver();
        } else {
            this.state = 'spinning';
            this.combo = 0; // Reset combo for new round
            this.targets = [];
            this.darts = [];
            this.activeEffect = null;
            this.effectModifiers = {};
            this.spawnTargets();
            document.getElementById('spinBtn').disabled = false;
            document.getElementById('activeEffect').textContent = 'None';
            updateUI();
        }
    }
    
    gameOver() {
        this.state = 'gameOver';
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('finalRound').textContent = this.round - 1;
        document.getElementById('finalCombo').textContent = this.maxCombo;
        showScreen('endScreen');
    }
    
    restartGame() {
        this.score = 0;
        this.round = 1;
        this.combo = 0;
        this.maxCombo = 0;
        this.dartsLeft = this.dartsPerRound;
        this.targets = [];
        this.darts = [];
        this.activeEffect = null;
        this.effectModifiers = {};
        this.state = 'idle';
        this.wheel = new WheelOfFate();
        this.spawnTargets();
        updateUI();
        showScreen('startScreen');
    }
    
    gameLoop() {
        // Update
        this.targets = this.targets.filter(target => target.update());
        this.darts = this.darts.filter(dart => dart.update());
        
        // Check collisions
        this.checkCollisions();
        
        // Draw
        this.drawGameArea();
        
        requestAnimationFrame(() => this.gameLoop());
    }
    
    checkCollisions() {
        for (let i = this.darts.length - 1; i >= 0; i--) {
            const dart = this.darts[i];
            
            for (let j = this.targets.length - 1; j >= 0; j--) {
                const target = this.targets[j];
                
                if (!target.hit && dart.isActive && target.isHitBy(dart)) {
                    this.handleHit(dart, target);
                    dart.isActive = false;
                }
            }
        }
    }
    
    handleHit(dart, target) {
        if (this.effectModifiers.noDamage) {
            return; // Rubber darts do no damage
        }
        
        target.markHit();
        
        let points = target.baseScore;
        
        // Apply accuracy bonus
        if (this.effectModifiers.accuracy) {
            points = Math.floor(points * this.effectModifiers.accuracy);
        }
        
        // Apply double score
        if (this.effectModifiers.doubleScore) {
            points *= 2;
        }
        
        // Add combo bonus
        this.combo++;
        if (this.combo > this.maxCombo) {
            this.maxCombo = this.combo;
        }
        points = Math.floor(points * (1 + this.combo * 0.1));
        
        this.score += points;
        
        // Create score popup
        this.createScorePopup(target.x, target.y, points);
        
        // Firecracker explosion effect
        if (this.effectModifiers.explosionDamage) {
            this.createExplosionEffect(target.x, target.y);
        }
    }
    
    createScorePopup(x, y, points) {
        // Simple score popup that fades out
        const popup = {
            x: x,
            y: y,
            points: points,
            lifetime: 60,
            maxLifetime: 60
        };
        
        // Store in a temporary list (in a full implementation, use a separate array)
        if (!this.scorePopups) this.scorePopups = [];
        this.scorePopups.push(popup);
    }
    
    createExplosionEffect(x, y) {
        // Check nearby targets and hit them
        for (let target of this.targets) {
            if (!target.hit) {
                const dx = target.x - x;
                const dy = target.y - y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    target.markHit();
                    let points = Math.floor(target.baseScore * 0.5);
                    this.score += points;
                    this.createScorePopup(target.x, target.y, points);
                }
            }
        }
    }
    
    drawGameArea() {
        // Clear canvas
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw targets
        for (let target of this.targets) {
            target.draw(this.ctx);
        }
        
        // Draw darts
        for (let dart of this.darts) {
            dart.draw(this.ctx);
        }
        
        // Draw score popups
        if (this.scorePopups) {
            this.scorePopups = this.scorePopups.filter(popup => {
                popup.lifetime--;
                
                const alpha = popup.lifetime / popup.maxLifetime;
                this.ctx.globalAlpha = alpha;
                this.ctx.fillStyle = '#ffd700';
                this.ctx.font = 'bold 20px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText(`+${popup.points}`, popup.x, popup.y - popup.lifetime / 2);
                this.ctx.globalAlpha = 1;
                
                return popup.lifetime > 0;
            });
        }
    }
}

// ==================== DART CLASS ====================

class Dart {
    constructor(startX, startY, modifiers = {}, canvasWidth = 800, canvasHeight = 400) {
        this.startX = startX;
        this.startY = startY;
        this.x = startX;
        this.y = startY;
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.targetX = canvasWidth / 2; // Center of canvas
        this.targetY = canvasHeight / 2;
        this.speed = 12;
        this.isActive = true;
        this.lifetime = 0;
        this.maxLifetime = 150;
        this.modifiers = modifiers;
        this.angle = Math.atan2(this.targetY - this.startY, this.targetX - this.startX);
    }
    
    update() {
        if (!this.isActive) {
            this.lifetime++;
            // Fade out
            return this.lifetime < 30;
        }
        
        // Move dart
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        
        // Apply wind if windyMarket is active
        if (this.modifiers.windForce) {
            this.angle += (Math.random() - 0.5) * 0.05;
            this.y += Math.sin(this.lifetime * 0.05) * 1;
        }
        
        // Check bounds
        if (this.x < 0 || this.x > this.canvasWidth || this.y < 0 || this.y > this.canvasHeight) {
            this.isActive = false;
        }
        
        return true;
    }
    
    draw(ctx) {
        if (this.isActive) {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);
            
            // Dart shaft
            ctx.fillStyle = '#ff007f';
            ctx.fillRect(-15, -3, 20, 6);
            
            // Dart tip
            ctx.fillStyle = '#ffd700';
            ctx.beginPath();
            ctx.moveTo(5, -3);
            ctx.lineTo(10, 0);
            ctx.lineTo(5, 3);
            ctx.closePath();
            ctx.fill();
            
            // Dart flights
            ctx.fillStyle = '#00ffff';
            ctx.beginPath();
            ctx.moveTo(-10, -3);
            ctx.lineTo(-12, -7);
            ctx.lineTo(-8, -3);
            ctx.closePath();
            ctx.fill();
            
            ctx.beginPath();
            ctx.moveTo(-10, 3);
            ctx.lineTo(-12, 7);
            ctx.lineTo(-8, 3);
            ctx.closePath();
            ctx.fill();
            
            ctx.restore();
        }
    }
}

// ==================== UI UPDATES ====================

function updateUI() {
    document.getElementById('score').textContent = game.score;
    document.getElementById('round').textContent = game.round;
    document.getElementById('combo').textContent = game.combo + 'x';
    document.getElementById('dartCount').textContent = game.dartsLeft;
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// ==================== INITIALIZE GAME ====================

let game;

document.addEventListener('DOMContentLoaded', () => {
    game = new Game();
    showScreen('startScreen');
});

