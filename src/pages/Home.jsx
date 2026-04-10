import React from 'react';
import SymptomForm from '../components/SymptomForm';


const Home = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-white text-[#228B22] relative overflow-hidden">
            {/* Decorative background blurs */}
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[#228B22]/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-[#228B22]/10 rounded-full blur-[100px]" />

            <main className="w-full max-w-4xl mx-auto flex flex-col items-center relative z-10">
                <div className="text-center mb-10 animate-fade-in">
                    <div className="inline-flex items-center justify-center p-4 bg-white border border-[#228B22]/30 rounded-full shadow-lg shadow-[#228B22]/20 mb-6 group hover:scale-105 transition-transform duration-300">
                        <span className="text-[52px] font-black leading-none select-none text-[#228B22] group-hover:text-[#228B22]/80 transition-colors drop-shadow-[0_0_8px_rgba(141,182,0,0.6)]">✚</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[#228B22] mb-4 drop-shadow-md">
                        AI Symptom <span className="text-[#228B22]/80">Checker</span>
                    </h1>
                    <p className="text-lg text-[#228B22] max-w-2xl mx-auto leading-relaxed">
                        Get instant, AI-powered health insights based on your symptoms. Fast, private, and designed for your peace of mind.
                    </p>
                </div>

                <SymptomForm />
            </main>

            <footer className="mt-16 text-sm text-[#228B22] text-center animate-fade-in">
                <p>For informational purposes only. Do not use for medical emergencies.</p>
            </footer>
        </div>
    );
};

export default Home;
