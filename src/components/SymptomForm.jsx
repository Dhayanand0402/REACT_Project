import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Search, Activity, Loader2 } from 'lucide-react';
import { useSymptomContext, SET_SYMPTOMS, SET_LOADING, SET_ERROR, SET_RESULTS } from '../context/SymptomContext';
import { analyzeSymptoms } from '../services/api';

const BodyRegions = [
    "General", "Head & Neck", "Chest & Back", "Abdomen", "Arms & Hands", "Legs & Feet"
];

const SymptomForm = () => {
    const [inputValue, setInputValue] = useState('');
    const [region, setRegion] = useState('General');
    const { state: { symptoms, isLoading }, dispatch } = useSymptomContext();
    const navigate = useNavigate();

    const handleAddTag = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const newTag = inputValue.trim();
            if (newTag && !symptoms.includes(newTag)) {
                dispatch({ type: SET_SYMPTOMS, payload: [...symptoms, newTag] });
            }
            setInputValue('');
        }
    };

    const removeTag = (tagToRemove) => {
        const updatedSymptoms = symptoms.filter(s => s !== tagToRemove);
        dispatch({ type: SET_SYMPTOMS, payload: updatedSymptoms });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (symptoms.length === 0) {
            dispatch({ type: SET_ERROR, payload: "Please enter at least one symptom." });
            return;
        }

        dispatch({ type: SET_LOADING, payload: true });
        navigate('/results'); // navigate instantly so user sees the loading indicator on results page

        try {
            const response = await analyzeSymptoms(symptoms, region);
            dispatch({ type: SET_RESULTS, payload: response.conditions });
        } catch (error) {
            dispatch({ type: SET_ERROR, payload: error.message || "Failed to analyze symptoms." });
        }
    };

    return (
        <div className="glass-card p-6 md:p-8 w-full max-w-2xl mx-auto animate-fade-in relative z-10 text-[#228B22]">
            <div className="flex items-center gap-3 mb-6 bg-[#228B22]/10 p-4 rounded-xl border border-[#228B22]/20">
                <div className="p-2 bg-[#228B22] rounded-lg shadow-md shadow-[#228B22]/50 text-white">
                    <Activity size={24} />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-[#228B22] drop-shadow-sm">Tell us how you feel</h2>
                    <p className="text-sm text-[#228B22]/80">Provide your symptoms below for an AI-powered assessment.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#228B22] ml-1">Symptoms</label>
                    <div className="p-3 bg-white border border-[#228B22]/40 rounded-xl focus-within:ring-2 focus-within:ring-[#228B22] focus-within:border-[#228B22] transition-all duration-300 ease-in-out">
                        <div className="flex flex-wrap gap-2 mb-2">
                            {symptoms.map((tag, index) => (
                                <span key={index} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#228B22]/10 text-[#228B22] font-medium rounded-lg border border-[#228B22]/30 animate-slide-up" style={{ animationDuration: '0.3s' }}>
                                    {tag}
                                    <button type="button" onClick={() => removeTag(tag)} className="text-[#228B22] hover:text-[#1e7a1e] transition-colors duration-300">
                                        <X size={14} />
                                    </button>
                                </span>
                            ))}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <Search size={18} className="text-[#228B22]" />
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleAddTag}
                                placeholder={symptoms.length === 0 ? "e.g., Headache, Fever (Press Enter to add)" : "Add another symptom..."}
                                className="flex-1 bg-transparent border-none outline-none text-[#228B22] placeholder:text-[#228B22]/60"
                                disabled={isLoading}
                            />
                        </div>
                    </div>
                    {symptoms.length === 0 && <p className="text-xs text-[#228B22]/80 ml-1">Minimum 1 symptom required before analysis.</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#228B22] ml-1">Body Region (Optional Focus)</label>
                    <select
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        className="input-field appearance-none bg-white cursor-pointer text-[#228B22] border-[#228B22]/40"
                        disabled={isLoading}
                    >
                        {BodyRegions.map(r => (
                            <option key={r} value={r} className="bg-white text-[#228B22]">{r}</option>
                        ))}
                    </select>
                </div>

                <button
                    type="submit"
                    disabled={symptoms.length === 0 || isLoading}
                    className="btn-primary w-full flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="animate-spin" size={20} />
                            Analyzing...
                        </>
                    ) : (
                        "Analyze Symptoms"
                    )}
                </button>
            </form>
        </div>
    );
};

export default SymptomForm;
