import { CONFIG } from '../config/gameConfig.js';
import Vector2D from '../physics/vector2D.js';
import EffectManager from '../mechanics/effectManager.js';

export default class Player {
    constructor(x, y) {
        this.position = new Vector2D(x, y);
        this.velocity = new Vector2D(0, 0);
        this.size = CONFIG.PLAYER.SIZE;
        this.speed = CONFIG.PLAYER.SPEED;
        this.energy = CONFIG.PLAYER.MAX_ENERGY;
        this.maxEnergy = CONFIG.PLAYER.MAX_ENERGY;
        
        // Resources
        this.skyShards = 0;
        this.earthBlooms = 0;
        
        // Abilities
        this.abilities = {
            infusedBurst: {
                active: false,
                cooldown: false,
                cooldownTimer: 0,
                duration: 0
            },
            resonanceAegis: {
                active: false,
                cooldown: false,
                cooldownTimer: 0,
                duration: 0
            }
        };
        
        // Effects manager
        this.effectManager = new EffectManager();
    }
    
    update(deltaTime) {
        // Apply velocity to position
        this.position.x += this.velocity.x * this.speed * deltaTime;
        this.position.y += this.velocity.y * this.speed * deltaTime;
        
        // Natural energy decay
        this.energy = Math.max(0, this.energy - CONFIG.PLAYER.ENERGY_DECAY_RATE * deltaTime);
        
        // Update abilities
        this.updateAbilities(deltaTime);
        
        // Update effects
        this.effectManager.update(deltaTime);
    }
    
    render(ctx) {
        // Draw aegis shield if active
        if (this.abilities.resonanceAegis.active) {
            ctx.beginPath();
            ctx.arc(
                this.position.x, 
                this.position.y, 
                this.size * 1.5, 
                0, 
                Math.PI * 2
            );
            ctx.fillStyle = CONFIG.COLORS.AEGIS_SHIELD;
            ctx.fill();
        }
        
        // Draw player
        ctx.beginPath();
        ctx.arc(
            this.position.x, 
            this.position.y, 
            this.size, 
            0, 
            Math.PI * 2
        );
        ctx.fillStyle = CONFIG.COLORS.PLAYER;
        ctx.fill();
        
        // Draw burst trail if active
        if (this.abilities.infusedBurst.active) {
            ctx.beginPath();
            ctx.arc(
                this.position.x - this.velocity.x * 10, 
                this.position.y - this.velocity.y * 10, 
                this.size * 0.8, 
                0, 
                Math.PI * 2
            );
            ctx.fillStyle = CONFIG.COLORS.BURST_TRAIL;
            ctx.fill();
        }
        
        // Draw effects
        this.effectManager.render(ctx, this.position);
    }
    
    move(direction) {
        // Normalize direction vector
        if (direction.magnitude() > 0) {
            direction.normalize();
            
            // Apply speed modifiers
            const speedMultiplier = this.getSpeedMultiplier();
            
            this.velocity = direction.multiply(speedMultiplier);
        } else {
            this.velocity.x = 0;
            this.velocity.y = 0;
        }
    }
    
    getSpeedMultiplier() {
        let multiplier = 1;
        
        // Apply egg weight factor if carrying
        if (true) { // Always carrying egg in this game
            multiplier *= CONFIG.EGG.WEIGHT_FACTOR;
        }
        
        // Apply burst boost if active
        if (this.abilities.infusedBurst.active) {
            multiplier *= CONFIG.ABILITIES.INFUSED_BURST.SPEED_MULTIPLIER;
        }
        
        return multiplier;
    }
    
    collectResource(type) {
        if (type === 'skyShard') {
            this.skyShards++;
            this.energy = Math.min(this.maxEnergy, this.energy + CONFIG.RESOURCES.SKY_SHARD.ENERGY_VALUE);
            
            this.effectManager.addEffect('sparkle', {
                color: CONFIG.COLORS.SKY_SHARD,
                duration: 1
            });
            
            return true;
        } else if (type === 'earthBloom') {
            this.earthBlooms++;
            this.energy = Math.min(this.maxEnergy, this.energy + CONFIG.RESOURCES.EARTH_BLOOM.ENERGY_VALUE);
            
            this.effectManager.addEffect('sparkle', {
                color: CONFIG.COLORS.EARTH_BLOOM,
                duration: 1
            });
            
            return true;
        }
        
        return false;
    }
    
