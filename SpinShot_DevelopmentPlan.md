# 🎮 SpinShot: Night Market Mayhem – Development Plan & Game Design Document

## 1. Project Overview
**SpinShot: Night Market Mayhem** is a digital night‑market arcade game blending dart throwing, wheel‑spin randomness, and lively Filipino–Taiwanese festival energy.

Players spin a wheel that gives buffs, curses, or chaos effects, then throw darts at animated moving targets.

---

## 2. Development Roadmap

### Phase 1: Core Setup
- [ ] Initialize project folder  
- [ ] Create environment in VS Code  
- [ ] Main files:
```
index.html
style.css
game.js
assets/
  images/
  sounds/
```
- [ ] Optional libraries: GSAP, Howler.js

---

### Phase 2: Spin Wheel System
- [ ] Build UI and rotation animation  
- [ ] Define wheel sectors & effects  
- [ ] Apply effects to gameplay variables  

---

### Phase 3: Dart Throwing Mechanics
- [ ] Implement click-to-throw  
- [ ] Add dart animation + physics  
- [ ] Hit detection + scoring system  
- [ ] Combo multipliers  

---

### Phase 4: Animated Targets
- [ ] Target types:
  - Chicken
  - Pig
  - Milk Tea Cup
  - Lucky Cat
- [ ] Unique movement patterns  
- [ ] Hit reactions & points  

---

### Phase 5: Night Market Atmosphere
- [ ] Neon lantern background  
- [ ] Ambience + crowd + music  
- [ ] Firecracker hit effects  

---

### Phase 6: Polish & Testing
- [ ] Difficulty balancing  
- [ ] Leaderboard  
- [ ] Start & end screens  
- [ ] Mobile responsiveness  

---

## 3. Game Design Document (GDD)

### 3.1 Theme
A vibrant fusion of **Philippine peryahan** and **Taiwanese night markets**, presented with neon festival aesthetics.

---

### 3.2 Storyline
Once a year, the **Virtual Night Market of Fortune** appears.  
Master Bokya, the trickster vendor, hosts the *Dart Chaos Tournament*.  
Each round begins with a spin that determines luck, chaos, or disaster.

Goal: **Score the highest and become the Night Market Champion.**

---

### 3.3 Core Game Loop
```
START → Spin Wheel → Apply Effect → Throw Darts → Score → Next Round / End
```

---

### 3.4 Wheel of Fate Effects
| Category | Name | Effect |
|---------|------|--------|
| 🍀 Lucky | Sharp Aim | Improves accuracy |
| 💨 Chaos | Windy Market | Targets move unpredictably |
| 💀 Curse | Rubber Darts | Darts bounce, no score |
| 🐔 Event | Chicken Stampede | Only chickens appear; very fast |
| 🎆 Special | Firecracker Mode | Explosions on hit; extra points |
| 🧧 Fortune | Double Round | All points ×2 |

---

### 3.5 Target Types

#### 🐔 Chicken  
Fast zig‑zag movement; comedic sound.

#### 🐷 Pig  
Slow but high-value target.

#### 🐱 Lucky Cat  
Teleports randomly.

#### 🥤 Milk Tea Cup  
Tilts, spins, and changes speed.

Each target has:
- Movement behavior  
- Hit animation  
- Score value  

---

### 3.6 UI Layout
```
 ----------------------------------------------------
| Spin Wheel      | Score                            |
|-----------------------------------------------------|
|                                                     |
|          Moving Animated Targets Area               |
|                                                     |
|-----------------------------------------------------|
|     Dart Throw Zone (click to shoot darts)          |
 ----------------------------------------------------
```

---

### 3.7 Audio System
- Night market ambience  
- Wheel ticking  
- Dart throw  
- Target hit effects  
- Firecracker bursts  

---

## 4. Technical Structure

### File Directory
```
/assets
   /images
   /sounds
index.html
style.css
game.js
wheel.js
targets.js
ui.js
```

### Core Modules
- **wheel.js** – wheel logic & RNG  
- **targets.js** – target classes & movement  
- **game.js** – main game loop  
- **ui.js** – score, events, transitions  

---

## 5. Minimum Viable Product (MVP)
- Spin wheel with 4+ effects  
- Dart throw mechanic  
- At least 2 target types  
- Score system  
- Round progression  

---

## 6. Future Features
- Character cosmetics  
- Mobile flick‑to‑throw  
- Prize shop  
- Tournaments  
- Additional mini-games  

---

## 7. Tagline
> **“Spin. Aim. Laugh. Where digital luck meets carnival chaos!”**
