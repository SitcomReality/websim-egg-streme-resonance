export const CONFIG = {
    // Game settings
    GAME: {
        WIDTH: 1200,
        HEIGHT: 800,
        FPS: 60,
        DEBUG_MODE: false
    },
    
    // Player settings
    PLAYER: {
        SPEED: 5,
        MAX_ENERGY: 100,
        ENERGY_REGEN_RATE: 0.5,
        ENERGY_DECAY_RATE: 0.2,
        COLLISION_DAMAGE: 10,
        SIZE: 30
    },
    
    // Egg settings
    EGG: {
        MAX_HEALTH: 100,
        WEIGHT_FACTOR: 0.8, // Slows player by this percentage
        SIZE: 25
    },
    
    // Resource settings
    RESOURCES: {
        SKY_SHARD: {
            ENERGY_VALUE: 25,
            SPAWN_RATE: 2000, // ms
            MAX_ON_MAP: 10,
            SIZE: 20
        },
        EARTH_BLOOM: {
            ENERGY_VALUE: 15,
            SPAWN_RATE: 1500, // ms
            MAX_ON_MAP: 15,
            SIZE: 18
        }
    },
    
    // Ability settings
    ABILITIES: {
        INFUSED_BURST: {
            ENERGY_COST: 30,
            COOLDOWN: 2000, // ms
            DURATION: 500, // ms
            SPEED_MULTIPLIER: 2.5
        },
        RESONANCE_AEGIS: {
            ENERGY_COST: 40,
            COOLDOWN: 5000, // ms
            DURATION: 3000, // ms
            DAMAGE_REDUCTION: 0.8 // 80% damage reduction
        }
    },
    
    // World settings
    WORLD: {
        RESOURCE_NODE_COUNT: 8,
        OBSTACLE_COUNT: 15,
        BOUNDARY_PADDING: 50
    },
    
    // UI settings
    UI: {
        ENERGY_BAR_UPDATE_SPEED: 0.3, // seconds
        RESOURCE_COUNTER_ANIMATION_SPEED: 0.2, // seconds
        EGG_HEALTH_UPDATE_SPEED: 0.3 // seconds
    },
    
    // Colors
    COLORS: {
        SKY_SHARD: '#8ae9ff',
        EARTH_BLOOM: '#7cac6e',
        PLAYER: '#e6e6e6',
        EGG: '#f5f5dc',
        OBSTACLE: '#444444',
        ENERGY: '#8ae9ff',
        AEGIS_SHIELD: 'rgba(162, 216, 150, 0.5)',
        BURST_TRAIL: 'rgba(138, 233, 255, 0.3)'
    }
};