    useInfusedBurst() {
        if (
            !this.abilities.infusedBurst.active && 
            !this.abilities.infusedBurst.cooldown &&
            this.energy >= CONFIG.ABILITIES.INFUSED_BURST.ENERGY_COST
        ) {
            // Activate ability
            this.abilities.infusedBurst.active = true;
            this.abilities.infusedBurst.duration = CONFIG.ABILITIES.INFUSED_BURST.DURATION;
            
            // Consume energy
            this.energy -= CONFIG.ABILITIES.INFUSED_BURST.ENERGY_COST;
            
            // Add visual effect
            this.effectManager.addEffect('burst', {
                color: CONFIG.COLORS.SKY_SHARD,
                duration: CONFIG.ABILITIES.INFUSED_BURST.DURATION / 1000
            });
            
            return true;
        }
        
        return false;
    }
    
    useResonanceAegis() {
        if (
            !this.abilities.resonanceAegis.active && 
            !this.abilities.resonanceAegis.cooldown &&
            this.energy >= CONFIG.ABILITIES.RESONANCE_AEGIS.ENERGY_COST
        ) {
            // Activate ability
            this.abilities.resonanceAegis.active = true;
            this.abilities.resonanceAegis.duration = CONFIG.ABILITIES.RESONANCE_AEGIS.DURATION;
            
            // Consume energy
            this.energy -= CONFIG.ABILITIES.RESONANCE_AEGIS.ENERGY_COST;
            
            // Add visual effect
            this.effectManager.addEffect('shield', {
                color: CONFIG.COLORS.EARTH_BLOOM,
                duration: CONFIG.ABILITIES.RESONANCE_AEGIS.DURATION / 1000
            });
            
            return true;
        }
        
        return false;
    }
    
    updateAbilities(deltaTime) {
        // Convert deltaTime to ms for ability timers
        const dt = deltaTime * 1000;
        
        // Update Infused Burst
        if (this.abilities.infusedBurst.active) {
            this.abilities.infusedBurst.duration -= dt;
            
            if (this.abilities.infusedBurst.duration <= 0) {
                this.abilities.infusedBurst.active = false;
                this.abilities.infusedBurst.cooldown = true;
                this.abilities.infusedBurst.cooldownTimer = CONFIG.ABILITIES.INFUSED_BURST.COOLDOWN;
            }
        } else if (this.abilities.infusedBurst.cooldown) {
            this.abilities.infusedBurst.cooldownTimer -= dt;
            
            if (this.abilities.infusedBurst.cooldownTimer <= 0) {
                this.abilities.infusedBurst.cooldown = false;
            }
        }
        
        // Update Resonance Aegis
        if (this.abilities.resonanceAegis.active) {
            this.abilities.resonanceAegis.duration -= dt;
            
            if (this.abilities.resonanceAegis.duration <= 0) {
                this.abilities.resonanceAegis.active = false;
                this.abilities.resonanceAegis.cooldown = true;
                this.abilities.resonanceAegis.cooldownTimer = CONFIG.ABILITIES.RESONANCE_AEGIS.COOLDOWN;
            }
        } else if (this.abilities.resonanceAegis.cooldown) {
            this.abilities.resonanceAegis.cooldownTimer -= dt;
            
            if (this.abilities.resonanceAegis.cooldownTimer <= 0) {
                this.abilities.resonanceAegis.cooldown = false;
            }
        }
    }
    
    takeDamage(amount) {
        // Apply damage reduction if aegis is active
        if (this.abilities.resonanceAegis.active) {
            amount *= (1 - CONFIG.ABILITIES.RESONANCE_AEGIS.DAMAGE_REDUCTION);
        }
        
        // Energy serves as a buffer before the egg takes damage
        if (this.energy >= amount) {
            this.energy -= amount;
            return 0; // No damage to egg
        } else {
            const remainingDamage = amount - this.energy;
            this.energy = 0;
            return remainingDamage; // Damage passed to egg
        }
    }
    
    reset() {
        this.position = new Vector2D(CONFIG.GAME.WIDTH / 2, CONFIG.GAME.HEIGHT / 2);
        this.velocity = new Vector2D(0, 0);
        this.energy = CONFIG.PLAYER.MAX_ENERGY;
        this.skyShards = 0;
        this.earthBlooms = 0;
        
        // Reset abilities
        this.abilities.infusedBurst.active = false;
        this.abilities.infusedBurst.cooldown = false;
        this.abilities.resonanceAegis.active = false;
        this.abilities.resonanceAegis.cooldown = false;
        
        // Clear effects
        this.effectManager.clear();
    }
}

