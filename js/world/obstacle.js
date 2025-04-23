import { CONFIG } from '../config/gameConfig.js';
import Vector2D from '../physics/vector2D.js';

export default class Obstacle {
    constructor(x, y, size) {
        this.position = new Vector2D(x, y);
        this.size = size;
        this.rotation = Math.random() * Math.PI;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
        this.pointCount = Math.floor(Math.random() * 3) + 5; // 5-7 points
        this.points = this.generatePoints();
    }
    
    generatePoints() {
        const points = [];
        const angleStep = (Math.PI * 2) / this.pointCount;
        
        for (let i = 0; i < this.pointCount; i++) {
            const angle = i * angleStep;
            // Vary the radius slightly for each point
            const radius = this.size * (0.8 + Math.random() * 0.4);
            
            points.push({
                x: Math.cos(angle) * radius,
                y: Math.sin(angle) * radius
            });
        }
        
        return points;
    }
    
    update(deltaTime) {
        // Rotate the obstacle
        this.rotation += this.rotationSpeed * deltaTime;
    }
    
    render(ctx) {
        ctx.save();
        ctx.translate(this.position.x, this.position.y);
        ctx.rotate(this.rotation);
        
        // Draw obstacle
        ctx.beginPath();
        ctx.moveTo(this.points[0].x, this.points[0].y);
        
        for (let i = 1; i < this.points.length; i++) {
            ctx.lineTo(this.points[i].x, this.points[i].y);
        }
        
        ctx.closePath();
        ctx.fillStyle = CONFIG.COLORS.OBSTACLE;
        ctx.fill();
        
        // Draw inner pattern
        ctx.beginPath();
        ctx.arc(0, 0, this.size * 0.5, 0, Math.PI * 2);
        ctx.strokeStyle = '#555555';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.restore();
    }
    
    // Method to check if a point is inside the obstacle (for collision detection)
    containsPoint(x, y) {
        // Calculate distance from center
        const dx = x - this.position.x;
        const dy = y - this.position.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Simple circular collision for performance
        return distance < this.size * 0.8;
    }
}

