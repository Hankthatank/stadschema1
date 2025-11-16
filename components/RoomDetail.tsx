import React from 'react';
import { Room } from '../types';
import { CleaningTasks } from './CleaningTasks';
import { RestockList } from './RestockList';
import { Timer } from './Timer';
import * as Icons from './icons';

interface RoomDetailProps {
  room: Room | undefined;
  isLoading: boolean;
  error: string | null;
  onToggleTask: (roomId: string, taskId: string) => void;
  onAddItem: (roomId: string, itemText: string) => void;
  onRemoveItem: (roomId: string, itemIndex: number) => void;
  onBack: () => void;
  onUncheckAll: (roomId: string) => void;
  onAddTask: (roomId: string, taskText: string) => void;
}

export const RoomDetail: React.FC<RoomDetailProps> = ({ 
    room, isLoading, error, onToggleTask, onAddItem, onRemoveItem, onBack, onUncheckAll, onAddTask 
}) => {
  if (!room) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center justify-center text-center h-full min-h-[400px]">
        <Icons.EmptyStateIcon className="w-24 h-24 text-slate-300 mb-4" />
        <h2 className="text-2xl font-bold text-slate-700">Välkommen!</h2>
        <p className="text-slate-500 mt-2">Välj ett rum i listan till vänster för att se städuppgifter och vad som behöver fyllas på.</p>
      </div>
    );
  }

  const IconComponent = Icons[room.icon] || Icons.GenericRoomIcon;
  const hasCompletedTasks = room.cleaningTasks.some(t => t.completed);

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
       <button onClick={onBack} className="md:hidden flex items-center gap-2 mb-4 text-blue-600 hover:text-blue-800 font-semibold">
        <Icons.ArrowLeftIcon className="w-5 h-5"/>
        <span>Alla rum</span>
      </button>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-4">
            <IconComponent className="w-10 h-10 text-blue-600"/>
            <h2 className="text-3xl font-bold text-slate-900">{room.name}</h2>
        </div>
        <Timer />
      </div>

      {error && <p className="text-red-500 bg-red-100 p-3 rounded-md mb-4">{error}</p>}
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-slate-800">Att städa</h3>
              {hasCompletedTasks && (
                <button 
                  onClick={() => onUncheckAll(room.id)}
                  className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <Icons.ReplayIcon className="w-4 h-4" />
                  Nollställ uppgifter
                </button>
              )}
            </div>

          {isLoading ? (
            <div className="flex items-center justify-center h-48">
              <Icons.LoadingSpinner className="w-12 h-12 text-blue-600" />
            </div>
          ) : (
            <CleaningTasks
              tasks={room.cleaningTasks}
              onToggleTask={(taskId) => onToggleTask(room.id, taskId)}
              onAddTask={(taskText) => onAddTask(room.id, taskText)}
            />
          )}
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4 text-slate-800">Att fylla på</h3>
          <RestockList 
            items={room.restockItems}
            onAddItem={(itemText) => onAddItem(room.id, itemText)}
            onRemoveItem={(itemIndex) => onRemoveItem(room.id, itemIndex)}
          />
        </div>
      </div>
    </div>
  );
};
