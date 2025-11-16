import React, { useState } from 'react';
import { Zone } from '../types';
import * as Icons from './icons';

interface RoomSelectorProps {
  zones: Zone[];
  selectedRoomId: string | null;
  onSelectRoom: (roomId: string) => void;
  onAddRoom: (name: string, zoneId: string) => void;
  onMoveRoom: (roomId: string, destinationZoneId: string) => void;
  focusZoneId: string | null;
}

export const RoomSelector: React.FC<RoomSelectorProps> = ({ zones, selectedRoomId, onSelectRoom, onAddRoom, onMoveRoom, focusZoneId }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [selectedZoneId, setSelectedZoneId] = useState(zones[0]?.id || '');
  const [dragOverZoneId, setDragOverZoneId] = useState<string | null>(null);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddRoom(newRoomName, selectedZoneId);
    setNewRoomName('');
    setIsAdding(false);
  };

  const handleDrop = (e: React.DragEvent, zoneId: string) => {
    e.preventDefault();
    const roomId = e.dataTransfer.getData('roomId');
    if (roomId) {
        onMoveRoom(roomId, zoneId);
    }
    setDragOverZoneId(null);
  };

  const handleDragOver = (e: React.DragEvent, zoneId: string) => {
      e.preventDefault();
      setDragOverZoneId(zoneId);
  }

  const handleDragStart = (e: React.DragEvent, roomId: string) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData('roomId', roomId);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4 text-slate-800">Välj rum</h2>
      <div className="space-y-4">
        {zones.map((zone) => {
          const isFocusZone = zone.id === focusZoneId;
          const isDragOver = zone.id === dragOverZoneId;
          return (
            <div 
                key={zone.id} 
                className={`p-3 rounded-lg transition-all duration-200 ${isFocusZone ? 'bg-amber-50 ring-2 ring-amber-200' : ''} ${isDragOver ? 'border-2 border-dashed border-blue-400 bg-blue-50' : 'border-2 border-transparent'}`}
                onDrop={(e) => handleDrop(e, zone.id)}
                onDragOver={(e) => handleDragOver(e, zone.id)}
                onDragLeave={() => setDragOverZoneId(null)}
            >
              <h3 className={`text-sm font-semibold uppercase tracking-wider mb-2 ${isFocusZone ? 'text-amber-700' : 'text-slate-500'}`}>
                {zone.name} {isFocusZone && <span className="text-xs normal-case font-normal">(Veckans fokus)</span>}
              </h3>
              <ul className="space-y-2">
                {zone.rooms.map((room) => {
                  const IconComponent = Icons[room.icon] || Icons.GenericRoomIcon;
                  return (
                    <li key={room.id}>
                      <button
                        draggable
                        onDragStart={(e) => handleDragStart(e, room.id)}
                        onClick={() => onSelectRoom(room.id)}
                        className={`w-full flex items-center gap-3 p-3 rounded-md text-left transition-all duration-200 ease-in-out cursor-grab active:cursor-grabbing
                          ${selectedRoomId === room.id 
                            ? 'bg-blue-600 text-white shadow-lg' 
                            : 'bg-slate-100 text-slate-700 hover:bg-blue-100 hover:text-blue-800'
                          }`}
                      >
                        <IconComponent className="w-6 h-6 flex-shrink-0" />
                        <span className="font-semibold">{room.name}</span>
                      </button>
                    </li>
                  );
                })}
                 {zone.rooms.length === 0 && (
                    <p className="text-xs text-slate-400 text-center py-4 italic">Tom zon. Dra ett rum hit.</p>
                )}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="mt-6 border-t pt-4">
        {isAdding ? (
          <form onSubmit={handleAddSubmit} className="space-y-3">
            <div>
              <label htmlFor="new-room-name" className="block text-sm font-medium text-slate-700">Rummets namn</label>
              <input
                id="new-room-name"
                type="text"
                value={newRoomName}
                onChange={(e) => setNewRoomName(e.target.value)}
                placeholder="t.ex. Kontor"
                className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label htmlFor="zone-select" className="block text-sm font-medium text-slate-700">Zon</label>
              <select
                id="zone-select"
                value={selectedZoneId}
                onChange={(e) => setSelectedZoneId(e.target.value)}
                className="mt-1 block w-full p-2 border border-slate-300 bg-white rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              >
                {zones.map(zone => (
                  <option key={zone.id} value={zone.id}>{zone.name}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setIsAdding(false)} className="w-full justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-slate-700 bg-slate-200 hover:bg-slate-300">
                Avbryt
              </button>
              <button type="submit" className="w-full justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400" disabled={!newRoomName.trim()}>
                Lägg till
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="w-full flex items-center justify-center gap-2 p-2 rounded-md text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors"
          >
            <Icons.PlusIcon className="w-5 h-5" />
            <span className="font-semibold">Lägg till nytt rum</span>
          </button>
        )}
      </div>
    </div>
  );
};