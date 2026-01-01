# SpinShot: Game Testing Checklist

## Core Functionality Tests

### Game Initialization
- [ ] Game starts at title screen with story text
- [ ] "Start Game" button transitions to game screen
- [ ] Game canvas is properly sized and visible
- [ ] All UI elements display correctly

### Wheel System
- [ ] Spin button is clickable
- [ ] Wheel rotates smoothly for ~4 seconds
- [ ] Wheel stops and selects effect properly
- [ ] Effect name displays in "Active Effect" section
- [ ] Wheel colors are vibrant and visible

### Target Spawning & Movement
- [ ] Targets spawn at game start
- [ ] **Chicken** moves with zig-zag pattern
- [ ] **Pig** moves slowly and steadily
- [ ] **Lucky Cat** teleports randomly
- [ ] **Milk Tea Cup** tilts and changes direction
- [ ] All targets bounce off canvas edges
- [ ] Targets are proportional to canvas size

### Dart Throwing Mechanics
- [ ] Dart counter shows correct number (starts at 5)
- [ ] Clicking canvas fires a dart
- [ ] Dart moves smoothly toward center
- [ ] Dart counter decreases with each throw
- [ ] Darts disappear when hitting target or going off-screen
- [ ] Can't throw more darts after round ends

### Hit Detection & Scoring
- [ ] Darts hit targets within collision radius
- [ ] Target shows hit effect (flashes/fades)
- [ ] Score increases on hit
- [ ] **Chicken** awards 50 points
- [ ] **Pig** awards 150 points
- [ ] **Lucky Cat** awards 200 points
- [ ] **Milk Tea Cup** awards 120 points
- [ ] Score popups appear above hit targets

### Combo System
- [ ] Combo increments with consecutive hits
- [ ] Combo multiplier increases score by 10% per hit
- [ ] Combo resets at start of new round
- [ ] Max combo is tracked and displayed at end

### Wheel Effects Testing

#### Sharp Aim (1.3x multiplier)
- [ ] Scores are increased by 30%
- [ ] Accuracy visual indicator shows

#### Windy Market
- [ ] Darts wobble/drift during flight
- [ ] Wind force affects dart trajectory
- [ ] Harder to hit targets accurately

#### Rubber Darts
- [ ] Darts pass through targets without scoring
- [ ] Targets don't react when hit
- [ ] No combo increase on "hits"

#### Chicken Stampede
- [ ] Only chickens spawn (8 of them)
- [ ] Chickens are faster than normal
- [ ] Fast-paced, challenging round

#### Firecracker Mode
- [ ] Hit target causes explosion effect
- [ ] Nearby targets take damage (50% score)
- [ ] Multiple targets can be hit from one explosion

#### Double Round (2x multiplier)
- [ ] All scores are doubled
- [ ] Combo multiplier still applies on top
- [ ] Max combo is tracked separately

### Round Progression
- [ ] Game has 5 rounds
- [ ] After 5 darts, round ends automatically
- [ ] New round spawns fresh targets
- [ ] Round counter increments
- [ ] Score persists across rounds
- [ ] Active effect resets to "None" between rounds

### Game Over
- [ ] Game ends after round 5 complete
- [ ] End screen displays correctly
- [ ] Final score shows correct total
- [ ] Final round shows "5"
- [ ] Highest combo displayed
- [ ] "Play Again" button works

### UI/UX
- [ ] All text is readable with good contrast
- [ ] Neon colors are appealing and thematic
- [ ] Buttons have hover effects
- [ ] Spin button disables during spin
- [ ] Screen transitions are smooth (0.5s)
- [ ] Score updates in real-time
- [ ] All animations are smooth (60fps target)

### Responsive Design
- [ ] Desktop (1920px): Game fills screen nicely
- [ ] Tablet (768px): Layout adjusts properly
- [ ] Mobile (480px): Game is playable
- [ ] Canvas resizes with window
- [ ] Touch targets are appropriately sized

## Performance Tests
- [ ] No lag during gameplay
- [ ] Animations run smoothly
- [ ] Memory usage is reasonable
- [ ] No console errors

## Visual Polish
- [ ] Neon lantern gradient background visible
- [ ] Glow effects on UI elements
- [ ] Target graphics are clear and themed
- [ ] Dart graphics show direction clearly
- [ ] Hit animations are satisfying

## Gameplay Balance
- [ ] Game difficulty feels appropriate
- [ ] Targets are catchable but challenging
- [ ] Scoring rewards player skill
- [ ] Wheel effects impact gameplay meaningfully
- [ ] All effects are fair (none seem broken)

## Edge Cases
- [ ] Can't click during wheel spin
- [ ] Can't throw after darts run out
- [ ] Targets stay in bounds
- [ ] Darts don't spawn outside canvas
- [ ] Score doesn't go negative
- [ ] Combo doesn't overflow display

## Browser Compatibility
- [ ] Works in Chrome/Edge
- [ ] Works in Firefox
- [ ] Works in Safari
- [ ] Console has no errors

---

## Test Results Summary

**Tested By:** _________________  
**Date:** _________________  
**Browser/Device:** _________________  

### Issues Found:
1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

### Overall Assessment:
- [ ] Game is playable and fun
- [ ] No critical bugs
- [ ] Ready for release

### Notes:
_________________________________________________________________
_________________________________________________________________
