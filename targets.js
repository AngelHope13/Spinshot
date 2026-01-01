// ==================== TARGET CLASSES ====================

class Target {
    constructor(x, y, type, canvasWidth = 800, canvasHeight = 400) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.baseScore = 100;
        this.width = 40;
        this.height = 40;
        this.hit = false;
        this.hitTime = 0;
        this.vx = 0;
        this.vy = 0;
        this.rotation = 0;
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
    }
    
    update() {
        if (this.hit) {
            this.hitTime++;
            if (this.hitTime > 30) {
                return false; // Remove from game
            }
        }
        return true;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        
        if (this.hit) {
            // Flash effect
            const alpha = Math.max(0, 1 - this.hitTime / 30);
            ctx.globalAlpha = alpha;
            ctx.fillStyle = '#00ff88';
            ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
        }
        
        ctx.restore();
    }
    
    isHitBy(dart) {
        const dx = dart.x - this.x;
        const dy = dart.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < this.width / 2 + 10;
    }
    
    markHit() {
        this.hit = true;
        this.hitTime = 0;
    }
}

class Chicken extends Target {
    constructor(x, y, canvasWidth = 800, canvasHeight = 400) {
        super(x, y, 'chicken', canvasWidth, canvasHeight);
        this.baseScore = 50;
        this.width = 35;
        this.height = 35;
        this.zigzagPhase = 0;
        this.vx = 3 + Math.random() * 2;
        this.vy = (Math.random() - 0.5) * 4;
    }
    
    update() {
        if (!super.update()) return false;
        
        // Zig-zag movement
        this.zigzagPhase += 0.1;
        this.x += this.vx;
        this.y += Math.sin(this.zigzagPhase) * 2;
        this.rotation += 0.1;
        
        // Bounce off walls
        if (this.x < 0 || this.x > this.canvasWidth) {
            this.vx *= -1;
            this.x = Math.max(20, Math.min(this.canvasWidth - 20, this.x));
        }
        if (this.y < 0 || this.y > this.canvasHeight) {
            this.vy *= -1;
            this.y = Math.max(20, Math.min(this.canvasHeight - 20, this.y));
        }
        
        return true;
    }
    
    draw(ctx) {
        if (this.hit) {
            super.draw(ctx);
            return;
        }
        
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        
        // Draw chicken emoji approximation
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.fill();
        
        // Eyes
        ctx.fillStyle = '#000';
        ctx.fillRect(-7, -5, 4, 4);
        ctx.fillRect(3, -5, 4, 4);
        
        // Beak
        ctx.fillStyle = '#FF6B00';
        ctx.beginPath();
        ctx.moveTo(8, -2);
        ctx.lineTo(12, -2);
        ctx.lineTo(10, 2);
        ctx.closePath();
        ctx.fill();
        
        ctx.restore();
    }
}

class Pig extends Target {
    constructor(x, y, canvasWidth = 800, canvasHeight = 400) {
        super(x, y, 'pig', canvasWidth, canvasHeight);
        this.baseScore = 150;
        this.width = 50;
        this.height = 45;
        this.vx = 1.5 + Math.random() * 1;
        this.vy = (Math.random() - 0.5) * 1.5;
    }
    
    update() {
        if (!super.update()) return false;
        
        // Slow, steady movement
        this.x += this.vx;
        this.y += this.vy;
        
        // Bounce off walls
        if (this.x < 25 || this.x > this.canvasWidth - 25) {
            this.vx *= -1;
            this.x = Math.max(25, Math.min(this.canvasWidth - 25, this.x));
        }
        if (this.y < 20 || this.y > this.canvasHeight - 20) {
            this.vy *= -1;
            this.y = Math.max(20, Math.min(this.canvasHeight - 20, this.y));
        }
        
        return true;
    }
    
