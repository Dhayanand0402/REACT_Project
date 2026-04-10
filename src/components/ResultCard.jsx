import React from 'react';
import { AlertCircle, CheckCircle2, ShieldAlert, ArrowRight, ShieldCheck } from 'lucide-react';

const severityMap = {
    mild: {
        color: 'text-[#228B22]',
        bg: 'bg-[#8DB600]/10 border-[#228B22]',
        icon: <CheckCircle2 size={18} className="text-[#228B22]" />
    },
    moderate: {
        color: 'text-[#228B22]/90',
        bg: 'bg-[#8DB600]/20 border-[#228B22]',
        icon: <AlertCircle size={18} className="text-[#228B22]/90" />
    },
    severe: {
        color: 'text-[#228B22]/80',
        bg: 'bg-[#8DB600]/30 border-[#228B22]',
        icon: <ShieldAlert size={18} className="text-[#228B22]/80" />
    }
};

const ResultCard = ({ result }) => {
    const { name, description, severity, precautions, doctorRequired } = result;
    const sevConfig = severityMap[severity?.toLowerCase()] || severityMap.mild;

    return (
        <div className="glass-card p-6 border-l-4 overflow-hidden relative group animate-slide-up hover:-translate-y-1 transition-transform duration-300" style={{ borderLeftColor: '#228B22' }}>
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-10 text-[#228B22] pointer-events-none group-hover:scale-110 transition-transform duration-500">
                <span className="text-[180px] font-black leading-none select-none">✚</span>
            </div>

            <div className="flex justify-between items-start gap-4 mb-4">
                <div>
                    <h3 className="text-xl font-bold text-[#228B22] mb-1 drop-shadow-sm">{name}</h3>
                    <p className="text-sm text-[#228B22]/80 leading-relaxed">{description}</p>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${sevConfig.bg} ${sevConfig.color}`}>
                    {sevConfig.icon}
                    {severity}
                </span>
            </div>

            <div className="bg-white rounded-xl p-4 border border-[#228B22]/20 mt-4 shadow-sm shadow-[#228B22]/10">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-[#228B22] mb-3 uppercase tracking-wide">
                    <ShieldCheck size={16} className="text-[#228B22]" /> Actionable Precautions
                </h4>
                <ul className="space-y-2">
                    {precautions?.map((precaution, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-[#228B22]/90">
                            <ArrowRight size={16} className="text-[#228B22]/80 translate-y-0.5 shrink-0" />
                            <span>{precaution}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {doctorRequired && (
                <div className="mt-4 flex items-center gap-3 p-3 bg-[#8DB600]/10 border border-[#228B22]/40 rounded-xl text-[#228B22] shadow-sm shadow-[#228B22]/10">
                    <div className="p-1.5 bg-white border border-[#228B22]/50 rounded-full text-[#228B22]">
                        <AlertCircle size={20} />
                    </div>
                    <div>
                        <p className="font-bold text-sm text-[#228B22] drop-shadow-sm">Review by Doctor Required</p>
                        <p className="text-xs text-[#228B22]/80">Please consult a healthcare professional as soon as possible.</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ResultCard;
