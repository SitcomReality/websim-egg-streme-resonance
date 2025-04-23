import { CONFIG } from '../config/gameConfig.js';
import Player from '../entities/player.js';
import Egg from '../entities/egg.js';
import World from '../world/world.js';
import ResourceManager from '../mechanics/resourceManager.js';
import CollisionSystem from '../physics/collisionSystem.js';
import UIManager from '../ui/uiManager.js';
import GameStateManager from './gameStateManager.js';
import ScoreManager from './scoreManager.js';
import InputHandler from '../input/inputHandler.js';

export default class Game {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.lastTime = 0;
        this.isRunning = false;
        this.stateManager = new GameStateManager();
        this.scoreManager = new ScoreManager();
    }

    init(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        
        // Set canvas dimensions
        this.canvas.width = CONFIG.GAME.WIDTH;
        this.canvas.height = CONFIG.GAME.HEIGHT;
        
        // Initialize core game components
        this.world = new World(CONFIG.GAME.WIDTH, CONFIG.GAME.HEIGHT);
        this.player = new Player(
            CONFIG.GAME.WIDTH / 2, 
            CONFIG.GAME.HEIGHT / 2
        );
        this.egg = new Egg(this.player);
        
        // Initialize mechanics
        this.resourceManager = new ResourceManager(this.world);
        this.collisionSystem = new CollisionSystem();
        
        // Initialize UI
        this.uiManager = new UIManager(this.player, this.egg, this.scoreManager);
        
        // Initialize input handler
        this.inputHandler = new InputHandler(this.player);
        
        // Set initial state
        this.stateManager.setState('playing');
        
        console.log('Game initialized');
    }

    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.lastTime = performance.now();
            this.loop(this.lastTime);
            
            // Spawn initial resources
            this.resourceManager.spawnInitialResources();
            
            console.log('Game started');
        }
    }

    loop(timestamp) {
        if (!this.isRunning) return;
        
        // Calculate delta time in seconds
        const deltaTime = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;
        
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Update game state
        this.update(deltaTime);
        
        // Render game
        this.render();
        
        // Schedule next frame
        requestAnimationFrame(this.loop.bind(this));
    }

    update(deltaTime) {
        if (this.stateManager.currentState === 'playing') {
            // Update world entities
            this.world.update(deltaTime);
            
            // Update player and egg
            this.player.update(deltaTime);
            this.egg.update(deltaTime);
            
            // Handle resource spawning and collection
            this.resourceManager.update(deltaTime, this.player);
            
            // Check collisions
            this.handleCollisions();
            
            // Update UI
            this.uiManager.update();
            
            // Check game over conditions
            this.checkGameOver();
        }
    }

    render() {
        // Render world
        this.world.render(this.ctx);
        
        // Render resources
        this.resourceManager.render(this.ctx);
        
        // Render player and egg
        this.player.render(this.ctx);
        this.egg.render(this.ctx);
    }

    handleCollisions() {
        // Player with world boundaries
        this.collisionSystem.checkBoundaryCollisions(
            this.player, 
            this.canvas.width, 
            this.canvas.height
        );
        
        // Player with resource nodes
        this.collisionSystem.checkResourceCollisions(
            this.player, 
            this.resourceManager.resources
        );
        
        // Player/Egg with obstacles
        this.collisionSystem.checkObstacleCollisions(
            this.player,
            this.egg, 
            this.world.obstacles
        );
    }

    checkGameOver() {
        if (this.egg.health <= 0) {
            this.endGame('Your egg was destroyed!');
        }
    }

    endGame(message) {
        this.isRunning = false;
        this.stateManager.setState('gameOver');
        
        // Update UI for game over screen
        document.getElementById('game-screen').classList.remove('active');
        document.getElementById('game-over-screen').classList.add('active');
        document.getElementById('game-over-message').textContent = message;
        document.getElementById('final-score').textContent = `Final Score: ${this.scoreManager.getScore()}`;
        
        console.log('Game ended:', message);
    }

    reset() {
        // Reset all game components
        this.player.reset();
        this.egg.reset();
        this.world.reset();
        this.resourceManager.reset();
        this.scoreManager.reset();
        this.stateManager.setState('playing');
        
        console.log('Game reset');
    }
}

