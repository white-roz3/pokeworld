const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5001;

// Block direct access to the simulation page; allow only embedded usage via ?embed=1
app.get(['/agentik', '/agentik/*'], (req, res, next) => {
  const isAssetRequest = /\.[a-zA-Z0-9]+$/.test(req.path);
  const isEmbedded = req.query.embed === '1';
  if (!isAssetRequest && !isEmbedded) {
    return res.redirect('/');
  }
  next();
});

// Serve static files from agentik/dist (built Phaser app)
app.use('/agentik', express.static(path.join(__dirname, 'agentik/dist')));

// Serve built assets directly (for iframe embedding)
app.use('/assets', express.static(path.join(__dirname, 'agentik/dist/assets')));

// Serve source assets (maps, tilesets, sprites)
app.use('/src/assets', express.static(path.join(__dirname, 'agentik/src/assets')));

// API endpoints (keeping original functionality)
app.get('/api/available_tests', (req, res) => {
  res.json(['basic_movement', 'social_interaction', 'resource_gathering', 'evolution_test']);
});

app.get('/api/available_fortresses', (req, res) => {
  res.json(['peaceful_village', 'harsh_wilderness', 'resource_competition']);
});

// Landing page - Enter the World
app.get('/', (req, res) => {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>POKEWORLD - Gotta Simulate 'Em All!</title>
    <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap" rel="stylesheet">
    <style>
        :root {
            --poke-red: #CC0000;
            --poke-red-dark: #8B0000;
            --poke-red-light: #FF3333;
            --poke-blue: #3B4CCA;
            --poke-blue-dark: #2A3A99;
            --poke-yellow: #FFDE00;
            --poke-yellow-dark: #B3A000;
            --poke-yellow-light: #FFF44F;
            --sky-light: #87CEEB;
            --sky-blue: #4FC3F7;
            --grass-green: #7CB342;
            --grass-dark: #558B2F;
            --pixel-black: #1a1a2e;
            --pixel-white: #FAFAFA;
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'VT323', monospace;
            background: linear-gradient(180deg, 
                var(--sky-light) 0%, 
                var(--sky-blue) 30%,
                var(--grass-green) 70%,
                var(--grass-dark) 100%);
            background-attachment: fixed;
            min-height: 100vh;
            padding-bottom: 100px;
            image-rendering: pixelated;
        }
        
        /* Floating clouds */
        .clouds {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 250px;
            pointer-events: none;
            z-index: 0;
            overflow: hidden;
        }
        
        .cloud {
            position: absolute;
            background: white;
            border-radius: 50px;
            opacity: 0.9;
            animation: floatCloud linear infinite;
        }
        
        .cloud::before, .cloud::after {
            content: '';
            position: absolute;
            background: white;
            border-radius: 50%;
        }
        
        .cloud-1 { width: 120px; height: 50px; top: 40px; animation-duration: 30s; }
        .cloud-1::before { width: 60px; height: 60px; top: -30px; left: 20px; }
        .cloud-1::after { width: 45px; height: 45px; top: -20px; left: 65px; }
        
        .cloud-2 { width: 100px; height: 40px; top: 100px; animation-duration: 40s; animation-delay: -15s; }
        .cloud-2::before { width: 50px; height: 50px; top: -25px; left: 15px; }
        .cloud-2::after { width: 35px; height: 35px; top: -15px; left: 55px; }
        
        .cloud-3 { width: 140px; height: 55px; top: 60px; animation-duration: 50s; animation-delay: -30s; }
        .cloud-3::before { width: 70px; height: 70px; top: -35px; left: 25px; }
        .cloud-3::after { width: 50px; height: 50px; top: -25px; left: 80px; }
        
        .cloud-4 { width: 90px; height: 35px; top: 140px; animation-duration: 35s; animation-delay: -10s; }
        .cloud-4::before { width: 45px; height: 45px; top: -22px; left: 12px; }
        .cloud-4::after { width: 32px; height: 32px; top: -14px; left: 50px; }
        
        @keyframes floatCloud {
            from { transform: translateX(-200px); }
            to { transform: translateX(calc(100vw + 200px)); }
        }
        
        /* Grass at bottom */
        .grass-decoration {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            height: 80px;
            background: 
                repeating-linear-gradient(
                    90deg,
                    var(--grass-green) 0px,
                    var(--grass-green) 20px,
                    var(--grass-dark) 20px,
                    var(--grass-dark) 40px
                );
            z-index: 1;
            border-top: 4px solid var(--pixel-black);
        }
        
        .grass-decoration::before {
            content: '';
            position: absolute;
            top: -25px;
            left: 0;
            right: 0;
            height: 25px;
            background: 
                repeating-linear-gradient(
                    135deg,
                    transparent 0px,
                    transparent 12px,
                    var(--grass-green) 12px,
                    var(--grass-green) 24px
                );
        }
        
        /* Main content */
        .landing-content {
            position: relative;
            z-index: 10;
            text-align: center;
            padding: 40px;
            max-width: 1000px;
            margin: 0 auto;
        }
        
        /* Intro Box */
        .intro-box {
            background: var(--pixel-white);
            border: 6px solid var(--pixel-black);
            border-radius: 12px;
            padding: 30px;
            margin: 30px 0;
            box-shadow: 
                inset 0 0 0 4px #E8E8E8,
                12px 12px 0 rgba(0,0,0,0.3);
            text-align: left;
        }
        
        .intro-title {
            font-family: 'Press Start 2P', cursive;
            font-size: 16px;
            color: var(--poke-red);
            margin-bottom: 20px;
            text-align: center;
        }
        
        .professor-text {
            font-size: 22px;
            line-height: 1.7;
            color: var(--pixel-black);
            text-align: center;
            margin-bottom: 25px;
        }
        
        .professor-text::before {
            content: '> ';
            color: var(--poke-blue);
        }
        
        /* Feature Cards */
        .menu-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 15px;
            margin-top: 20px;
        }
        
        .menu-item {
            background: linear-gradient(180deg, var(--pixel-white) 0%, #E8E8E8 100%);
            border: 4px solid var(--pixel-black);
            border-radius: 8px;
            padding: 20px;
            text-align: left;
            cursor: pointer;
            transition: all 0.15s;
            box-shadow: 
                inset -3px -3px 0 #B0B0B0,
                inset 3px 3px 0 var(--pixel-white),
                4px 4px 0 var(--pixel-black);
            position: relative;
        }
        
        .menu-item::before {
            content: '>';
            position: absolute;
            left: 8px;
            top: 50%;
            transform: translateY(-50%);
            font-family: 'Press Start 2P', cursive;
            font-size: 12px;
            color: var(--pixel-black);
            opacity: 0;
            transition: opacity 0.1s;
        }
        
        .menu-item:hover::before {
            opacity: 1;
        }
        
        .menu-item:hover {
            transform: translateX(8px);
            background: linear-gradient(180deg, var(--poke-yellow-light) 0%, var(--poke-yellow) 100%);
        }
        
        .menu-title {
            font-family: 'Press Start 2P', cursive;
            font-size: 11px;
            color: var(--pixel-black);
            margin-bottom: 10px;
            padding-left: 20px;
        }
        
        .menu-desc {
            font-size: 16px;
            color: #444;
            padding-left: 20px;
            line-height: 1.5;
        }
        
        /* Pokeball Logo */
        .logo-pokeball {
            width: 150px;
            height: 150px;
            margin: 0 auto 30px;
            background: linear-gradient(180deg, var(--poke-red) 50%, var(--pixel-white) 50%);
            border: 6px solid var(--pixel-black);
            border-radius: 50%;
            position: relative;
            animation: pokeballFloat 3s ease-in-out infinite;
            box-shadow: 
                inset -10px -10px 0 rgba(0,0,0,0.2),
                inset 10px 10px 0 rgba(255,255,255,0.2),
                0 15px 40px rgba(0,0,0,0.4);
        }
        
        .logo-pokeball::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 0;
            right: 0;
            height: 8px;
            background: var(--pixel-black);
            transform: translateY(-50%);
        }
        
        .logo-pokeball::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 40px;
            height: 40px;
            background: var(--pixel-white);
            border: 6px solid var(--pixel-black);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            box-shadow: inset 0 0 0 4px #E0E0E0;
            animation: buttonPulse 2s ease-in-out infinite;
        }
        
        @keyframes pokeballFloat {
            0%, 100% { transform: translateY(0) rotate(-5deg); }
            50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes buttonPulse {
            0%, 100% { box-shadow: inset 0 0 0 4px #E0E0E0, 0 0 0 0 rgba(255,255,255,0.5); }
            50% { box-shadow: inset 0 0 0 4px #E0E0E0, 0 0 20px 5px rgba(255,255,255,0.8); }
        }
        
        /* Title */
        .logo-text {
            font-family: 'Press Start 2P', cursive;
            font-size: 64px;
            color: var(--poke-yellow);
            text-shadow: 
                6px 6px 0 var(--poke-blue),
                -3px -3px 0 var(--pixel-black),
                3px -3px 0 var(--pixel-black),
                -3px 3px 0 var(--pixel-black),
                3px 3px 0 var(--pixel-black),
                0 0 30px var(--poke-yellow),
                0 0 60px var(--poke-yellow-light);
            letter-spacing: 4px;
            margin-bottom: 20px;
            animation: titlePulse 3s ease-in-out infinite;
        }
        
        @keyframes titlePulse {
            0%, 100% { 
                text-shadow: 
                    6px 6px 0 var(--poke-blue),
                    -3px -3px 0 var(--pixel-black),
                    3px -3px 0 var(--pixel-black),
                    -3px 3px 0 var(--pixel-black),
                    3px 3px 0 var(--pixel-black),
                    0 0 30px var(--poke-yellow),
                    0 0 60px var(--poke-yellow-light);
            }
            50% { 
                text-shadow: 
                    6px 6px 0 var(--poke-blue),
                    -3px -3px 0 var(--pixel-black),
                    3px -3px 0 var(--pixel-black),
                    -3px 3px 0 var(--pixel-black),
                    3px 3px 0 var(--pixel-black),
                    0 0 50px var(--poke-yellow),
                    0 0 100px var(--poke-yellow-light);
            }
        }
        
        .subtitle {
            font-family: 'Press Start 2P', cursive;
            font-size: 16px;
            color: var(--pixel-white);
            text-shadow: 3px 3px 0 var(--pixel-black);
            margin-bottom: 15px;
            letter-spacing: 2px;
        }
        
        .version-badge {
            display: inline-block;
            padding: 10px 25px;
            background: var(--poke-red);
            border: 4px solid var(--pixel-black);
            border-radius: 25px;
            font-family: 'Press Start 2P', cursive;
            font-size: 12px;
            color: var(--pixel-white);
            box-shadow: 0 5px 0 var(--poke-red-dark);
            margin-bottom: 50px;
        }
        
        /* Enter Button */
        .enter-btn {
            display: inline-block;
            font-family: 'Press Start 2P', cursive;
            font-size: 20px;
            padding: 25px 60px;
            background: linear-gradient(180deg, var(--poke-yellow) 0%, var(--poke-yellow-dark) 100%);
            color: var(--pixel-black);
            border: 5px solid var(--pixel-black);
            border-radius: 15px;
            cursor: pointer;
            text-decoration: none;
            text-transform: uppercase;
            letter-spacing: 2px;
            box-shadow: 
                inset -5px -5px 0 rgba(0,0,0,0.2),
                inset 5px 5px 0 rgba(255,255,255,0.3),
                0 8px 0 var(--pixel-black),
                0 12px 20px rgba(0,0,0,0.3);
            transition: all 0.1s;
            animation: buttonBounce 1.5s ease-in-out infinite;
        }
        
        @keyframes buttonBounce {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
        }
        
        .enter-btn:hover {
            transform: translateY(4px);
            box-shadow: 
                inset -5px -5px 0 rgba(0,0,0,0.2),
                inset 5px 5px 0 rgba(255,255,255,0.3),
                0 4px 0 var(--pixel-black),
                0 8px 15px rgba(0,0,0,0.3);
            animation: none;
        }
        
        .enter-btn:active {
            transform: translateY(8px);
            box-shadow: 
                inset -5px -5px 0 rgba(0,0,0,0.2),
                inset 5px 5px 0 rgba(255,255,255,0.3),
                0 0px 0 var(--pixel-black);
        }
        
        /* Decorative Pokeballs */
        .deco-pokeball {
            position: fixed;
            width: 40px;
            height: 40px;
            background: linear-gradient(180deg, var(--poke-red) 50%, var(--pixel-white) 50%);
            border: 3px solid var(--pixel-black);
            border-radius: 50%;
            z-index: 2;
            opacity: 0.6;
        }
        
        .deco-pokeball::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 0;
            right: 0;
            height: 4px;
            background: var(--pixel-black);
            transform: translateY(-50%);
        }
        
        .deco-pokeball::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 12px;
            height: 12px;
            background: var(--pixel-white);
            border: 3px solid var(--pixel-black);
            border-radius: 50%;
            transform: translate(-50%, -50%);
        }
        
        .deco-pokeball:nth-child(1) { bottom: 100px; left: 10%; animation: floatBall 4s ease-in-out infinite; }
        .deco-pokeball:nth-child(2) { bottom: 120px; right: 15%; animation: floatBall 5s ease-in-out infinite 1s; }
        .deco-pokeball:nth-child(3) { bottom: 90px; left: 25%; animation: floatBall 4.5s ease-in-out infinite 0.5s; }
        .deco-pokeball:nth-child(4) { bottom: 110px; right: 30%; animation: floatBall 3.5s ease-in-out infinite 1.5s; }
        
        @keyframes floatBall {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-15px) rotate(180deg); }
        }
        
        /* Footer text */
        .footer-text {
            display: none;
            position: fixed;
            bottom: 100px;
            left: 50%;
            transform: translateX(-50%);
            font-family: 'Press Start 2P', cursive;
            font-size: 10px;
            color: var(--pixel-white);
            text-shadow: 2px 2px 0 var(--pixel-black);
            z-index: 10;
            animation: blink 1.5s steps(2) infinite;
        }
        
        @keyframes blink {
            50% { opacity: 0.5; }
        }
        
        /* SVG Sprite styles */
        .sprite {
            position: fixed;
            z-index: 5;
            filter: drop-shadow(3px 3px 2px rgba(0,0,0,0.3));
        }
        
        .sprite-pikachu {
            width: 80px;
            height: 80px;
            top: 20%;
            left: 3%;
            animation: spriteHop 1.2s ease-in-out infinite;
        }
        
        .sprite-bulbasaur {
            width: 90px;
            height: 70px;
            top: 55%;
            right: 2%;
            animation: spriteWalk 2.5s ease-in-out infinite;
        }
        
        .sprite-charmander {
            width: 70px;
            height: 80px;
            top: 60%;
            left: 2%;
            animation: spriteBounce 1.5s ease-in-out infinite 0.3s;
        }
        
        .sprite-squirtle {
            width: 75px;
            height: 70px;
            top: 25%;
            right: 3%;
            animation: spriteHop 1.4s ease-in-out infinite 0.5s;
        }
        
        .sprite-trainer {
            width: 60px;
            height: 80px;
            top: 40%;
            right: 6%;
            animation: trainerIdle 2s ease-in-out infinite;
        }
        
        @keyframes spriteHop {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
        }
        
        @keyframes spriteWalk {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(15px); }
            75% { transform: translateX(-15px); }
        }
        
        @keyframes spriteBounce {
            0%, 100% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-10px) scale(1.05); }
        }
        
        @keyframes trainerIdle {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
        }
        
        /* Floating stars/sparkles */
        .sparkle {
            position: fixed;
            width: 8px;
            height: 8px;
            background: var(--poke-yellow);
            clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
            z-index: 3;
            animation: sparkleFloat 3s ease-in-out infinite;
        }
        
        .sparkle:nth-child(1) { top: 15%; left: 10%; animation-delay: 0s; }
        .sparkle:nth-child(2) { top: 20%; right: 12%; animation-delay: 0.5s; width: 12px; height: 12px; }
        .sparkle:nth-child(3) { top: 35%; left: 8%; animation-delay: 1s; width: 6px; height: 6px; }
        .sparkle:nth-child(4) { top: 45%; right: 15%; animation-delay: 1.5s; }
        .sparkle:nth-child(5) { top: 65%; left: 12%; animation-delay: 2s; width: 10px; height: 10px; }
        
        @keyframes sparkleFloat {
            0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.8; }
            50% { transform: scale(1.3) rotate(180deg); opacity: 1; }
        }
        
        /* Responsive */
        @media (max-width: 768px) {
            .logo-text {
                font-size: 36px;
            }
            .logo-pokeball {
                width: 100px;
                height: 100px;
            }
            .enter-btn {
                font-size: 14px;
                padding: 20px 40px;
            }
            .subtitle {
            font-size: 12px;
            }
            .pixel-creature:nth-child(n+3),
            .trainer-sprite,
            .grass-patch:nth-child(n+3) {
                display: none;
            }
            .creature-electric { left: 3%; }
            .creature-grass { right: 3%; }
        }
    </style>
