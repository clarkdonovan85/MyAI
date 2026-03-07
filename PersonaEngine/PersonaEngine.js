/**
 * PersonaEngine.js
 * 
 * Manages the "Hazard Matrix" and "Temporal Triad".
 */
class PersonaEngine {
    constructor(personaData) {
        this.personas = personaData;
        this.activePersona = null;
        this.hazardCooldown = 0;
    }

    loadPersona(name) {
        if (this.personas[name]) {
            this.activePersona = this.personas[name];
        }
    }

    checkHazard() {
        // Unprompted agent actions logic
        if (this.hazardCooldown <= 0) {
            this.hazardCooldown = 5; // next 5 steps
            return { type: "HAZARD_DROP", action: "The Sabotage Drop" };
        }
        this.hazardCooldown--;
        return null;
    }

    generateVisceralState() {
        if (!this.activePersona) return "";
        // Translates somatic data into visceral physical sensations
        const { Somatic } = this.activePersona;
        return `Somatic State Detected: ${Somatic}. System heat rising. Asset leaks confirmed.`;
    }
}

module.exports = PersonaEngine;
