import Vector2D from '../physics/vector2D.js';

export default class InputHandler {
    constructor(player) {
        this.player = player;
        this.keys = {
            ArrowUp: false,
            ArrowDown: false,
            ArrowLeft: false,
            ArrowRight: false,
            w: false,
            a: false,
            s: false,
            d: false,
            ' ': false,   // Space for burst
            Shift: false  // Shift for aegis
        };
        
        // Movement vector
        this.movementVector = new Vector2D(0, 0);
        
        // Set up event listeners
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Keyboard events
        window.addEventListener('keydown', e => this.handleKeyDown(e));
        window.addEventListener('keyup', e => this.handleKeyUp(e));
        
        // Touch events for mobile
        document.getElementById('game-canvas').addEventListener('touchstart', e => this.handleTouchStart(e));
        document.getElementById('game-canvas').addEventListener('touchmove', e => this.handleTouchMove(e));
        document.getElementById('game-canvas').addEventListener('touchend', e => this.handleTouchEnd(e));
        
        // Mouse events for click-to-move
        document.getElementById('game-canvas').addEventListener('mousedown', e => this.handleMouseDown(e));
        document.getElementById('game-canvas').addEventListener('mousemove', e => this.handleMouseMove(e));
        document.getElementById('game-canvas').addEventListener('mouseup', e => this.handleMouseUp(e));
        
        // Game loop to update movement
        this.updateInterval = setInterval(() => this.update(), 1000 / 60);
    }
    
    handleKeyDown(e) {
        // Only handle keys we care about
        if (this.keys.hasOwnProperty(e.key)) {
            this.keys[e.key] = true;
            e.preventDefault();
            
            // Special key actions
            if (e.key === ' ') {
                this.player.useInfusedBurst();
            } else if (e.key === 'Shift') {
                this.player.useResonanceAegis();
            }
        }
    }
    
    handleKeyUp(e) {
        // Only handle keys we care about
        if (this.keys.hasOwnProperty(e.key)) {
            this.keys[e.key] = false;
            e.preventDefault();
        }
    }
    
    // Touch handling (basic implementation)
    handleTouchStart(e) {
        e.preventDefault();
        // Implement touch controls if needed
    }
    
    handleTouchMove(e) {
        e.preventDefault();
        // Implement touch controls if needed
    }
    
    handleTouchEnd(e) {
        e.preventDefault();
        // Implement touch controls if needed
    }
    
    // Mouse handling (basic implementation)
    handleMouseDown(e) {
        // Implement mouse controls if needed
    }
    
    handleMouseMove(e) {
        // Implement mouse controls if needed
    }
    
    handleMouseUp(e) {
        // Implement mouse controls if needed
    }
    
    update() {
        // Calculate movement vector from keys
        this.movementVector.x = 0;
        this.movementVector.y = 0;
        
        // Up
        if (this.keys.ArrowUp || this.keys.w) {
            this.movementVector.y -= 1;
        }
        
        // Down
        if (this.keys.ArrowDown || this.keys.s) {
            this.movementVector.y += 1;
        }
        
        // Left
        if (this.keys.ArrowLeft || this.keys.a) {
            this.movementVector.x -= 1;
        }
        
        // Right
        if (this.keys.ArrowRight || this.keys.d) {
            this.movementVector.x += 1;
        }
        
        // Apply movement to player
        this.player.move(this.movementVector);
    }
    
    destroy() {
        // Clean up interval
        clearInterval(this.updateInterval);
        
        // Remove event listeners if needed
    }
}