    draw(ctx) {
        if (this.hit) {
            super.draw(ctx);
            return;
        }
        
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // Draw pig body
        ctx.fillStyle = '#FF69B4';
        ctx.beginPath();
        ctx.ellipse(0, 0, 20, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Head
        ctx.beginPath();
        ctx.arc(-15, -5, 12, 0, Math.PI * 2);
        ctx.fill();
        
        // Snout
        ctx.fillStyle = '#FF85C1';
        ctx.beginPath();
        ctx.arc(-20, -3, 6, 0, Math.PI * 2);
        ctx.fill();
        
        // Snout holes
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(-22, -4, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(-22, -2, 1.5, 0, Math.PI * 2);
        ctx.fill();
        
        // Eyes
        ctx.beginPath();
        ctx.arc(-18, -8, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(-18, -2, 2, 0, Math.PI * 2);
        ctx.fill();
        
        // Ears
        ctx.fillStyle = '#FF69B4';
        ctx.beginPath();
        ctx.ellipse(-12, -15, 5, 8, -Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(-8, -15, 5, 8, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
}

class LuckyCat extends Target {
    constructor(x, y, canvasWidth = 800, canvasHeight = 400) {
        super(x, y, 'luckycat', canvasWidth, canvasHeight);
        this.baseScore = 200;
        this.width = 45;
        this.height = 45;
        this.teleportCountdown = 60 + Math.random() * 60;
        this.pawWave = 0;
    }
    
    update() {
        if (!super.update()) return false;
        
        this.teleportCountdown--;
        this.pawWave += 0.15;
        
        if (this.teleportCountdown <= 0) {
            // Teleport to random location
            this.x = this.canvasWidth * 0.15 + Math.random() * this.canvasWidth * 0.7;
            this.y = this.canvasHeight * 0.15 + Math.random() * this.canvasHeight * 0.7;
            this.teleportCountdown = 80 + Math.random() * 80;
        }
        
        return true;
    }
    
    draw(ctx) {
        if (this.hit) {
            super.draw(ctx);
            return;
        }
        
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // Draw lucky cat body
        ctx.fillStyle = '#FFD700';
        
        // Head
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
        
        // Eyes
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(-8, -5, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(8, -5, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Smile
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI);
        ctx.stroke();
        
        // Ears
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.ellipse(-12, -15, 6, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(12, -15, 6, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Waving paw
        ctx.fillStyle = '#FFD700';
        const pawY = -8 + Math.sin(this.pawWave) * 5;
        ctx.save();
        ctx.translate(15, pawY);
        ctx.rotate(Math.sin(this.pawWave) * 0.5);
        ctx.fillRect(0, 0, 8, 12);
        ctx.restore();
        
        // Bell
        ctx.fillStyle = '#FF6B00';
        ctx.beginPath();
        ctx.arc(0, 12, 4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
}

class MilkTeaCup extends Target {
    constructor(x, y, canvasWidth = 800, canvasHeight = 400) {
        super(x, y, 'milktea', canvasWidth, canvasHeight);
        this.baseScore = 120;
        this.width = 40;
        this.height = 45;
        this.vx = 2 + Math.random() * 1.5;
        this.vy = (Math.random() - 0.5) * 2;
        this.tiltAngle = 0;
        this.spinSpeed = Math.random() * 0.1 + 0.05;
    }
    
    update() {
        if (!super.update()) return false;
        
        // Movement with tilt
        this.x += this.vx;
        this.y += this.vy;
        this.tiltAngle += this.spinSpeed;
        
        // Bounce off walls
        if (this.x < 20 || this.x > this.canvasWidth - 20) {
            this.vx *= -1;
            this.x = Math.max(20, Math.min(this.canvasWidth - 20, this.x));
        }
        if (this.y < 20 || this.y > this.canvasHeight - 20) {
            this.vy *= -1;
            this.y = Math.max(20, Math.min(this.canvasHeight - 20, this.y));
        }
        
        return true;
    }
    
    draw(ctx) {
        if (this.hit) {
            super.draw(ctx);
            return;
        }
        
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.tiltAngle);
        
        // Cup body
        ctx.fillStyle = '#8B4513';
        ctx.beginPath();
        ctx.moveTo(-15, -15);
        ctx.lineTo(-10, 15);
        ctx.lineTo(10, 15);
        ctx.lineTo(15, -15);
        ctx.closePath();
        ctx.fill();
        
        // Cup rim
        ctx.fillStyle = '#D2B48C';
        ctx.fillRect(-16, -18, 32, 4);
        
        // Milk tea liquid
        ctx.fillStyle = '#D2691E';
        ctx.beginPath();
        ctx.moveTo(-12, -12);
        ctx.lineTo(-8, 12);
        ctx.lineTo(8, 12);
        ctx.lineTo(12, -12);
        ctx.closePath();
        ctx.fill();
        
        // Straw
        ctx.strokeStyle = '#00FF00';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(5, -18);
        ctx.lineTo(5, 16);
        ctx.stroke();
        
        // Handle
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(15, 0, 8, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
        
        ctx.restore();
    }
}

// Function to create random targets
function createRandomTarget(canvasWidth = 800, canvasHeight = 400) {
    const x = canvasWidth * 0.15 + Math.random() * canvasWidth * 0.7;
    const y = canvasHeight * 0.15 + Math.random() * canvasHeight * 0.7;
    const targetTypes = [Chicken, Pig, LuckyCat, MilkTeaCup];
    const RandomType = targetTypes[Math.floor(Math.random() * targetTypes.length)];
    return new RandomType(x, y, canvasWidth, canvasHeight);
}
