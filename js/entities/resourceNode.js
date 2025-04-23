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

        // Check boundaries and reverse direction
        if (this.pulseScale > 1.2) {
            this.pulseScale = 1.2; // Clamp to max
            this.pulseDirection = -1; // Reverse direction
        } else if (this.pulseScale < 0.8) {
            this.pulseScale = 0.8; // Clamp to min
            this.pulseDirection = 1; // Reverse direction
        }

        // Update spawn animation
        if (!this.fullySpawned) {
            this.spawnTime += deltaTime;
            if (this.spawnTime >= 1) { // Allow nodes to become collectible after 1 second
                this.fullySpawned = true;
                this.spawnTime = 1; // Cap spawnTime
            }
        }
    }

    render(ctx) {
        // Skip rendering if collected
        if (this.collected) return;

        // Calculate spawn scale - ensures it's between 0 and 1
        const spawnScale = this.fullySpawned ? 1 : Math.min(1, Math.max(0, this.spawnTime));
        // Calculate final scale - pulseScale should be >= 0.8, spawnScale >= 0
        const finalScale = this.pulseScale * spawnScale;

        // Set color based on type
        const color = this.type === 'skyShard'
            ? CONFIG.COLORS.SKY_SHARD
            : CONFIG.COLORS.EARTH_BLOOM;

        // Draw based on type, passing the calculated finalScale
        if (this.type === 'skyShard') {
            this.renderSkyShard(ctx, color, finalScale);
        } else {
            this.renderEarthBloom(ctx, color, finalScale);
        }
    }

    renderSkyShard(ctx, color, scale) {
        // Add safety clamp for scale, though theoretically shouldn't be needed now
        const safeScale = Math.max(0, scale);

        const size = this.size * safeScale;

        // Check if size is valid before drawing
        if (size <= 0) {
             // console.warn(`Skipping renderSkyShard due to non-positive size. Original scale: ${scale}`);
             return; // Don't draw if size is zero or negative
        }

        ctx.save();
        ctx.translate(this.position.x, this.position.y);

        // Draw the shard
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.lineTo(size / 2, 0);
        ctx.lineTo(0, size);
        ctx.lineTo(-size / 2, 0);
        ctx.closePath();

        ctx.fillStyle = color;
        ctx.fill();

        // Draw glow
        const glowRadius = size * 1.2;
        if (glowRadius > 0) { // Check glow radius
             ctx.beginPath();
             ctx.arc(0, 0, glowRadius, 0, Math.PI * 2);
             ctx.fillStyle = `${color}33`; // 20% opacity
             ctx.fill();
        }

        ctx.restore();
    }

    renderEarthBloom(ctx, color, scale) {
        // Add safety clamp for scale
        const safeScale = Math.max(0, scale);

        const size = this.size * safeScale;

        // Check if size is valid before drawing
        if (size <= 0) {
             // console.warn(`Skipping renderEarthBloom due to non-positive size. Original scale: ${scale}`);
             return; // Don't draw if size is zero or negative
        }

        ctx.save();
        ctx.translate(this.position.x, this.position.y);

        // Draw the bloom center
        const bloomRadius = size * 0.8;
        if (bloomRadius > 0) {
             ctx.beginPath();
             ctx.arc(0, 0, bloomRadius, 0, Math.PI * 2);
             ctx.fillStyle = color;
             ctx.fill();
        } else {
             // This case should not happen if size > 0, but good practice
             ctx.restore();
             return;
        }


        // Draw petals
        const petalCount = 6;
        const petalSize = size * 0.5;

        if (petalSize > 0) {
            for (let i = 0; i < petalCount; i++) {
                const angle = (i / petalCount) * Math.PI * 2;
                const x = Math.cos(angle) * size * 0.5;
                const y = Math.sin(angle) * size * 0.5;

                ctx.beginPath();
                // Use petalSize for ellipse radii
                ctx.ellipse(x, y, petalSize, petalSize * 0.6, angle, 0, Math.PI * 2);
                ctx.fillStyle = '#a2d896'; // Lighter green
                ctx.fill();
            }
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