</head>
<body>
    <!-- Floating Clouds -->
    <div class="clouds">
        <div class="cloud cloud-1"></div>
        <div class="cloud cloud-2"></div>
        <div class="cloud cloud-3"></div>
        <div class="cloud cloud-4"></div>
        </div>
    
    <!-- Decorative Pokeballs -->
    <div class="deco-pokeball"></div>
    <div class="deco-pokeball"></div>
    <div class="deco-pokeball"></div>
    <div class="deco-pokeball"></div>
    
    <!-- SVG Pixel Creatures -->
    <svg class="sprite sprite-pikachu" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="8" width="6" height="16" fill="#FFD93D" stroke="#1a1a2e" stroke-width="2"/>
        <rect x="38" y="8" width="6" height="16" fill="#FFD93D" stroke="#1a1a2e" stroke-width="2"/>
        <rect x="20" y="8" width="6" height="6" fill="#1a1a2e"/>
        <rect x="38" y="8" width="6" height="6" fill="#1a1a2e"/>
        <ellipse cx="32" cy="40" rx="18" ry="16" fill="#FFD93D" stroke="#1a1a2e" stroke-width="2"/>
        <circle cx="26" cy="36" r="3" fill="#1a1a2e"/>
        <circle cx="38" cy="36" r="3" fill="#1a1a2e"/>
        <ellipse cx="20" cy="44" rx="5" ry="4" fill="#FF6B6B"/>
        <ellipse cx="44" cy="44" rx="5" ry="4" fill="#FF6B6B"/>
    </svg>
    
    <svg class="sprite sprite-bulbasaur" viewBox="0 0 72 56" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="36" cy="38" rx="22" ry="14" fill="#7FDBCA" stroke="#1a1a2e" stroke-width="2"/>
        <ellipse cx="36" cy="20" rx="14" ry="12" fill="#4CAF50" stroke="#1a1a2e" stroke-width="2"/>
        <ellipse cx="36" cy="18" rx="6" ry="8" fill="#81C784"/>
        <circle cx="28" cy="42" r="4" fill="#C62828" stroke="#1a1a2e" stroke-width="1"/>
        <circle cx="44" cy="42" r="4" fill="#C62828" stroke="#1a1a2e" stroke-width="1"/>
        <ellipse cx="26" cy="44" rx="4" ry="3" fill="#26A69A"/>
        <ellipse cx="46" cy="44" rx="4" ry="3" fill="#26A69A"/>
    </svg>
    
    <svg class="sprite sprite-charmander" viewBox="0 0 56 64" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="28" cy="18" rx="14" ry="12" fill="#FF8A65" stroke="#1a1a2e" stroke-width="2"/>
        <ellipse cx="28" cy="42" rx="16" ry="14" fill="#FF8A65" stroke="#1a1a2e" stroke-width="2"/>
        <ellipse cx="28" cy="46" rx="10" ry="8" fill="#FFCC80"/>
        <circle cx="22" cy="16" r="3" fill="#1a1a2e"/>
        <circle cx="34" cy="16" r="3" fill="#1a1a2e"/>
        <ellipse cx="48" cy="40" rx="6" ry="4" fill="#FF8A65" stroke="#1a1a2e" stroke-width="1" transform="rotate(30 48 40)"/>
        <ellipse cx="52" cy="32" rx="5" ry="8" fill="#FFEB3B" stroke="#FF9800" stroke-width="2">
            <animate attributeName="ry" values="8;10;8" dur="0.3s" repeatCount="indefinite"/>
        </ellipse>
    </svg>
    
    <svg class="sprite sprite-squirtle" viewBox="0 0 60 56" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="30" cy="36" rx="18" ry="14" fill="#8D6E63" stroke="#1a1a2e" stroke-width="2"/>
        <ellipse cx="30" cy="36" rx="12" ry="9" fill="#A1887F"/>
        <ellipse cx="30" cy="32" rx="14" ry="12" fill="#64B5F6" stroke="#1a1a2e" stroke-width="2"/>
        <ellipse cx="30" cy="16" rx="12" ry="10" fill="#64B5F6" stroke="#1a1a2e" stroke-width="2"/>
        <circle cx="24" cy="14" r="3" fill="#1a1a2e"/>
        <circle cx="36" cy="14" r="3" fill="#1a1a2e"/>
        <ellipse cx="52" cy="36" rx="6" ry="4" fill="#64B5F6" stroke="#1a1a2e" stroke-width="1"/>
    </svg>
    
    <!-- Trainer Sprite -->
    <svg class="sprite sprite-trainer" viewBox="0 0 48 64" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="0" width="28" height="10" rx="4" fill="#CC0000" stroke="#1a1a2e" stroke-width="2"/>
        <rect x="20" y="4" width="8" height="4" fill="white"/>
        <ellipse cx="24" cy="18" rx="12" ry="10" fill="#FFCC80" stroke="#1a1a2e" stroke-width="2"/>
        <rect x="8" y="6" width="32" height="8" rx="2" fill="#5D4037"/>
        <circle cx="18" cy="16" r="2" fill="#1a1a2e"/>
        <circle cx="30" cy="16" r="2" fill="#1a1a2e"/>
        <rect x="12" y="28" width="24" height="20" rx="4" fill="#3B4CCA" stroke="#1a1a2e" stroke-width="2"/>
        <rect x="16" y="48" width="16" height="14" rx="2" fill="#37474F" stroke="#1a1a2e" stroke-width="2"/>
    </svg>
    
    <!-- Sparkle Stars -->
    <div class="sparkle"></div>
    <div class="sparkle"></div>
    <div class="sparkle"></div>
    <div class="sparkle"></div>
    <div class="sparkle"></div>
    
    <!-- Main Content -->
    <div class="landing-content">
        <div class="logo-pokeball"></div>
        <h1 class="logo-text">POKEWORLD</h1>
        <p class="subtitle">DIGITAL CREATURE SIMULATOR</p>
        <div class="version-badge">VERSION 1.0</div>
        
        <!-- Intro Section -->
        <div class="intro-box">
            <h2 class="intro-title">WELCOME TO THE WORLD OF POKEWORLD!</h2>
            <p class="professor-text">
                Hello there! Welcome to the world of digital creatures! This world is inhabited by creatures that think, explore, and evolve on their own. Some use them for battles, others keep them as pets. As for me, I study these creatures as a profession.
            </p>
            
            <div class="menu-grid">
                <div class="menu-item">
                    <h3 class="menu-title">WILD ENCOUNTERS</h3>
                    <p class="menu-desc">Each creature thinks for itself and makes its own decisions!</p>
                </div>
                <div class="menu-item">
                    <h3 class="menu-title">EVOLUTION</h3>
                    <p class="menu-desc">Watch creatures grow, change, and develop new behaviors!</p>
            </div>
                <div class="menu-item">
                    <h3 class="menu-title">YOUR JOURNEY</h3>
                    <p class="menu-desc">Add creatures and shape the world however you like!</p>
                </div>
            </div>
        </div>
        
        <a href="/world" class="enter-btn">Enter the World</a>
            </div>
            
    <!-- Grass Decoration -->
    <div class="grass-decoration"></div>
