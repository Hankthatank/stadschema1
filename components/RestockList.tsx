
import React, { useState } from 'react';
import { PlusIcon, TrashIcon } from './icons';

interface RestockListProps {
  items: string[];
  onAddItem: (itemText: string) => void;
  onRemoveItem: (index: number) => void;
}

export const RestockList: React.FC<RestockListProps> = ({ items, onAddItem, onRemoveItem }) => {
  const [newItem, setNewItem] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddItem(newItem);
    setNewItem('');
  };

  return (
    <div className="flex flex-col gap-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Lägg till objekt..."
          className="flex-grow p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:bg-slate-300"
          disabled={!newItem.trim()}
        >
          <PlusIcon className="w-5 h-5"/>
        </button>
      </form>
      
      {items.length === 0 ? (
        <p className="text-slate-500 italic mt-2">Allt är påfyllt!</p>
      ) : (
        <ul className="space-y-2 max-h-60 overflow-y-auto pr-2">
          {items.map((item, index) => (
            <li 
              key={index} 
              className="flex justify-between items-center bg-slate-100 p-2 rounded-md group"
            >
              <span className="text-slate-800">{item}</span>
              <button 
                onClick={() => onRemoveItem(index)}
                className="text-slate-400 opacity-0 group-hover:opacity-100 hover:text-red-500 transition-all"
                aria-label={`Ta bort ${item}`}
              >
                <TrashIcon className="w-5 h-5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
