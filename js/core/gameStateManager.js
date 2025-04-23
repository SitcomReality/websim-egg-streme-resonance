export default class GameStateManager {
    constructor() {
        this.states = {
            splash: 'splash',
            playing: 'playing',
            paused: 'paused',
            gameOver: 'gameOver'
        };
        
        this.currentState = this.states.splash;
    }
    
    setState(state) {
        if (this.states[state]) {
            this.currentState = this.states[state];
            console.log(`Game state changed to: ${state}`);
            
            // Dispatch event for state change
            const event = new CustomEvent('gamestatechange', { 
                detail: { state: this.currentState } 
            });
            document.dispatchEvent(event);
            
            return true;
        }
        
        console.error(`Invalid game state: ${state}`);
        return false;
    }
    
    isState(state) {
        return this.currentState === this.states[state];
    }
}

