import { CONFIG } from '../config/gameConfig.js';
import Vector2D from '../physics/vector2D.js';

export default class ResourceNode {
    constructor(x, y, type) {
        this.position = new Vector2D(x, y);
        this.type = type; // 'skyShard' or 'earthBloom'
        this.size = type === 'skyShard' 
            ? CONFIG.RESOURCES.SKY_SHARD.SIZE 
            : CONFIG.RESOURCES.EARTH_BLOOM.SIZE;
        this.collected = false;
        this.pulseScale = 1;
        this.pulseDirection = 1;
        this.spawnTime = 0;
        this.fullySpawned = false;
    }
    
    update(deltaTime) {
        // Update pulse animation
        this.pulseScale += this.pulseDirection * deltaTime;
        
        if (this.pulseScale > 1.2) {
            this.pulseScale = 1.2;
            this.pulseDirection = -1;
        } else if (this.pulseScale < 0.8) {
            this.pulseScale = 0.8;
            this.pulseDirection = 1;
        }
        
        // Update spawn animation
        if (!this.fullySpawned) {
            this.spawnTime += deltaTime;
            if (this.spawnTime >= 1) {
                this.fullySpawned = true;
            }
        }
    }
    
    render(ctx) {
        // Skip rendering if collected
        if (this.collected) return;
        
        // Calculate spawn scale
        const spawnScale = this.fullySpawned ? 1 : Math.min(1, this.spawnTime);
        const finalScale = this.pulseScale * spawnScale;
        
        // Set color based on type
        const color = this.type === 'skyShard' 
            ? CONFIG.COLORS.SKY_SHARD 
            : CONFIG.COLORS.EARTH_BLOOM;
        
        // Draw based on type
        if (this.type === 'skyShard') {
            this.renderSkyShard(ctx, color, finalScale);
        } else {
            this.renderEarthBloom(ctx, color, finalScale);
        }
    }
    
    renderSkyShard(ctx, color, scale) {
        const size = this.size * scale;
        
        ctx.save();
        ctx.translate(this.position.x, this.position.y);
        
        // Draw the shard
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.lineTo(size/2, 0);
        ctx.lineTo(0, size);
        ctx.lineTo(-size/2, 0);
        ctx.closePath();
        
        ctx.fillStyle = color;
        ctx.fill();
        
        // Draw glow
        ctx.beginPath();
        ctx.arc(0, 0, size * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `${color}33`; // 20% opacity
        ctx.fill();
        
        ctx.restore();
    }
    
    renderEarthBloom(ctx, color, scale) {
        const size = this.size * scale;
        
        ctx.save();
        ctx.translate(this.position.x, this.position.y);
        
        // Draw the bloom
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        
        // Draw petals
        const petalCount = 6;
        const petalSize = size * 0.5;
        
        for (let i = 0; i < petalCount; i++) {
            const angle = (i / petalCount) * Math.PI * 2;
            const x = Math.cos(angle) * size * 0.5;
            const y = Math.sin(angle) * size * 0.5;
            
            ctx.beginPath();
            ctx.ellipse(x, y, petalSize, petalSize * 0.6, angle, 0, Math.PI * 2);
            ctx.fillStyle = '#a2d896'; // Lighter green
            ctx.fill();
        }
        
        ctx.restore();
    }
    
    collect() {
        if (!this.collected && this.fullySpawned) {
            this.collected = true;
            return true;
        }
        return false;
    }
}

