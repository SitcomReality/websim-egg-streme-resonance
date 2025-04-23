import { CONFIG } from '../config/gameConfig.js';
import Vector2D from './vector2D.js';

export default class CollisionSystem {
    constructor() {
        // Keep track of recent collisions to prevent multiple hits
        this.recentCollisions = new Map();
        this.collisionCooldown = 500; // ms
    }
    
    checkBoundaryCollisions(player, width, height) {
        const padding = CONFIG.WORLD.BOUNDARY_PADDING;
        let collided = false;
        
        // Check left boundary
        if (player.position.x - player.size < padding) {
            player.position.x = padding + player.size;
            player.velocity.x = Math.abs(player.velocity.x) * 0.5; // Bounce with friction
            collided = true;
        }
        
        // Check right boundary
        if (player.position.x + player.size > width - padding) {
            player.position.x = width - padding - player.size;
            player.velocity.x = -Math.abs(player.velocity.x) * 0.5; // Bounce with friction
            collided = true;
        }
        
        // Check top boundary
        if (player.position.y - player.size < padding) {
            player.position.y = padding + player.size;
            player.velocity.y = Math.abs(player.velocity.y) * 0.5; // Bounce with friction
            collided = true;
        }
        
        // Check bottom boundary
        if (player.position.y + player.size > height - padding) {
            player.position.y = height - padding - player.size;
            player.velocity.y = -Math.abs(player.velocity.y) * 0.5; // Bounce with friction
            collided = true;
        }
        
        return collided;
    }
    
    checkResourceCollisions(player, resources) {
        const collisions = [];
        
        for (const resource of resources) {
            if (resource.collected) continue;
            
            const distance = new Vector2D(player.position.x, player.position.y)
                .distance(new Vector2D(resource.position.x, resource.position.y));
                
            if (distance < player.size + resource.size) {
                collisions.push(resource);
            }
        }
        
        return collisions;
    }
    
    checkObstacleCollisions(player, egg, obstacles) {
        const now = Date.now();
        let collided = false;
        
        for (const obstacle of obstacles) {
            // Get unique collision ID for this player-obstacle pair
            const collisionId = `player-${obstacle.position.x}-${obstacle.position.y}`;
            
            // Skip if on cooldown
            if (this.recentCollisions.has(collisionId) && 
                now - this.recentCollisions.get(collisionId) < this.collisionCooldown) {
                continue;
            }
            
            // Check distance
            const distance = new Vector2D(player.position.x, player.position.y)
                .distance(new Vector2D(obstacle.position.x, obstacle.position.y));
                
            if (distance < player.size + obstacle.size * 0.8) {
                // Handle collision
                this.resolveObstacleCollision(player, egg, obstacle);
                
                // Set cooldown
                this.recentCollisions.set(collisionId, now);
                
                collided = true;
            }
        }
        
        // Clean up old collision records
        for (const [id, time] of this.recentCollisions.entries()) {
            if (now - time > this.collisionCooldown * 2) {
                this.recentCollisions.delete(id);
            }
        }
        
        return collided;
    }
    
    resolveObstacleCollision(player, egg, obstacle) {
        // Calculate collision vector
        const collisionVector = new Vector2D(
            player.position.x - obstacle.position.x,
            player.position.y - obstacle.position.y
        );
        
        // Normalize
        collisionVector.normalize();
        
        // Push player away from obstacle
        player.position.x += collisionVector.x * 5;
        player.position.y += collisionVector.y * 5;
        
        // Reduce velocity
        const currentSpeed = Math.sqrt(
            player.velocity.x * player.velocity.x + 
            player.velocity.y * player.velocity.y
        );
        
        // Apply bounce in the opposite direction
        player.velocity.x = collisionVector.x * currentSpeed * 0.4;
        player.velocity.y = collisionVector.y * currentSpeed * 0.4;
        
        // Apply damage
        let damage = CONFIG.PLAYER.COLLISION_DAMAGE;
        
        // Higher damage if player was moving fast
        if (currentSpeed > player.speed * 1.5) {
            damage *= 1.5;
        }
        
        // Player takes damage, which may pass to egg
        const eggDamage = player.takeDamage(damage);
        
        // Apply damage to egg if necessary
        if (eggDamage > 0) {
            egg.takeDamage(eggDamage);
        }
        
        return { damage, eggDamage };
    }
}

