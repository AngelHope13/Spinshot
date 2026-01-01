# SpinShot: Developer Guide

## Project Architecture

The game is built with a modular architecture using vanilla JavaScript and HTML5 Canvas.

### Core Modules

#### `index.html`
- Main entry point with semantic HTML structure
- Three screens: Start, Game, End
- Canvas elements for wheel and game area
- UI elements for score, round, combo tracking

#### `style.css`
- Neon-themed styling with gradients and glows
- Responsive design with media queries
- Smooth transitions and animations
- Color scheme: Cyan (#00ffff), Magenta (#ff007f), Gold (#ffd700), Dark Blue backgrounds

#### `game.js` - Main Game Controller
**Key Classes:**
- `Game` - Master controller handling game state, rounds, and logic
- `Dart` - Projectile class with physics and collision detection

**Main Methods:**
- `startGame()` - Initiates gameplay
- `spinWheel()` - Triggers wheel spin
- `applyWheelEffect()` - Applies selected effect to gameplay
- `throwDart(event)` - Creates dart on mouse click
- `checkCollisions()` - Hit detection
- `handleHit(dart, target)` - Scoring and combo logic
- `endRound()` - Prepares next round
- `gameOver()` - Ends game session

#### `wheel.js` - Wheel of Fate System
**Key Class:**
- `WheelOfFate` - Manages wheel rendering and effect selection

**Features:**
- 6 sectors with different effects
- Smooth rotation animation with deceleration easing
- Pointer indicator to show selected effect
- Color-coded sectors for visual clarity

**Effect List:**
```
0°   - Sharp Aim (Cyan)
60°  - Windy Market (Cyan)
120° - Rubber Darts (Magenta)
180° - Chicken Stampede (Gold)
240° - Firecracker Mode (Orange)
300° - Double Round (Magenta)
```

#### `targets.js` - Target Classes
**Base Class:**
- `Target` - Abstract base with shared methods

**Subclasses:**
- `Chicken` - Zig-zag movement, 50 pts
- `Pig` - Slow steady movement, 150 pts
- `LuckyCat` - Random teleporting, 200 pts
- `MilkTeaCup` - Tilting spin movement, 120 pts

**Key Methods:**
- `update()` - Update position and state
- `draw(ctx)` - Render target
- `isHitBy(dart)` - Collision detection
- `markHit()` - Handle hit state

#### `ui.js` - UI Manager
**Key Class:**
- `UIManager` - Centralized UI control

**Responsibilities:**
- Screen transitions
- Score/round/combo updates
- Button state management
- Effect display

## Game States

```
idle         → Start screen
spinning     → Waiting to spin wheel
waitingForEffect → Wheel spinning (4s)
throwing     → Active dart throwing phase
roundEnd     → Between rounds
gameOver     → Final screen
```

## Scoring System

### Base Scores by Target
- Chicken: 50 points
- Milk Tea: 120 points
- Pig: 150 points
- Lucky Cat: 200 points

### Multipliers
1. **Sharp Aim Effect**: 1.3x
2. **Combo**: 1.0 + (0.1 × combo_count)
3. **Double Round**: 2.0x
4. **Firecracker Explosion**: 0.5x (nearby targets)

### Final Score Calculation
```javascript
let points = baseScore;
if (sharpAim) points *= 1.3;
if (doubleRound) points *= 2;
points *= (1 + combo * 0.1);
```

## How to Extend

### Adding New Wheel Effects

1. Add to wheel sectors in `wheel.js`:
```javascript
{ name: 'New Effect', color: '#00ff00', effect: 'newEffect', angle: 360 }
```

2. Add handler in `game.js` `applyWheelEffect()`:
```javascript
case 'newEffect':
    this.effectModifiers.newProperty = true;
    break;
```

3. Use in `handleHit()` or `throwDart()`:
```javascript
if (this.effectModifiers.newProperty) {
    // Apply effect logic
}
```

### Adding New Target Types

1. Create class in `targets.js`:
```javascript
class NewTarget extends Target {
    constructor(x, y, canvasWidth, canvasHeight) {
        super(x, y, 'newtarget', canvasWidth, canvasHeight);
        this.baseScore = 175;
        // ... custom properties
    }
    
    update() {
        if (!super.update()) return false;
        // Custom movement logic
        return true;
    }
    
    draw(ctx) {
        // Custom drawing logic
    }
}
```

2. Add to `createRandomTarget()`:
```javascript
const targetTypes = [Chicken, Pig, LuckyCat, MilkTeaCup, NewTarget];
```

### Adding Sound Effects

Use Howler.js library:
```javascript
// In index.html
<script src="https://cdnjs.cloudflare.com/ajax/libs/howler/2.2.3/howler.min.js"></script>

// In game.js
const hitSound = new Howl({
    src: ['assets/sounds/hit.mp3']
});

// When hit occurs
hitSound.play();
```

### Adding Particle Effects

Create particle system for explosions:
```javascript
class Particle {
    constructor(x, y, vx, vy) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.lifetime = 30;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.lifetime--;
        return this.lifetime > 0;
    }
    
    draw(ctx) {
        // Draw particle
    }
}
```

## Performance Optimization

### Current Optimizations
- Canvas reuse (clear per frame)
- Object pooling for targets/darts
- Efficient collision detection (early exit)
- No DOM manipulation during gameplay

### Future Optimizations
- Use OffscreenCanvas for multi-threaded rendering
- Implement spatial partitioning for collision detection
- Cache target graphics as image data
- Use WebGL renderer for better performance

## Debugging Tips

### Enable Debug Mode
Add to `game.js`:
```javascript
const DEBUG = true;

// In drawGameArea()
if (DEBUG) {
    this.ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
    for (let target of this.targets) {
        this.ctx.fillRect(
            target.x - target.width/2, 
            target.y - target.height/2, 
            target.width, 
            target.height
        );
    }
}
```

### Log Game State
```javascript
console.log({
    score: this.score,
    combo: this.combo,
    dartsLeft: this.dartsLeft,
    effect: this.activeEffect,
    targetCount: this.targets.length,
    dartCount: this.darts.length
});
```

## Browser DevTools Tips

1. **Performance**: Record timeline during gameplay
2. **Console**: Set breakpoints in event handlers
3. **Network**: Check asset loading
4. **Canvas**: Use Chrome DevTools Canvas Debugger

## Testing Methodology

1. **Unit Tests**: Test individual classes (Chicken movement, scoring)
2. **Integration Tests**: Test wheel + effect + scoring together
3. **Gameplay Tests**: Full game sessions
4. **Performance Tests**: Frame rate monitoring
5. **Accessibility Tests**: Keyboard/screen reader support

## Known Limitations

1. No sound effects (waiting for Howler.js integration)
2. No leaderboard (would need backend)
3. No touch/gesture support (mobile flick)
4. Limited to 5 rounds (could be customized)
5. No difficulty levels (could scale spawn rates, speeds)

## Future Roadmap

- [ ] Sound and music system
- [ ] Leaderboard with local storage
- [ ] Mobile touch controls
- [ ] Character selection/cosmetics
- [ ] Power-ups and special items
- [ ] Boss battles
- [ ] Daily challenges
- [ ] Accessibility features (colorblind mode)
- [ ] Settings/preferences menu
- [ ] Tutorial/help system

## Resources

- **Canvas API**: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API
- **Howler.js**: https://howlerjs.com/
- **GSAP**: https://greensock.com/gsap/
- **Web Game Development**: https://gamedev.stackexchange.com/

## License

Created for educational and entertainment purposes.

## Credits

**Design**: Night Market arcade game concept  
**Theme**: Philippine peryahan + Taiwanese night markets  
**Developer**: [Your Name]  
**Date**: December 2025
