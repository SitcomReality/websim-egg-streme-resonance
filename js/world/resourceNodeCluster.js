import { CONFIG } from '../config/gameConfig.js';
import ResourceNode from '../entities/resourceNode.js';
import Vector2D from '../physics/vector2D.js';

export default class ResourceNodeCluster {
    constructor(x, y, primaryType) {
        this.position = new Vector2D(x, y);
        this.primaryType = primaryType;
        this.secondaryType = primaryType === 'skyShard' ? 'earthBloom' : 'skyShard';
        this.nodes = [];
        this.radius = 70;
        this.pulseScale = 1;
        this.pulseDirection = 0.2;
        
        this.generateNodes();
    }
    
    generateNodes() {
        // Create 3-5 primary resource nodes
        const primaryCount = Math.floor(Math.random() * 3) + 3;
        
        for (let i = 0; i < primaryCount; i++) {
            const angle = (i / primaryCount) * Math.PI * 2;
            const distance = Math.random() * (this.radius * 0.7) + (this.radius * 0.3);
            
            const x = this.position.x + Math.cos(angle) * distance;
            const y = this.position.y + Math.sin(angle) * distance;
            
            this.nodes.push(new ResourceNode(x, y, this.primaryType));
        }
        
        // Maybe add 1-2 secondary resource nodes
        if (Math.random() < 0.7) {
            const secondaryCount = Math.floor(Math.random() * 2) + 1;
            
            for (let i = 0; i < secondaryCount; i++) {
                const angle = Math.random() * Math.PI * 2;
                const distance = Math.random() * (this.radius * 0.6) + (this.radius * 0.2);
                
                const x = this.position.x + Math.cos(angle) * distance;
                const y = this.position.y + Math.sin(angle) * distance;
                
                this.nodes.push(new ResourceNode(x, y, this.secondaryType));
            }
        }
    }
    
    update(deltaTime) {
        // Update all nodes
        for (const node of this.nodes) {
            node.update(deltaTime);
        }
        
        // Update pulse animation
        this.pulseScale += this.pulseDirection * deltaTime * 0.3;
        
        if (this.pulseScale > 1.3) {
            this.pulseScale = 1.3;
            this.pulseDirection = -0.2;
        } else if (this.pulseScale < 0.7) {
            this.pulseScale = 0.7;
            this.pulseDirection = 0.2;
        }
    }
    
    render(ctx) {
        // Draw cluster area indicator
        ctx.beginPath();
        ctx.arc(
            this.position.x, 
            this.position.y, 
            this.radius * this.pulseScale, 
            0, 
            Math.PI * 2
        );
        
        const color = this.primaryType === 'skyShard' 
            ? CONFIG.COLORS.SKY_SHARD 
            : CONFIG.COLORS.EARTH_BLOOM;
        
        ctx.fillStyle = `${color}1A`; // 10% opacity
        ctx.fill();
        
        ctx.strokeStyle = `${color}33`; // 20% opacity
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Draw all nodes
        for (const node of this.nodes) {
            node.render(ctx);
        }
    }
    
    // Get all active (non-collected) nodes
    getActiveNodes() {
        return this.nodes.filter(node => !node.collected);
    }
    
    // Replenish nodes if needed
    replenishNodes() {
        // Count active nodes of primary type
        const activePrimaryNodes = this.nodes.filter(
            node => !node.collected && node.type === this.primaryType
        ).length;
        
        // If no primary nodes left, add a new one
        if (activePrimaryNodes === 0 && Math.random() < 0.3) {
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * (this.radius * 0.7) + (this.radius * 0.3);
            
            const x = this.position.x + Math.cos(angle) * distance;
            const y = this.position.y + Math.sin(angle) * distance;
            
            this.nodes.push(new ResourceNode(x, y, this.primaryType));
            return true;
        }
        
        return false;
    }
}

