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
        // Set the CSS variable. The CSS rule for #egg-health::after will use this.
        this.eggHealth.style.setProperty('--health-percent', `${healthPercentage / 100}`);
    }

    updateResourceCounters() {
        this.skyShardCounter.textContent = this.player.skyShards;
        this.earthBloomCounter.textContent = this.player.earthBlooms;
    }

    updateAbilityButtons() {
        const burstCooldownActive = this.player.abilities.infusedBurst.cooldown;
        const burstEnergySufficient = this.player.energy >= CONFIG.ABILITIES.INFUSED_BURST.ENERGY_COST;

        // Update Infused Burst button
        if (burstCooldownActive) {
            this.burstButton.classList.add('cooldown');
            const cooldownPercent =
                (this.player.abilities.infusedBurst.cooldownTimer / CONFIG.ABILITIES.INFUSED_BURST.COOLDOWN);
            this.burstButton.style.setProperty('--cooldown-fill', `${cooldownPercent * 100}%`);
        } else {
            this.burstButton.classList.remove('cooldown');
            this.burstButton.style.removeProperty('--cooldown-fill'); // Clear property when not needed
        }
        this.burstButton.disabled = burstCooldownActive || !burstEnergySufficient;
        this.burstButton.classList.toggle('disabled', this.burstButton.disabled);


        const aegisCooldownActive = this.player.abilities.resonanceAegis.cooldown;
        const aegisEnergySufficient = this.player.energy >= CONFIG.ABILITIES.RESONANCE_AEGIS.ENERGY_COST;

        // Update Resonance Aegis button
        if (aegisCooldownActive) {
            this.aegisButton.classList.add('cooldown');
            const cooldownPercent =
                (this.player.abilities.resonanceAegis.cooldownTimer / CONFIG.ABILITIES.RESONANCE_AEGIS.COOLDOWN);
            this.aegisButton.style.setProperty('--cooldown-fill', `${cooldownPercent * 100}%`);
        } else {
            this.aegisButton.classList.remove('cooldown');
             this.aegisButton.style.removeProperty('--cooldown-fill'); // Clear property when not needed
        }
        this.aegisButton.disabled = aegisCooldownActive || !aegisEnergySufficient;
        this.aegisButton.classList.toggle('disabled', this.aegisButton.disabled);
    }

    showGameOver(message, score) {
        document.getElementById('game-over-message').textContent = message;
        document.getElementById('final-score').textContent = `Final Score: ${score}`;

        document.getElementById('game-screen').classList.remove('active');
        document.getElementById('game-over-screen').classList.add('active');
    }
}