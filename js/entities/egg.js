import { CONFIG } from '../config/gameConfig.js';
import Vector2D from '../physics/vector2D.js';

export default class Egg {
    constructor(player) {
        this.player = player;
        this.position = new Vector2D(0, 0);
        this.offset = new Vector2D(0, -20); // Offset from player
        this.size = CONFIG.EGG.SIZE;
        this.health = CONFIG.EGG.MAX_HEALTH;
        this.maxHealth = CONFIG.EGG.MAX_HEALTH;
        this.isVibrating = false;
        this.vibrationIntensity = 0;
        this.vibrationTime = 0;
    }
    
    update(deltaTime) {
        // Follow player with offset
        this.position.x = this.player.position.x + this.offset.x;
        this.position.y = this.player.position.y + this.offset.y;
        
        // Update vibration effect if active
        if (this.isVibrating) {
            this.vibrationTime -= deltaTime;
            
            if (this.vibrationTime <= 0) {
                this.isVibrating = false;
                this.vibrationIntensity = 0;
            }
        }
    }
    
    render(ctx) {
        // Add vibration effect if active
        let drawX = this.position.x;
        let drawY = this.position.y;
        
        if (this.isVibrating) {
            drawX += (Math.random() - 0.5) * this.vibrationIntensity;
            drawY += (Math.random() - 0.5) * this.vibrationIntensity;
        }
        
        // Draw egg
        ctx.beginPath();
        ctx.ellipse(
            drawX, 
            drawY, 
            this.size * 0.7, 
            this.size, 
            0, 
            0, 
            Math.PI * 2
        );
        ctx.fillStyle = CONFIG.COLORS.EGG;
        ctx.fill();
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Draw egg glow based on health
        const glowAlpha = (this.health / this.maxHealth) * 0.5;
        ctx.beginPath();
        ctx.ellipse(
            drawX, 
            drawY, 
            this.size * 0.9, 
            this.size * 1.2, 
            0, 
            0, 
            Math.PI * 2
        );
        ctx.strokeStyle = `rgba(212, 175, 55, ${glowAlpha})`;
        ctx.lineWidth = 3;
        ctx.stroke();
    }
    
    takeDamage(amount) {
        this.health = Math.max(0, this.health - amount);
        
        // Trigger vibration effect
        this.startVibration(amount / 5, 0.5);
        
        return this.health;
    }
    
    startVibration(intensity, duration) {
        this.isVibrating = true;
        this.vibrationIntensity = Math.min(10, intensity);
        this.vibrationTime = duration;
    }
    
    heal(amount) {
        this.health = Math.min(this.maxHealth, this.health + amount);
        return this.health;
    }
    
    reset() {
        this.health = this.maxHealth;
        this.isVibrating = false;
    }
}

