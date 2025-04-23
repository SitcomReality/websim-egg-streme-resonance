import { CONFIG } from '../config/gameConfig.js';
import Obstacle from './obstacle.js';
import ResourceNodeCluster from './resourceNodeCluster.js';
import Vector2D from '../physics/vector2D.js';

export default class World {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.obstacles = [];
        this.resourceNodeClusters = [];
        this.background = this.generateBackground();
        
        this.initWorld();
    }
    
    initWorld() {
        // Create obstacles
        this.generateObstacles();
        
        // Create resource node clusters
        this.generateResourceNodeClusters();
    }
    
    generateBackground() {
        // Create an offscreen canvas for the background
        const canvas = document.createElement('canvas');
        canvas.width = this.width;
        canvas.height = this.height;
        const ctx = canvas.getContext('2d');
        
        // Fill background
        ctx.fillStyle = '#16213e';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw grid
        ctx.strokeStyle = '#1e2a4e';
        ctx.lineWidth = 1;
        
        const gridSize = 100;
        
        // Draw vertical lines
        for (let x = 0; x <= canvas.width; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }
        
        // Draw horizontal lines
        for (let y = 0; y <= canvas.height; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }
        
        // Draw some subtle atmosphere elements
        for (let i = 0; i < 50; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const radius = Math.random() * 3 + 1;
            
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(138, 233, 255, ${Math.random() * 0.2})`;
            ctx.fill();
        }
        
        return canvas;
    }
    
    generateObstacles() {
        const padding = CONFIG.WORLD.BOUNDARY_PADDING;
        const count = CONFIG.WORLD.OBSTACLE_COUNT;
        
        for (let i = 0; i < count; i++) {
            let validPosition = false;
            let position;
            
            // Try to find a valid position that doesn't overlap with existing obstacles
            let attempts = 0;
            
            while (!validPosition && attempts < 20) {
                position = new Vector2D(
                    padding + Math.random() * (this.width - padding * 2),
                    padding + Math.random() * (this.height - padding * 2)
                );
                
                // Check if too close to center (player spawn)
                const distToCenter = position.distance(new Vector2D(this.width/2, this.height/2));
                
                if (distToCenter < 150) {
                    attempts++;
                    continue;
                }
                
                // Check if too close to other obstacles
                validPosition = true;
                for (const obstacle of this.obstacles) {
                    const dist = position.distance(obstacle.position);
                    if (dist < obstacle.size * 2.5) {
                        validPosition = false;
                        break;
                    }
                }
                
                attempts++;
            }
            
            if (validPosition) {
                const size = 30 + Math.random() * 50;
                const obstacle = new Obstacle(position.x, position.y, size);
                this.obstacles.push(obstacle);
            }
        }
    }
    
    generateResourceNodeClusters() {
        const padding = CONFIG.WORLD.BOUNDARY_PADDING;
        const count = CONFIG.WORLD.RESOURCE_NODE_COUNT;
        
        for (let i = 0; i < count; i++) {
            let validPosition = false;
            let position;
            
            // Try to find a valid position that doesn't overlap with existing obstacles
            let attempts = 0;
            
            while (!validPosition && attempts < 20) {
                position = new Vector2D(
                    padding + Math.random() * (this.width - padding * 2),
                    padding + Math.random() * (this.height - padding * 2)
                );
                
                // Check if too close to center (player spawn)
                const distToCenter = position.distance(new Vector2D(this.width/2, this.height/2));
                
                if (distToCenter < 100) {
                    attempts++;
                    continue;
                }
                
                // Check if too close to other resource nodes or obstacles
                validPosition = true;
                
                for (const obstacle of this.obstacles) {
                    const dist = position.distance(obstacle.position);
                    if (dist < obstacle.size + 80) {
                        validPosition = false;
                        break;
                    }
                }
                
                if (validPosition) {
                    for (const cluster of this.resourceNodeClusters) {
                        const dist = position.distance(cluster.position);
                        if (dist < 150) {
                            validPosition = false;
                            break;
                        }
                    }
                }
                
                attempts++;
            }
            
            if (validPosition) {
                // Randomly determine type (slightly favor sky shards)
                const type = Math.random() < 0.6 ? 'skyShard' : 'earthBloom';
                
                const cluster = new ResourceNodeCluster(position.x, position.y, type);
                this.resourceNodeClusters.push(cluster);
            }
        }
    }
    
    update(deltaTime) {
        // Update obstacles
        for (const obstacle of this.obstacles) {
            obstacle.update(deltaTime);
        }
        
        // Update resource node clusters
        for (const cluster of this.resourceNodeClusters) {
            cluster.update(deltaTime);
        }
    }
    
    render(ctx) {
        // Draw background
        ctx.drawImage(this.background, 0, 0);
        
        // Draw resource node clusters
        for (const cluster of this.resourceNodeClusters) {
            cluster.render(ctx);
        }
        
        // Draw obstacles
        for (const obstacle of this.obstacles) {
            obstacle.render(ctx);
        }
    }
    
    reset() {
        this.obstacles = [];
        this.resourceNodeClusters = [];
        this.initWorld();
    }
}