</body>
</html>`;
  
  res.send(html);
});

// Main simulation page
app.get('/world', (req, res) => {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>POKEWORLD - World</title>
    <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap" rel="stylesheet">
    <style>
        :root {
            --poke-red: #CC0000;
            --poke-red-dark: #8B0000;
            --poke-red-light: #FF3333;
            --poke-blue: #3B4CCA;
            --poke-blue-dark: #2A3A99;
            --poke-blue-light: #5B6CDA;
            --poke-yellow: #FFDE00;
            --poke-yellow-dark: #B3A000;
            --poke-yellow-light: #FFF44F;
            --poke-gold: #DAA520;
            --sky-light: #87CEEB;
            --sky-blue: #4FC3F7;
            --grass-green: #7CB342;
            --grass-dark: #558B2F;
            --pixel-black: #1a1a2e;
            --pixel-white: #FAFAFA;
            --dialog-bg: #F8F8F8;
            --dialog-border: #303030;
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'VT323', monospace;
            background: linear-gradient(180deg, 
                var(--sky-light) 0%, 
                var(--sky-blue) 30%,
                var(--grass-green) 70%,
                var(--grass-dark) 100%);
            background-attachment: fixed;
            color: var(--pixel-black);
            overflow-x: hidden;
            min-height: 100vh;
            image-rendering: pixelated;
        }
        
        /* Floating clouds */
        .clouds {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 200px;
            pointer-events: none;
            z-index: 0;
            overflow: hidden;
        }
        
        .cloud {
            position: absolute;
            background: white;
            border-radius: 50px;
            opacity: 0.9;
            animation: floatCloud linear infinite;
        }
        
        .cloud::before, .cloud::after {
            content: '';
            position: absolute;
            background: white;
            border-radius: 50%;
        }
        
        .cloud-1 { width: 100px; height: 40px; top: 30px; animation-duration: 35s; }
        .cloud-1::before { width: 50px; height: 50px; top: -25px; left: 15px; }
        .cloud-1::after { width: 35px; height: 35px; top: -15px; left: 55px; }
        
        .cloud-2 { width: 80px; height: 30px; top: 80px; animation-duration: 45s; animation-delay: -10s; }
        .cloud-2::before { width: 40px; height: 40px; top: -20px; left: 10px; }
        .cloud-2::after { width: 30px; height: 30px; top: -12px; left: 45px; }
        
        .cloud-3 { width: 120px; height: 45px; top: 50px; animation-duration: 55s; animation-delay: -25s; }
        .cloud-3::before { width: 60px; height: 60px; top: -30px; left: 20px; }
        .cloud-3::after { width: 45px; height: 45px; top: -20px; left: 70px; }
        
        @keyframes floatCloud {
            from { transform: translateX(-200px); }
            to { transform: translateX(calc(100vw + 200px)); }
        }
        
        /* Grass at bottom */
        .grass-decoration {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            height: 60px;
            background: 
                repeating-linear-gradient(
                    90deg,
                    var(--grass-green) 0px,
                    var(--grass-green) 20px,
                    var(--grass-dark) 20px,
                    var(--grass-dark) 40px
                );
            z-index: 5;
            border-top: 4px solid var(--pixel-black);
        }
        
        /* Status Bar */
        .status-bar {
            position: relative;
            z-index: 10;
            background: linear-gradient(180deg, #404040 0%, #303030 100%);
            border-bottom: 4px solid var(--pixel-black);
            padding: 12px 25px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-family: 'Press Start 2P', cursive;
            font-size: 11px;
            color: var(--pixel-white);
        }
        
        .status-bar.running {
            background: linear-gradient(180deg, var(--grass-green) 0%, var(--grass-dark) 100%);
        }
        
        .status-text {
            text-shadow: 2px 2px 0 var(--pixel-black);
        }
        
        .hp-display {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .hp-bar-container {
            width: 150px;
            height: 12px;
            background: #303030;
            border: 2px solid var(--pixel-black);
            border-radius: 2px;
            overflow: hidden;
        }
        
        .hp-bar-fill {
            height: 100%;
            background: linear-gradient(180deg, #4CAF50 0%, #2E7D32 100%);
            width: 100%;
            transition: width 0.3s;
        }
        
        /* Main Container */
        .main-container {
            position: relative;
            z-index: 10;
            display: flex;
            min-height: calc(100vh - 60px);
            padding: 15px;
            gap: 15px;
            padding-bottom: 80px;
        }
        
        /* Sidebar */
        .sidebar {
            width: 260px;
            background: var(--dialog-bg);
            border: 5px solid var(--dialog-border);
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 6px 6px 0 rgba(0,0,0,0.3);
        }
        
        .sidebar-header {
            background: linear-gradient(180deg, var(--poke-blue) 0%, var(--poke-blue-dark) 100%);
            padding: 12px;
            border-bottom: 4px solid var(--pixel-black);
        }
        
        .sidebar-title {
            font-family: 'Press Start 2P', cursive;
            font-size: 10px;
            color: var(--pixel-white);
            text-shadow: 2px 2px 0 var(--pixel-black);
            text-align: center;
        }
        
        .sidebar-content {
            padding: 12px;
        }
        
        /* Buttons */
        .battle-btn {
            width: 100%;
            font-family: 'Press Start 2P', cursive;
            font-size: 11px;
            padding: 15px;
            margin-bottom: 8px;
            border: 4px solid var(--pixel-black);
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.1s;
            text-transform: uppercase;
        }
        
        .battle-btn.fight {
            background: linear-gradient(180deg, var(--poke-red) 0%, var(--poke-red-dark) 100%);
            color: var(--pixel-white);
            box-shadow: 0 5px 0 var(--pixel-black);
        }
        
        .battle-btn.run {
            background: linear-gradient(180deg, #607D8B 0%, #455A64 100%);
            color: var(--pixel-white);
            box-shadow: 0 5px 0 var(--pixel-black);
        }
        
        .battle-btn:hover {
            transform: translateY(3px);
            box-shadow: 0 2px 0 var(--pixel-black);
        }
        
        .battle-btn:active {
            transform: translateY(5px);
            box-shadow: none;
        }
        
        /* Stats Panel */
        .stats-panel {
            background: linear-gradient(180deg, #E8F5E9 0%, #C8E6C9 100%);
            border: 3px solid var(--pixel-black);
            border-radius: 6px;
            padding: 12px;
            margin-bottom: 12px;
        }
        
        .stats-title {
            font-family: 'Press Start 2P', cursive;
            font-size: 9px;
            color: var(--pixel-black);
            margin-bottom: 10px;
            padding-bottom: 6px;
            border-bottom: 2px dashed #A5D6A7;
        }
        
        .stat-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 5px 0;
            font-size: 14px;
        }
        
        .stat-value {
            font-family: 'Press Start 2P', cursive;
            font-size: 10px;
            color: var(--poke-red);
        }
        
        /* Creature Box */
        .creature-box {
            background: linear-gradient(180deg, #BBDEFB 0%, #90CAF9 100%);
            border: 3px solid var(--pixel-black);
            border-radius: 6px;
            padding: 15px;
            text-align: center;
        }
        
        .creature-sprite {
            font-size: 50px;
            animation: creatureBounce 1.5s ease-in-out infinite;
        }
        
        @keyframes creatureBounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
        }
        
        .creature-name {
            font-family: 'Press Start 2P', cursive;
            font-size: 9px;
            color: var(--pixel-black);
            margin-top: 8px;
        }
        
        .creature-level {
            font-family: 'Press Start 2P', cursive;
            font-size: 8px;
            color: #555;
            margin-top: 4px;
        }
        
        /* Center Area */
        .center-area {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        
        /* Game Screen */
        .game-screen {
            flex: 1;
            position: relative;
            background: 
                linear-gradient(180deg, 
                    var(--sky-blue) 0%, 
                    var(--sky-light) 40%,
                    var(--grass-green) 70%,
                    var(--grass-dark) 100%);
            border: 6px solid var(--pixel-black);
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 8px 0 0 var(--pixel-black), 0 12px 30px rgba(0,0,0,0.3);
        }
        
        .game-screen iframe {
            width: 100%;
            height: 100%;
            border: none;
        }
        
        .screen-btn {
            position: absolute;
            top: 12px;
            right: 12px;
            font-family: 'Press Start 2P', cursive;
            font-size: 8px;
            background: var(--poke-yellow);
            color: var(--pixel-black);
            border: 3px solid var(--pixel-black);
            border-radius: 4px;
            padding: 8px 12px;
            cursor: pointer;
            z-index: 10;
            box-shadow: 0 3px 0 var(--poke-yellow-dark);
        }
        
        .screen-btn:hover {
            transform: translateY(2px);
            box-shadow: 0 1px 0 var(--poke-yellow-dark);
        }
        
        /* Controls */
        .controls-panel {
            background: var(--pixel-white);
            border: 4px solid var(--pixel-black);
            border-radius: 10px;
            padding: 12px;
            display: flex;
            justify-content: center;
            gap: 15px;
            flex-wrap: wrap;
            box-shadow: 0 5px 0 0 var(--pixel-black);
        }
        
        .control-group {
            display: flex;
            gap: 6px;
            flex-wrap: wrap;
            justify-content: center;
        }
        
        .control-btn {
            font-family: 'VT323', monospace;
            font-size: 15px;
            padding: 8px 14px;
            background: linear-gradient(180deg, #E0E0E0 0%, #B0B0B0 100%);
            border: 3px solid var(--pixel-black);
            border-radius: 4px;
            cursor: pointer;
            box-shadow: 0 3px 0 var(--pixel-black);
            transition: all 0.1s;
        }
        
        .control-btn:hover {
            transform: translateY(2px);
            box-shadow: 0 1px 0 var(--pixel-black);
        }
        
        .control-btn.active {
            background: linear-gradient(180deg, var(--poke-blue-light) 0%, var(--poke-blue) 100%);
            color: var(--pixel-white);
        }
        
        /* Log Panel */
        .log-panel {
            background: #FFF8DC;
            border: 3px solid var(--pixel-black);
            border-radius: 6px;
            max-height: 180px;
            overflow-y: auto;
        }
        
        .log-header {
            background: linear-gradient(180deg, #8B4513 0%, #654321 100%);
            padding: 8px;
            border-bottom: 3px solid var(--pixel-black);
            font-family: 'Press Start 2P', cursive;
            font-size: 8px;
            color: var(--pixel-white);
            text-align: center;
        }
        
        .log-content {
            padding: 8px;
        }
        
        .log-item {
            font-size: 13px;
            padding: 6px;
            margin-bottom: 4px;
            background: var(--pixel-white);
            border: 2px solid #DDD;
            border-radius: 3px;
            border-left: 3px solid var(--poke-blue);
        }
        
        .log-time {
            font-family: 'Press Start 2P', cursive;
            font-size: 7px;
            color: var(--grass-dark);
            margin-right: 6px;
        }
        
        /* EXP Bars */
        .exp-container {
            margin-bottom: 10px;
        }
        
        .exp-label {
            font-size: 13px;
            color: #555;
            margin-bottom: 3px;
            display: flex;
            justify-content: space-between;
        }
        
        .exp-bar {
            height: 10px;
            background: #303030;
            border: 2px solid var(--pixel-black);
            border-radius: 2px;
            overflow: hidden;
        }
        
        .exp-fill {
            height: 100%;
            transition: width 0.5s ease;
        }
        
        .exp-fill.hp { background: linear-gradient(180deg, #4CAF50 0%, #2E7D32 100%); }
        .exp-fill.pp { background: linear-gradient(180deg, var(--poke-yellow) 0%, var(--poke-gold) 100%); }
        .exp-fill.exp { background: linear-gradient(180deg, var(--poke-blue-light) 0%, var(--poke-blue) 100%); }
        
        /* Fullscreen */
        .game-screen.fullscreen {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: 9999;
            border-radius: 0;
            border-width: 0;
        }
        
        /* Responsive */
        @media (max-width: 1200px) {
            .main-container {
                flex-direction: column;
            }
            .sidebar {
                width: 100%;
            }
        }
        
        @media (max-width: 768px) {
            .game-screen {
                min-height: 300px;
            }
        }
    </style>
</head>
<body>
    <!-- Floating Clouds -->
    <div class="clouds">
        <div class="cloud cloud-1"></div>
        <div class="cloud cloud-2"></div>
        <div class="cloud cloud-3"></div>
    </div>
    
    <!-- Status Bar -->
    <div class="status-bar" id="statusBar">
        <span class="status-text">ROUTE 1 - READY FOR ADVENTURE</span>
        <div class="hp-display">
            <span>WORLD HP</span>
            <div class="hp-bar-container">
                <div class="hp-bar-fill" id="worldHpBar"></div>
        </div>
                </div>
    </div>
    
    <!-- Main Container -->
    <div class="main-container">
        <!-- Left Sidebar -->
        <aside class="sidebar">
            <div class="sidebar-header">
                <div class="sidebar-title">TRAINER MENU</div>
            </div>
            <div class="sidebar-content">
                <button class="battle-btn fight" onclick="startSimulation()">
                    START JOURNEY
                </button>
                <button class="battle-btn run" onclick="pauseSimulation()">
                    PAUSE
                </button>
                
                <div class="stats-panel">
                    <div class="stats-title">WORLD STATUS</div>
                    <div class="stat-row">
                        <span class="stat-label">TIME</span>
                        <span class="stat-value" id="timeDisplay">0:00</span>
                </div>
                    <div class="stat-row">
                        <span class="stat-label">CREATURES</span>
                        <span class="stat-value" id="lifeDisplay">0</span>
            </div>
                    <div class="stat-row">
                        <span class="stat-label">AREA</span>
                        <span class="stat-value" id="sizeDisplay">800x600</span>
                </div>
                    <div class="stat-row">
                        <span class="stat-label">ACTIVITY</span>
                        <span class="stat-value" id="activityDisplay">0%</span>
            </div>
        </div>
        
                <div class="creature-box">
                    <div class="creature-sprite">?</div>
                    <div class="creature-name">WILD AREA</div>
                    <div class="creature-level">Lv. --</div>
            </div>
            </div>
        </aside>
        
        <!-- Center Area -->
        <main class="center-area">
            <div class="game-screen" id="simulationCanvas">
                <button class="screen-btn" onclick="toggleFullscreen()">FULLSCREEN</button>
                </div>
                
            <div class="controls-panel">
                <div class="control-group">
                    <button class="control-btn active" onclick="setViewMode('normal')">Normal</button>
                    <button class="control-btn" onclick="setViewMode('heatmap')">Heatmap</button>
                    <button class="control-btn" onclick="setViewMode('paths')">Paths</button>
                    <button class="control-btn" onclick="setViewMode('states')">States</button>
                </div>
                <div class="control-group">
                    <button class="control-btn" onclick="setBrushTool('creature')">Creature</button>
                    <button class="control-btn" onclick="setBrushTool('item')">Item</button>
                    <button class="control-btn" onclick="setBrushTool('wall')">Wall</button>
            </div>
        </div>
        </main>
        
        <!-- Right Sidebar -->
        <aside class="sidebar">
            <div class="sidebar-header">
                <div class="sidebar-title">POKEDEX LOG</div>
                    </div>
            <div class="sidebar-content">
                <div class="stats-panel">
                    <div class="stats-title">CREATURE STATS</div>
                    <div class="exp-container">
                        <div class="exp-label">
                            <span>HP</span>
                            <span id="movementPercent">0%</span>
                    </div>
                        <div class="exp-bar">
                            <div class="exp-fill hp" id="movementProgress" style="width: 0%"></div>
                    </div>
                    </div>
                    <div class="exp-container">
                        <div class="exp-label">
                            <span>PP</span>
                            <span id="interactionPercent">0%</span>
                </div>
                        <div class="exp-bar">
                            <div class="exp-fill pp" id="interactionProgress" style="width: 0%"></div>
                </div>
            </div>
                    <div class="exp-container">
                        <div class="exp-label">
                            <span>EXP</span>
                            <span id="statePercent">0%</span>
                    </div>
                        <div class="exp-bar">
                            <div class="exp-fill exp" id="stateProgress" style="width: 0%"></div>
                </div>
                    </div>
                </div>
                
                <div class="log-panel">
                    <div class="log-header">BATTLE LOG</div>
                    <div class="log-content" id="liveFeed">
                        <div class="log-item">
                            <span class="log-time">00:00</span>
                            <span>Wild WORLD appeared!</span>
                    </div>
                </div>
            </div>
                    </div>
        </aside>
            </div>
            
    <!-- Grass Decoration -->
    <div class="grass-decoration"></div>

    <script>
        class Pokeworld {
            constructor() {
                this.simulationRunning = false;
                this.isPaused = false;
                this.creatureCount = 15;
                this.startTime = null;
                this.currentViewMode = 'normal';
                this.currentBrushTool = 'creature';
            }

            async startSimulation() {
                const canvas = document.getElementById('simulationCanvas');
                const statusBar = document.getElementById('statusBar');
                
                statusBar.querySelector('.status-text').textContent = 'ROUTE 1 - EXPLORING...';
                statusBar.classList.add('running');
                
                canvas.innerHTML = '<button class="screen-btn" onclick="toggleFullscreen()">FULLSCREEN</button><iframe src="/agentik/?embed=1&mode=procedural" style="width:100%;height:100%;border:0"></iframe>';
                
                this.simulationRunning = true;
                this.startTime = Date.now();
                this.updateStats();
                this.addLogItem('Journey started! Creatures exploring!');
                
                document.querySelector('.creature-box').innerHTML = 
                    '<div class="creature-sprite">!</div><div class="creature-name">WILD AREA</div><div class="creature-level">Lv. ' + this.creatureCount + '</div>';
                
                this.startProgressAnimation();
            }

            pauseSimulation() {
                const statusBar = document.getElementById('statusBar');
                if (this.isPaused) {
                    this.isPaused = false;
                    this.addLogItem('Journey resumed!');
                    statusBar.querySelector('.status-text').textContent = 'ROUTE 1 - EXPLORING...';
                    statusBar.classList.add('running');
                } else {
                    this.isPaused = true;
                    this.addLogItem('Journey paused...');
                    statusBar.querySelector('.status-text').textContent = 'ROUTE 1 - PAUSED';
                    statusBar.classList.remove('running');
                }
            }

            updateStats() {
                if (this.startTime) {
                    const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
                    const minutes = Math.floor(elapsed / 60);
                    const seconds = elapsed % 60;
                    document.getElementById('timeDisplay').textContent = 
                        minutes + ':' + seconds.toString().padStart(2, '0');
                }
                
                document.getElementById('lifeDisplay').textContent = this.creatureCount;
                document.getElementById('activityDisplay').textContent = this.simulationRunning ? '85%' : '0%';
            }

            addLogItem(message) {
                const feed = document.getElementById('liveFeed');
                const time = this.formatTime();
                const item = document.createElement('div');
                item.className = 'log-item';
                item.innerHTML = '<span class="log-time">' + time + '</span><span>' + message + '</span>';
                
                feed.insertBefore(item, feed.firstChild);
                
                while (feed.children.length > 8) {
                    feed.removeChild(feed.lastChild);
                }
            }

            formatTime() {
                if (!this.startTime) return '00:00';
                const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
                const minutes = Math.floor(elapsed / 60);
                const seconds = elapsed % 60;
                return minutes.toString().padStart(2, '0') + ':' + seconds.toString().padStart(2, '0');
            }

            startProgressAnimation() {
                if (!this.simulationRunning) return;
                
                const hp = Math.random() * 80 + 20;
                const pp = Math.random() * 60 + 10;
                const exp = Math.random() * 90 + 10;
                
                document.getElementById('movementProgress').style.width = hp + '%';
                document.getElementById('movementPercent').textContent = Math.round(hp) + '%';
                document.getElementById('interactionProgress').style.width = pp + '%';
                document.getElementById('interactionPercent').textContent = Math.round(pp) + '%';
                document.getElementById('stateProgress').style.width = exp + '%';
                document.getElementById('statePercent').textContent = Math.round(exp) + '%';
                
                document.getElementById('worldHpBar').style.width = hp + '%';
                
                setTimeout(() => this.startProgressAnimation(), 2000);
            }
        }

        const pokeworld = new Pokeworld();

        setInterval(() => {
            if (pokeworld.simulationRunning) {
                pokeworld.updateStats();
            }
        }, 1000);

        function startSimulation() {
            pokeworld.startSimulation();
        }

        function pauseSimulation() {
            pokeworld.pauseSimulation();
        }

        function setViewMode(mode) {
            document.querySelectorAll('.control-group:first-child .control-btn').forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            pokeworld.currentViewMode = mode;
            pokeworld.addLogItem('View: ' + mode.toUpperCase());
        }

        function setBrushTool(tool) {
            pokeworld.currentBrushTool = tool;
            pokeworld.addLogItem('Tool: ' + tool.toUpperCase());
        }

        function toggleFullscreen() {
            const container = document.getElementById('simulationCanvas');
            const iframe = container.querySelector('iframe');
            
            if (!document.fullscreenElement) {
                container.classList.add('fullscreen');
                if (container.requestFullscreen) {
                    container.requestFullscreen().catch(() => {});
                }
                if (iframe) {
                    iframe.style.width = '100vw';
                    iframe.style.height = '100vh';
                }
            } else {
                container.classList.remove('fullscreen');
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                }
                if (iframe) {
                    iframe.style.width = '100%';
                    iframe.style.height = '100%';
                }
            }
        }

        document.addEventListener('fullscreenchange', () => {
            if (!document.fullscreenElement) {
                const container = document.getElementById('simulationCanvas');
                const iframe = container.querySelector('iframe');
                container.classList.remove('fullscreen');
                if (iframe) {
                    iframe.style.width = '100%';
                    iframe.style.height = '100%';
                }
            }
        });
    </script>
</body>
</html>`;
  
  res.send(html);
});

// Catch-all for agentik routes (client-side routing) - only when embedded
app.get('/agentik/*', (req, res) => {
  if (req.query.embed !== '1') {
    return res.redirect('/');
  }
  const agentikIndexPath = path.join(__dirname, 'agentik/dist/index.html');
  if (fs.existsSync(agentikIndexPath)) {
    res.sendFile(agentikIndexPath);
  } else {
    res.status(404).json({ error: 'Agentik build not found. Run npm run build first.' });
  }
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log('Pokeworld server running on http://localhost:' + PORT);
  console.log('Network access on http://0.0.0.0:' + PORT);
  console.log('Main site: http://localhost:' + PORT);
});
