import axios from 'axios';

// Currently using mock data for the prototype as requested.
// You can switch to natural AI backend (e.g., Anthropic Claude API) here later.

export const analyzeSymptoms = async (symptoms, region) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (!symptoms || symptoms.length === 0) {
        throw new Error("No symptoms provided");
    }

    // Simple hardcoded mock logic based on common symptoms
    const s = symptoms.map(sym => sym.toLowerCase());
    const conditions = [];

    if (s.includes('fever') || s.includes('cough') || s.includes('chills')) {
        conditions.push({
            id: 1,
            name: "Common Cold",
            description: "Viral infection of the upper respiratory tract.",
            severity: "mild",
            precautions: ["Rest", "Stay hydrated", "Avoid direct contact with others"],
            doctorRequired: false
        });
    }

    if (s.includes('chest pain') || s.includes('shortness of breath')) {
        conditions.push({
            id: 2,
            name: "Severe Respiratory Distress or Cardiac Event",
            description: "Medical emergency requiring immediate attention.",
            severity: "severe",
            precautions: ["Call emergency services immediately", "Do not drive yourself", "Stay calm"],
            doctorRequired: true
        });
    }

    if (s.includes('headache') && s.includes('nausea')) {
        conditions.push({
            id: 3,
            name: "Migraine",
            description: "A neurological condition characterized by intense, debilitating headaches.",
            severity: "moderate",
            precautions: ["Rest in a dark, quiet room", "Stay hydrated", "Manage stress"],
            doctorRequired: false
        });
    }

    // Default condition if no specific matched
    if (conditions.length === 0) {
        conditions.push({
            id: 4,
            name: "General Discomfort",
            description: "Unspecified viral or bacterial infection, or physical strain.",
            severity: "mild",
            precautions: ["Get some rest", "Monitor your symptoms", "Drink plenty of water"],
            doctorRequired: false
        });
    }

    return { conditions };
};

export const getConditions = async () => {
    // Optional getter for generic conditions reference
    return [];
};
