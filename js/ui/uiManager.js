import { CONFIG } from '../config/gameConfig.js';

export default class UIManager {
    constructor(player, egg, scoreManager) {
        this.player = player;
        this.egg = egg;
        this.scoreManager = scoreManager;
        
        // Get UI elements
        this.energyBar = document.getElementById('energy-bar');
        this.eggHealth = document.getElementById('egg-health');
        this.skyShardCounter = document.getElementById('sky-shard-counter').querySelector('.count');
        this.earthBloomCounter = document.getElementById('earth-bloom-counter').querySelector('.count');
        this.burstButton = document.getElementById('burst-ability');
        this.aegisButton = document.getElementById('aegis-ability');
        
        // Initialize UI values
        this.updateEnergyBar();
        this.updateEggHealth();
        this.updateResourceCounters();
        this.updateAbilityButtons();
    }
    
    update() {
        this.updateEnergyBar();
        this.updateEggHealth();
        this.updateResourceCounters();
        this.updateAbilityButtons();
    }
    
    updateEnergyBar() {
        const energyPercentage = (this.player.energy / this.player.maxEnergy) * 100;
        this.energyBar.style.transform = `scaleX(${energyPercentage / 100})`;
        
        // Change color based on energy level
        if (energyPercentage < 30) {
            this.energyBar.style.backgroundColor = '#ff6b6b'; // Low energy (red)
        } else if (energyPercentage < 60) {
            this.energyBar.style.backgroundColor = '#ffd166'; // Medium energy (yellow)
        } else {
            this.energyBar.style.backgroundColor = CONFIG.COLORS.SKY_SHARD; // High energy (blue)
        }
    }
    
    updateEggHealth() {
        const healthPercentage = (this.egg.health / this.egg.maxHealth) * 100;
        this.eggHealth.style.setProperty('--health-percent', `${healthPercentage}%`);
        
        // Update after element with CSS variable
        this.eggHealth.querySelector('::after')?.style.transform = `scaleX(${healthPercentage / 100})`;
    }
    
    updateResourceCounters() {
        this.skyShardCounter.textContent = this.player.skyShards;
        this.earthBloomCounter.textContent = this.player.earthBlooms;
    }
    
    updateAbilityButtons() {
        // Update Infused Burst button
        if (this.player.abilities.infusedBurst.cooldown) {
            this.burstButton.classList.add('cooldown');
            const cooldownPercent = 
                (this.player.abilities.infusedBurst.cooldownTimer / CONFIG.ABILITIES.INFUSED_BURST.COOLDOWN) * 100;
            this.burstButton.style.setProperty('--cooldown-percent', `${cooldownPercent}%`);
        } else {
            this.burstButton.classList.remove('cooldown');
        }
        
        // Disable if not enough energy
        if (this.player.energy < CONFIG.ABILITIES.INFUSED_BURST.ENERGY_COST) {
            this.burstButton.classList.add('disabled');
        } else {
            this.burstButton.classList.remove('disabled');
        }
        
        // Update Resonance Aegis button
        if (this.player.abilities.resonanceAegis.cooldown) {
            this.aegisButton.classList.add('cooldown');
            const cooldownPercent = 
                (this.player.abilities.resonanceAegis.cooldownTimer / CONFIG.ABILITIES.RESONANCE_AEGIS.COOLDOWN) * 100;
            this.aegisButton.style.setProperty('--cooldown-percent', `${cooldownPercent}%`);
        } else {
            this.aegisButton.classList.remove('cooldown');
        }
        
        // Disable if not enough energy
        if (this.player.energy < CONFIG.ABILITIES.RESONANCE_AEGIS.ENERGY_COST) {
            this.aegisButton.classList.add('disabled');
        } else {
            this.aegisButton.classList.remove('disabled');
        }
    }
    
    showGameOver(message, score) {
        document.getElementById('game-over-message').textContent = message;
        document.getElementById('final-score').textContent = `Final Score: ${score}`;
        
        document.getElementById('game-screen').classList.remove('active');
        document.getElementById('game-over-screen').classList.add('active');
    }
}

