/**
 * Marathi Language Translator - Utility Functions
 * Helper functions for English-Hindi-Marathi translation
 */

// Comprehensive Marathi word database
const marathiDatabase = {
    // Greetings
    greetings: {
        'hello': 'नमस्कार',
        'hi': 'नमस्ते',
        'good morning': 'सुप्रभात',
        'good afternoon': 'दुपारी बरे',
        'good evening': 'सायंकाळ बरे',
        'good night': 'शुभ रात्री'
    },
    
    // Common phrases
    common: {
        'thank you': 'धन्यवाद',
        'welcome': 'स्वागत आहे',
        'please': 'कृपया',
        'sorry': 'क्षमस्व',
        'yes': 'हो',
        'no': 'नाही',
        'excuse me': 'माफ कीजिये'
    },
    
    // Questions
    questions: {
        'how are you': 'तुम कसे आहात',
        'what is your name': 'तुमचे नाव काय आहे',
        'where are you from': 'तुम कोणी आहात',
        'what do you do': 'तुम काय करता',
        'what is this': 'हे काय आहे'
    },
    
    // Emotions & Personal
    personal: {
        'i love you': 'मी तुम्हाला प्रेम करतो',
        'my name is': 'माझे नाव आहे',
        'nice to meet you': 'तुम्हाला भेटून आनंद झाला',
        'i am happy': 'मी खुश आहे',
        'i am sad': 'मी उदास आहे'
    },
    
    // Numbers
    numbers: {
        'one': 'एक',
        'two': 'दोन',
        'three': 'तीन',
        'four': 'चार',
        'five': 'पाच',
        'six': 'सहा',
        'seven': 'सात',
        'eight': 'आठ',
        'nine': 'नऊ',
        'ten': 'दहा'
    },
    
    // Common objects
    objects: {
        'water': 'पाणी',
        'food': 'अन्न',
        'book': 'पुस्तक',
        'pen': 'पेन',
        'paper': 'कागद',
        'house': 'घर',
        'school': 'शाळा',
        'road': 'रस्ता'
    }
};

/**
 * Search word in Marathi database
 * @param {string} word - English word to search
 * @returns {string|null} - Marathi translation or null
 */
function searchMarathiWord(word) {
    const lowerWord = word.toLowerCase();
    
    for (let category in marathiDatabase) {
        if (marathiDatabase[category][lowerWord]) {
            return marathiDatabase[category][lowerWord];
        }
    }
    
    return null;
}

/**
 * Get all words from a category
 * @param {string} category - Category name
 * @returns {object} - Words in that category
 */
function getCategory(category) {
    return marathiDatabase[category] || {};
}

/**
 * Validate if text is in Marathi script
 * @param {string} text - Text to validate
 * @returns {boolean} - True if text is in Devanagari script
 */
function isMarathi(text) {
    const devanagariRegex = /[\u0900-\u097F]/g;
    return devanagariRegex.test(text);
}

/**
 * Get word count for Marathi text
 * @param {string} text - Marathi text
 * @returns {number} - Number of words
 */
function getMarathiWordCount(text) {
    return text.trim().split(/\s+/).length;
}

/**
 * Format Marathi text (capitalize first letter)
 * @param {string} text - Marathi text
 * @returns {string} - Formatted text
 */
function formatMarathiText(text) {
    if (text.length === 0) return text;
    return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Get pronunciation guide for common Marathi words
 * @returns {object} - Pronunciation guide
 */
function getPronunciationGuide() {
    return {
        'नमस्कार': 'Namaskar',
        'सुप्रभात': 'Suprabhat',
        'धन्यवाद': 'Dhanyavaad',
        'स्वागत आहे': 'Swagat Ahe',
        'कृपया': 'Kripya',
        'क्षमस्व': 'Kshamasva',
        'हो': 'Ho',
        'नाही': 'Nahi',
        'मी': 'Mi',
        'तुम': 'Tum',
        'आहे': 'Ahe',
        'काय': 'Kay',
        'नाव': 'Naav'
    };
}

/**
 * Simple word frequency counter
 * @param {string} text - Marathi text
 * @returns {object} - Word frequency count
 */
function getWordFrequency(text) {
    const words = text.trim().split(/\s+/);
    const frequency = {};
    
    words.forEach(word => {
        frequency[word] = (frequency[word] || 0) + 1;
    });
    
    return frequency;
}

// Example usage:
console.log('=== Marathi Translator Utils ===');
console.log('Search "hello" in Marathi:', searchMarathiWord('hello'));
console.log('Search "thank you" in Marathi:', searchMarathiWord('thank you'));
console.log('Greetings category:', getCategory('greetings'));
console.log('Is "नमस्कार" Marathi?', isMarathi('नमस्कार'));
console.log('Pronunciation Guide:', getPronunciationGuide());
