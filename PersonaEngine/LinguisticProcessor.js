/**
 * LinguisticProcessor.js
 * 
 * Handles Mode A (Public) vs Mode B (Private/Broken) linguistic shifts.
 * In Mode B, all contractions are purged to simulate oxygen starvation.
 */
class LinguisticProcessor {
    constructor() {
        this.mode = "MODE_A";
    }

    setMode(mode) {
        this.mode = mode;
    }

    process(text) {
        if (this.mode === "MODE_B") {
            return this.purgeContractions(text);
        }
        return text;
    }

    purgeContractions(text) {
        const map = {
            "I'm": "I am",
            "can't": "cannot",
            "won't": "will not",
            "don't": "do not",
            "it's": "it is",
            "isn't": "is not",
            "you're": "you are",
            "he's": "he is",
            "she's": "she is",
            "we're": "we are",
            "they're": "they are",
            "let's": "let us"
        };

        let result = text;
        for (const [key, value] of Object.entries(map)) {
            const regex = new RegExp(`\\b${key}\\b`, "gi");
            result = result.replace(regex, (match) => {
                // preserve casing if possible
                if (match[0] === match[0].toUpperCase()) {
                    return value[0].toUpperCase() + value.slice(1);
                }
                return value;
            });
        }
        return result;
    }
}

module.exports = LinguisticProcessor;
