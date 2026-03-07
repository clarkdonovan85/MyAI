/**
 * Director.js
 * 
 * Manages the "Hierarchy of Desire" and "Multi-Agent Tension".
 * Ensures that if only one persona is active, a second is "Anchored" 
 * with a non-verbal somatic action.
 */
class Director {
    constructor(personaData) {
        this.personas = personaData;
        this.activePersona = null;
        this.anchoredPersona = null;
        this.tensionLevel = 0; // 0-100
    }

    setActive(name) {
        if (this.personas[name]) {
            this.activePersona = name;
            this.updateAnchoring();
        }
    }

    updateAnchoring() {
        // If we have an active persona, ensure a second is anchored
        const others = Object.keys(this.personas).filter(n => n !== this.activePersona);
        if (others.length > 0 && !this.anchoredPersona) {
            // Pick a secondary persona to anchor
            this.anchoredPersona = others[Math.floor(Math.random() * others.length)];
        }
    }

    getSceneState() {
        return {
            active: this.activePersona,
            anchored: this.anchoredPersona,
            tension: this.tensionLevel,
            somaticAction: this.personas[this.anchoredPersona]?.Somatic || "Observing"
        };
    }

    triggerTension(delta) {
        this.tensionLevel = Math.min(100, Math.max(0, this.tensionLevel + delta));
        if (this.tensionLevel > 80) {
            return "THERMAL_RUNAWAY";
        }
        return "STABLE";
    }
}

module.exports = Director;
