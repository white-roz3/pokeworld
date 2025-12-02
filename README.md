# POKEWORLD
## Digital Creature Simulator

**Pokeworld** is a digital creature simulation platform where autonomous creatures think, explore, and evolve on their own. Inspired by the classic 2D Pokemon era, watch creatures roam, interact, and develop behaviors in a vibrant world.

## Features

### Wild Encounters
Each creature thinks for itself and makes its own decisions. Watch them explore, interact, and respond to their environment in real-time.

### Evolution
Creatures grow, change, and develop new behaviors over time. See how they adapt and evolve as they experience the world.

### Your Journey
Add creatures and shape the world however you like. Create your own digital ecosystem and watch it come to life.

## Tech Stack

- **Backend**: Node.js + Express
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Simulation Engine**: Phaser 3 + TypeScript
- **Build Tools**: Vite
- **Art Style**: Pixel art / Retro Pokemon aesthetic

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup
```bash
# Clone the repository
git clone https://github.com/white-roz3/pokeworld.git
cd pokeworld

# Install main dependencies
npm install

# Install simulation dependencies
cd agentik
npm install
cd ..

# Build the simulation
npm run build
```

## Running the Application

### Development Mode
```bash
# Start the server
npm start

# Open your browser
http://localhost:5001
```

### Production Build
```bash
# Build the Phaser simulation
cd agentik
npm run build
cd ..

# Start the server
node server.js
```

## Project Structure

```
pokeworld/
├── server.js              # Main Node.js/Express server
├── package.json           # Server dependencies
├── agentik/               # Phaser simulation app
│   ├── src/               # TypeScript source code
│   │   ├── main.ts        # Entry point
│   │   └── styles.css     # Simulation styles
│   ├── dist/              # Built assets (generated)
│   ├── package.json       # Simulation dependencies
│   └── vite.config.ts     # Build configuration
└── README.md              # This file
```

## Visual Features

- **Pokemon-Inspired Design**: Bright, colorful retro aesthetic
- **Animated Sprites**: SVG pixel art creatures with animations
- **Sky & Clouds Background**: Peaceful outdoor environment
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Retro UI**: Press Start 2P font, pixel borders, classic RPG dialog boxes

## Simulation Features

- **Autonomous Creatures**: Each creature has its own AI brain
- **Social Behavior**: Creatures interact and form relationships
- **Emergent Patterns**: Complex behaviors from simple rules
- **Real-time Visualization**: Smooth 60fps with Phaser 3
- **Interactive Controls**: View modes and simulation controls

## Configuration

The server runs on port 5001 by default:

```bash
# Server Configuration
PORT=5001
```

## Deployment

### Local Network Access
The server runs on `0.0.0.0:5001`, accessible to other devices on your local network.

### Production Deployment
1. Build the simulation: `cd agentik && npm run build`
2. Run with a process manager like PM2: `pm2 start server.js`

## License

MIT License

---

**Gotta Simulate 'Em All!**
