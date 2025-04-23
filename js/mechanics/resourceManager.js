import { CONFIG } from '../config/gameConfig.js';
import ResourceNode from '../entities/resourceNode.js';
import Vector2D from '../physics/vector2D.js';

export default class ResourceManager {
    constructor(world) {
        this.world = world;
        this.resources = [];
        this.spawnTimers = {
            skyShard: 0,
            earthBloom: 0
        };
    }
    
    spawnInitialResources() {
        // Initial resources are already in the world via ResourceNodeClusters
        this.refreshResourcesList();
    }
    
    refreshResourcesList() {
        // Clear existing list
        this.resources = [];
        
        // Add all active nodes from clusters
        for (const cluster of this.world.resourceNodeClusters) {
            for (const node of cluster.getActiveNodes()) {
                this.resources.push(node);
            }
        }
    }
    
    update(deltaTime, player) {
        // Update all resources
        for (const resource of this.resources) {
            resource.update(deltaTime);
        }
        
        // Update spawn timers
        this.updateSpawnTimers(deltaTime);
        
        // Try to replenish resource nodes in clusters
        this.replenishResourceNodes();
        
        // Check for collection
        this.checkResourceCollection(player);
    }
    
    updateSpawnTimers(deltaTime) {
        // Convert deltaTime to ms
        const dt = deltaTime * 1000;
        
        // Update Sky Shard timer
        this.spawnTimers.skyShard += dt;
        if (this.spawnTimers.skyShard >= CONFIG.RESOURCES.SKY_SHARD.SPAWN_RATE) {
            this.spawnTimers.skyShard = 0;
            this.trySpawnResource('skyShard');
        }
        
        // Update Earth Bloom timer
        this.spawnTimers.earthBloom += dt;
        if (this.spawnTimers.earthBloom >= CONFIG.RESOURCES.EARTH_BLOOM.SPAWN_RATE) {
            this.spawnTimers.earthBloom = 0;
            this.trySpawnResource('earthBloom');
        }
    }
    
    trySpawnResource(type) {
        // Count current resources of this type
        const currentCount = this.resources.filter(r => r.type === type && !r.collected).length;
        
        // Check if we're at the max
        const maxCount = type === 'skyShard' 
            ? CONFIG.RESOURCES.SKY_SHARD.MAX_ON_MAP 
            : CONFIG.RESOURCES.EARTH_BLOOM.MAX_ON_MAP;
            
        if (currentCount >= maxCount) {
            return false;
        }
        
        // Try to find a cluster that can spawn this type
        const eligibleClusters = this.world.resourceNodeClusters.filter(
            cluster => cluster.primaryType === type || cluster.secondaryType === type
        );
        
        if (eligibleClusters.length > 0) {
            // Randomly select a cluster
            const cluster = eligibleClusters[Math.floor(Math.random() * eligibleClusters.length)];
            
            // Try to add a node
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * (cluster.radius * 0.7) + (cluster.radius * 0.3);
            
            const x = cluster.position.x + Math.cos(angle) * distance;
            const y = cluster.position.y + Math.sin(angle) * distance;
            
            const newNode = new ResourceNode(x, y, type);
            cluster.nodes.push(newNode);
            this.resources.push(newNode);
            
            return true;
        }
        
        return false;
    }
    
    replenishResourceNodes() {
        let resourcesChanged = false;
        
        // Try to replenish resources in each cluster
        for (const cluster of this.world.resourceNodeClusters) {
            if (cluster.replenishNodes()) {
                resourcesChanged = true;
            }
        }
        
        // If resources changed, refresh our list
        if (resourcesChanged) {
            this.refreshResourcesList();
        }
    }
    
    checkResourceCollection(player) {
        let collected = false;
        
        // Check each resource
        for (let i = this.resources.length - 1; i >= 0; i--) {
            const resource = this.resources[i];
            
            // Skip if already collected
            if (resource.collected) continue;
            
            // Check if player is close enough
            const distance = new Vector2D(player.position.x, player.position.y)
                .distance(new Vector2D(resource.position.x, resource.position.y));
            
            if (distance < player.size + resource.size) {
                // Collect the resource
                if (resource.collect()) {
                    player.collectResource(resource.type);
                    collected = true;
                }
            }
        }
        
        return collected;
    }
    
    render(ctx) {
        // Rendering is handled by the World class via ResourceNodeClusters
    }
    
    reset() {
        this.resources = [];
        this.spawnTimers = {
            skyShard: 0,
            earthBloom: 0
        };
    }
}

