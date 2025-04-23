export default class EffectManager {
    constructor() {
        this.effects = [];
    }
    
    addEffect(type, options) {
        const effect = {
            type,
            options,
            time: 0,
            duration: options.duration || 1,
            completed: false
        };
        
        this.effects.push(effect);
        return this.effects.length - 1; // Return index for reference
    }
    
    update(deltaTime) {
        // Update all effects
        for (let i = this.effects.length - 1; i >= 0; i--) {
            const effect = this.effects[i];
            
            effect.time += deltaTime;
            
            // Mark as completed if duration exceeded
            if (effect.time >= effect.duration) {
                effect.completed = true;
                this.effects.splice(i, 1);
            }
        }
    }
    
    render(ctx, position) {
        // Render all active effects
        for (const effect of this.effects) {
            const progress = Math.min(1, effect.time / effect.duration);
            
            switch (effect.type) {
                case 'sparkle':
                    this.renderSparkle(ctx, position, effect.options, progress);
                    break;
                    
                case 'burst':
                    this.renderBurst(ctx, position, effect.options, progress);
                    break;
                    
                case 'shield':
                    this.renderShield(ctx, position, effect.options, progress);
                    break;
                    
                // Add more effect types as needed
            }
        }
    }
    
    renderSparkle(ctx, position, options, progress) {
        const particleCount = 8;
        const maxSize = 6;
        const maxDistance = 40;
        
        // Get fade in/out
        let alpha = 1;
        if (progress < 0.3) {
            alpha = progress / 0.3;
        } else if (progress > 0.7) {
            alpha = (1 - progress) / 0.3;
        }
        
        // Draw sparkle particles
        for (let i = 0; i < particleCount; i++) {
            const angle = (i / particleCount) * Math.PI * 2;
            const distance = progress * maxDistance;
            
            const x = position.x + Math.cos(angle) * distance;
            const y = position.y + Math.sin(angle) * distance;
            
            const size = maxSize * (1 - progress);
            
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fillStyle = `${options.color}${Math.floor(alpha * 255).toString(16).padStart(2, '0')}`;
            ctx.fill();
        }
    }
    
    renderBurst(ctx, position, options, progress) {
        const trailLength = 3;
        const maxSize = 30;
        
        // Get fade in/out
        let alpha = 1;
        if (progress < 0.2) {
            alpha = progress / 0.2;
        } else if (progress > 0.8) {
            alpha = (1 - progress) / 0.2;
        }
        
        // Draw burst wave
        ctx.beginPath();
        ctx.arc(position.x, position.y, maxSize * progress, 0, Math.PI * 2);
        ctx.lineWidth = 3 * (1 - progress);
        ctx.strokeStyle = `${options.color}${Math.floor(alpha * 255).toString(16).padStart(2, '0')}`;
        ctx.stroke();
        
        // Draw additional inner rings
        for (let i = 1; i <= trailLength; i++) {
            const innerProgress = Math.max(0, progress - (i * 0.2));
            
            if (innerProgress > 0) {
                ctx.beginPath();
                ctx.arc(position.x, position.y, maxSize * innerProgress, 0, Math.PI * 2);
                ctx.lineWidth = 2 * (1 - innerProgress);
                ctx.strokeStyle = `${options.color}${Math.floor(alpha * 0.7 * 255).toString(16).padStart(2, '0')}`;
                ctx.stroke();
            }
        }
    }
    
    renderShield(ctx, position, options, progress) {
        let alpha = 1;
        
        // Pulse effect
        const pulseRate = 2; // How many pulses during the effect
        const pulseProgress = (progress * pulseRate) % 1;
        const pulseScale = 1 + (Math.sin(pulseProgress * Math.PI * 2) * 0.1);
        
        // Fade in/out
        if (progress < 0.2) {
            alpha = progress / 0.2;
        } else if (progress > 0.8) {
            alpha = (1 - progress) / 0.2;
        }
        
        // Draw shield circle
        ctx.beginPath();
        ctx.arc(position.x, position.y, 35 * pulseScale, 0, Math.PI * 2);
        ctx.fillStyle = `${options.color}${Math.floor(alpha * 0.3 * 255).toString(16).padStart(2, '0')}`;
        ctx.fill();
        
        // Draw shield border
        ctx.beginPath();
        ctx.arc(position.x, position.y, 35 * pulseScale, 0, Math.PI * 2);
        ctx.lineWidth = 2;
        ctx.strokeStyle = `${options.color}${Math.floor(alpha * 0.7 * 255).toString(16).padStart(2, '0')}`;
        ctx.stroke();
    }
    
    clear() {
        this.effects = [];
    }
}

