const Director = require('./Director');
const PersonaEngine = require('./PersonaEngine');
const LinguisticProcessor = require('./LinguisticProcessor');
const fs = require('fs');
const path = require('path');

/**
 * PersonaSystem.js
 * 
 * Orchestrates the entire multi-agent persona logic.
 */
class PersonaSystem {
    constructor(configPath) {
        const data = JSON.parse(fs.readFileSync(configPath, 'utf8'));
        this.personaData = data.system_instruction.part_II_the_casting_call;

        this.director = new Director(this.personaData);
        this.engine = new PersonaEngine(this.personaData);
        this.processor = new LinguisticProcessor();
    }

    startScene(activePersonaName) {
        this.director.setActive(activePersonaName);
        this.engine.loadPersona(activePersonaName);

        const state = this.director.getSceneState();
        console.log(`[Director] Active: ${state.active}, Anchored: ${state.anchored}`);
        console.log(`[Engine] ${this.engine.generateVisceralState()}`);
    }

    processDialogue(text, tensionDelta = 0) {
        const tensionStatus = this.director.triggerTension(tensionDelta);

        if (tensionStatus === "THERMAL_RUNAWAY") {
            this.processor.setMode("MODE_B");
        } else {
            this.processor.setMode("MODE_A");
        }

        const hazard = this.engine.checkHazard();
        if (hazard) {
            console.log(`[Hazard] ${hazard.action} initiated.`);
        }

        return this.processor.process(text);
    }
}

// Simple test run
const system = new PersonaSystem(path.join(__dirname, '..', 'AINotebooks', 'Persona\'s', 'SystemInstructionsMultiAgent.json'));
console.log("--- Initializing Scene ---");
system.startScene("SIERRA");

console.log("\n--- Processing Dialogue (Normal) ---");
console.log(system.processDialogue("I'm fine, really. It's just a small glitch."));

console.log("\n--- Escalating Tension ---");
console.log(system.processDialogue("I can't breathe. It's happening again.", 90));
