// ==================== WHEEL OF FATE SYSTEM ====================

class WheelOfFate {
    constructor() {
        this.canvas = document.getElementById('wheelCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.rotation = 0;
        this.isSpinning = false;
        this.currentEffect = null;
        
        // Define wheel sectors
        this.sectors = [
            { name: 'Sharp Aim', color: '#00ff88', effect: 'sharpAim', angle: 0 },
            { name: 'Windy Market', color: '#00ffff', effect: 'windyMarket', angle: 60 },
            { name: 'Rubber Darts', color: '#ff007f', effect: 'rubberDarts', angle: 120 },
            { name: 'Chicken Stampede', color: '#ffd700', effect: 'chickenStampede', angle: 180 },
            { name: 'Firecracker Mode', color: '#ff6b00', effect: 'firecrackerMode', angle: 240 },
            { name: 'Double Round', color: '#ff00ff', effect: 'doubleRound', angle: 300 }
        ];
        
        this.draw();
    }
    
    draw() {
        const width = this.canvas.width;
        const height = this.canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = 100;
        
        // Clear canvas
        this.ctx.clearRect(0, 0, width, height);
        
        // Save context state
        this.ctx.save();
        
        // Apply rotation
        this.ctx.translate(centerX, centerY);
        this.ctx.rotate((this.rotation * Math.PI) / 180);
        this.ctx.translate(-centerX, -centerY);
        
        // Draw sectors
        this.sectors.forEach((sector, index) => {
            const startAngle = (sector.angle * Math.PI) / 180;
            const endAngle = ((sector.angle + 60) * Math.PI) / 180;
            
            // Draw sector
            this.ctx.beginPath();
            this.ctx.moveTo(centerX, centerY);
            this.ctx.arc(centerX, centerY, radius, startAngle, endAngle);
            this.ctx.lineTo(centerX, centerY);
            this.ctx.fillStyle = sector.color;
            this.ctx.fill();
            this.ctx.strokeStyle = '#1a1a2e';
            this.ctx.lineWidth = 3;
            this.ctx.stroke();
            
            // Draw text
            const textAngle = startAngle + (60 * Math.PI) / 360;
            const textX = centerX + Math.cos(textAngle) * 65;
            const textY = centerY + Math.sin(textAngle) * 65;
            
            this.ctx.save();
            this.ctx.translate(textX, textY);
            this.ctx.rotate(textAngle + Math.PI / 2);
            this.ctx.fillStyle = '#1a1a2e';
            this.ctx.font = 'bold 11px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(sector.name, 0, 0);
            this.ctx.restore();
        });
        
        // Draw center circle
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, 15, 0, Math.PI * 2);
        this.ctx.fillStyle = '#ffd700';
        this.ctx.fill();
        this.ctx.strokeStyle = '#ff007f';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        
        // Draw pointer
        this.ctx.beginPath();
        this.ctx.moveTo(centerX, centerY - 110);
        this.ctx.lineTo(centerX - 8, centerY - 95);
        this.ctx.lineTo(centerX + 8, centerY - 95);
        this.ctx.closePath();
        this.ctx.fillStyle = '#ff007f';
        this.ctx.fill();
        
        this.ctx.restore();
    }
    
    spin() {
        if (this.isSpinning) return false;
        
        this.isSpinning = true;
        const spinDuration = 2200; // quicker spin
        const startRotation = this.rotation;
        const randomSpins = 900 + Math.random() * 360; // ~2.5-3.5 full rotations
        const endRotation = startRotation + randomSpins;
        const startTime = Date.now();
        
        const animateSpin = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / spinDuration, 1);
            
            // Easing function for smooth deceleration
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            
            this.rotation = startRotation + randomSpins * easeProgress;
            this.draw();
            
            if (progress < 1) {
                requestAnimationFrame(animateSpin);
            } else {
                this.isSpinning = false;
                this.determineEffect();
            }
        };
        
        animateSpin();
        return true;
    }
    
    determineEffect() {
        // Normalize rotation to 0-360
        const normalizedRotation = ((360 - (this.rotation % 360)) + 30) % 360;
        
        // Find which sector the pointer is pointing at
        let selectedSector = null;
        for (let i = 0; i < this.sectors.length; i++) {
            const sector = this.sectors[i];
            const nextSector = this.sectors[(i + 1) % this.sectors.length];
            const nextAngle = nextSector.angle;
            
            if (normalizedRotation >= sector.angle && normalizedRotation < nextAngle) {
                selectedSector = sector;
                break;
            }
        }
        
        // Handle wrap-around case
        if (!selectedSector) {
            selectedSector = this.sectors[this.sectors.length - 1];
        }
        
        this.currentEffect = selectedSector.effect;
        this.currentEffectName = selectedSector.name;
        
        // Display effect
        document.getElementById('wheelEffect').textContent = `??? ${selectedSector.name}!`;
        document.getElementById('wheelEffect').style.color = selectedSector.color;
        
        return selectedSector;
    }
    
    getEffect() {
        return this.currentEffect;
    }
    
    getEffectName() {
        return this.currentEffectName;
    }
}

