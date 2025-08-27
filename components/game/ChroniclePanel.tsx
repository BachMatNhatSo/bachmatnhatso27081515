import React from 'react';
import { ChronicleEntry } from '../../types';
import { ChronicleIcon } from '../icons/ChronicleIcon';

interface ChroniclePanelProps {
    history: ChronicleEntry[];
}

const ChroniclePanel: React.FC<ChroniclePanelProps> = ({ history }) => {
    const reversedHistory = [...history].reverse();

    return (
        <div className="h-full flex flex-col">
            <header className="flex justify-center items-center gap-2 p-4 border-b-2 border-[#3a2d47] flex-shrink-0">
                <ChronicleIcon />
                <h2 className="text-xl font-bold text-center text-white" style={{textShadow: '0 0 5px rgba(224, 37, 133, 0.7)'}}>
                    Biên Niên Ký
                </h2>
            </header>
            <div className="flex-grow min-h-0 p-2 overflow-y-auto custom-scrollbar">
                {reversedHistory.length > 0 ? (
                    <div className="space-y-3">
                        {reversedHistory.map((entry) => (
                            <div key={entry.turnNumber} className="bg-black/20 p-3 rounded-lg border border-transparent hover:border-white/10 transition-colors">
                                <div className="flex justify-between items-baseline mb-1">
                                    <span className="font-bold text-base text-[#e02585]">Lượt {entry.turnNumber}</span>
                                    <span className="text-xs font-mono text-[#a08cb6]">{entry.timestamp}</span>
                                </div>
                                <p className="text-sm text-gray-300 italic">{entry.summary}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-sm text-[#a08cb6] p-4">Chưa có sự kiện nào được ghi lại.</p>
                )}
            </div>
            <style>{`
                .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #633aab; border-radius: 10px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #e02585; }
            `}</style>
        </div>
    );
};

export default ChroniclePanel;
