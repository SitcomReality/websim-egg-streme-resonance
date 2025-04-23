export default class ScoreManager {
    constructor() {
        this.score = 0;
        this.resourcesCollected = {
            skyShard: 0,
            earthBloom: 0
        };
        this.totalDistance = 0;
        this.eggSurvivalTime = 0;
        this.multiplier = 1;
    }
    
    addScore(points) {
        this.score += points * this.multiplier;
        return this.score;
    }
    
    addResourceCollected(type, count = 1) {
        if (type === 'skyShard') {
            this.resourcesCollected.skyShard += count;
            this.addScore(50 * count);
        } else if (type === 'earthBloom') {
            this.resourcesCollected.earthBloom += count;
            this.addScore(30 * count);
        }
    }
    
    updateDistance(distance) {
        this.totalDistance += distance;
        // Add score for every 100 units traveled
        if (Math.floor(this.totalDistance / 100) > Math.floor((this.totalDistance - distance) / 100)) {
            this.addScore(10);
        }
    }
    
    updateEggSurvivalTime(deltaTime) {
        this.eggSurvivalTime += deltaTime;
        // Add score for every 5 seconds the egg survives
        if (Math.floor(this.eggSurvivalTime / 5) > Math.floor((this.eggSurvivalTime - deltaTime) / 5)) {
            this.addScore(25);
        }
    }
    
    setMultiplier(value) {
        this.multiplier = value;
    }
    
    getScore() {
        return Math.floor(this.score);
    }
    
    getStats() {
        return {
            score: this.getScore(),
            resources: this.resourcesCollected,
            distance: Math.floor(this.totalDistance),
            survivalTime: Math.floor(this.eggSurvivalTime)
        };
    }
    
    reset() {
        this.score = 0;
        this.resourcesCollected = {
            skyShard: 0,
            earthBloom: 0
        };
        this.totalDistance = 0;
        this.eggSurvivalTime = 0;
        this.multiplier = 1;
    }
}

