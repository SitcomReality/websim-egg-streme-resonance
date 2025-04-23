import Game from './core/game.js';
import { loadAssets } from './utils/assetLoader.js';
import { CONFIG } from './config/gameConfig.js';

document.addEventListener('DOMContentLoaded', () => {
    const game = new Game();
    
    // Handle splash screen
    document.getElementById('start-game').addEventListener('click', () => {
        document.getElementById('splash-screen').classList.remove('active');
        document.getElementById('game-screen').classList.add('active');
        
        // Initialize and start the game
        initGame(game);
    });
    
    // Handle game restart
    document.getElementById('restart-game').addEventListener('click', () => {
        document.getElementById('game-over-screen').classList.remove('active');
        document.getElementById('game-screen').classList.add('active');
        
        // Reset and restart the game
        game.reset();
        game.start();
    });
    
    // Initialize ability buttons
    document.getElementById('burst-ability').addEventListener('click', () => {
        game.player.useInfusedBurst();
    });
    
    document.getElementById('aegis-ability').addEventListener('click', () => {
        game.player.useResonanceAegis();
    });
});

async function initGame(game) {
    try {
        // Load all game assets
        await loadAssets();
        
        // Initialize the game with the canvas
        const canvas = document.getElementById('game-canvas');
        game.init(canvas);
        
        // Start the game
        game.start();
        
        console.log('Game started successfully!');
    } catch (error) {
        console.error('Error initializing game:', error);
    }
}

