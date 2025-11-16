import React from 'react';
import { StatsData } from '../types';
import { ChartBarIcon } from './icons';

interface StatisticsProps {
  stats: StatsData;
}

export const Statistics: React.FC<StatisticsProps> = ({ stats }) => {
    
    const sortedTasks = Object.entries(stats.taskCompletionCounts).sort(([, a], [, b]) => b - a);
    const sortedRooms = Object.entries(stats.roomCleanCounts).sort(([, a], [, b]) => b - a);

    return (
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
            <div className="flex items-center gap-4 mb-6 border-b border-slate-200 pb-4">
                <ChartBarIcon className="w-10 h-10 text-blue-600"/>
                <h2 className="text-3xl font-bold text-slate-900">Statistik</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-xl font-bold mb-4 text-slate-800">Antal storstädningar per rum</h3>
                    {sortedRooms.length === 0 ? (
                        <p className="text-slate-500 italic">Ingen data än. Slutför 80% av uppgifterna i ett rum och klicka på "Nollställ" för att registrera en städning.</p>
                    ) : (
                        <ul className="space-y-2">
                            {sortedRooms.map(([roomName, count]) => (
                                <li key={roomName} className="flex justify-between items-center bg-slate-100 p-3 rounded-md">
                                    <span className="font-semibold text-slate-800">{roomName}</span>
                                    <span className="text-blue-600 font-bold bg-blue-100 px-2.5 py-1 rounded-full text-sm">{count}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-4 text-slate-800">Mest utförda uppgifter</h3>
                     {sortedTasks.length === 0 ? (
                        <p className="text-slate-500 italic">Ingen data än. Markera uppgifter som slutförda för att se statistik här.</p>
                    ) : (
                        <ul className="space-y-2 max-h-96 overflow-y-auto pr-2">
                            {sortedTasks.map(([taskText, count]) => (
                                <li key={taskText} className="flex justify-between items-center bg-slate-100 p-3 rounded-md">
                                    <span className="text-slate-700">{taskText}</span>
                                    <span className="text-slate-500 font-semibold bg-white px-2 py-0.5 rounded-full text-xs border">{count}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
};
