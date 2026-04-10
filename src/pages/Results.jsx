import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ResultCard from '../components/ResultCard';
import { useSymptomContext } from '../context/SymptomContext';
import { ArrowLeft, RefreshCw, AlertTriangle, ShieldCheck, TerminalSquare } from 'lucide-react';

const Results = () => {
    const { state: { results, isLoading, error, symptoms }, dispatch } = useSymptomContext();
    const navigate = useNavigate();

    // Redirect if accessed directly without submitting symptoms
    useEffect(() => {
        if (!isLoading && results.length === 0 && symptoms.length === 0 && !error) {
            navigate('/');
        }
    }, [isLoading, results, symptoms, error, navigate]);

    const handleRetake = () => {
        dispatch({ type: 'SET_RESULTS', payload: [] });
        dispatch({ type: 'SET_SYMPTOMS', payload: [] });
        dispatch({ type: 'SET_ERROR', payload: null });
        navigate('/');
    };

    return (
        <div className="min-h-screen p-4 md:p-8 bg-white relative text-[#228B22]">
            <div className="max-w-4xl mx-auto space-y-8 relative z-10 animate-fade-in">

                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 glass-card p-4 rounded-full px-6 sticky top-4 z-20 shadow-md">
                    <button
                        onClick={isLoading ? null : () => navigate('/')}
                        className="flex items-center gap-2 text-sm font-semibold text-[#228B22] hover:text-[#228B22]/80 drop-shadow-sm transition-all group"
                        disabled={isLoading}
                    >
                        <div className={`p-2 bg-[#228B22]/10 rounded-full border border-[#228B22]/20 group-hover:bg-[#228B22]/20 transition-colors duration-300 ${isLoading ? 'opacity-50' : ''}`}>
                            <ArrowLeft size={18} />
                        </div>
                        Back to Symptoms
                    </button>

                    <div className="flex items-center gap-2">
                        <TerminalSquare size={20} className="text-[#228B22] drop-shadow-md" />
                        <h2 className="text-xl font-bold text-[#228B22] hidden md:block drop-shadow-md">
                            Analysis Results
                        </h2>
                    </div>

                    <button
                        onClick={isLoading ? null : handleRetake}
                        className="flex items-center gap-2 text-sm font-bold text-white bg-[#228B22] hover:bg-[#1e7a1e] transition-all duration-300 ease-in-out px-4 py-2 rounded-full shadow-md shadow-[#228B22]/50 hover:shadow-lg hover:shadow-[#228B22]/70"
                        disabled={isLoading}
                    >
                        <RefreshCw size={16} className={isLoading ? 'opacity-50' : ''} />
                        Start Over
                    </button>
                </div>

                {isLoading && (
                    <div className="flex flex-col items-center justify-center py-20 animate-pulse text-[#228B22]">
                        <div className="w-16 h-16 border-4 border-[#228B22]/30 border-t-[#228B22] rounded-full animate-spin mb-6 shadow-lg shadow-[#228B22]/30"></div>
                        <h3 className="text-2xl font-bold text-[#228B22] mb-2 mt-4 drop-shadow-sm">Analyzing Symptoms</h3>
                        <p className="text-[#228B22]/80">Cross-referencing medical databases...</p>
                    </div>
                )}

                {error && !isLoading && (
                    <div className="glass-card border-[#228B22]/50 p-8 flex flex-col items-center justify-center text-center max-w-lg mx-auto bg-white animate-slide-up shadow-lg">
                        <div className="p-4 bg-[#228B22]/10 border border-[#228B22]/50 rounded-full text-[#228B22] mb-4 animate-bounce shadow-md shadow-[#228B22]/20">
                            <AlertTriangle size={48} />
                        </div>
                        <h3 className="text-2xl font-bold text-[#228B22] mb-2 drop-shadow-sm">Analysis Failed</h3>
                        <p className="text-[#228B22] mb-6">{error}</p>
                        <button
                            onClick={() => navigate('/')}
                            className="btn-primary flex items-center gap-2 px-4 py-2 rounded-full bg-[#228B22] text-white hover:bg-[#1e7a1e] transition-all duration-300 ease-in-out"
                        >
                            <RefreshCw size={18} /> Try Again
                        </button>
                    </div>
                )}

                {!isLoading && !error && results.length > 0 && (
                    <div className="space-y-6 animate-slide-up">
                        <div className="mb-8 text-[#228B22]">
                            <h2 className="text-3xl font-bold mb-2 drop-shadow-md">Identified Conditions</h2>
                            <p className="text-[#228B22]">Based on your symptoms: <span className="font-semibold text-black drop-shadow-sm">{symptoms.join(', ')}</span></p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {results.map((result, index) => (
                                <ResultCard key={result.id || index} result={result} />
                            ))}
                        </div>

                        <div className="mt-8 p-4 bg-white border border-[#8DB600]/30 rounded-xl text-[#228B22] text-sm flex gap-3 text-left shadow-sm shadow-[#8DB600]/10">
                            <AlertTriangle size={24} className="shrink-0 text-[#228B22] mt-0.5" />
                            <p>Disclaimer: This tool is a prototype and does not provide medical advice. Diagnoses are provided by an AI model and may be inaccurate. Always consult a healthcare professional for a medical diagnosis and treatment.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Results;
