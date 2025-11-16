import React, { useState } from 'react';
import { Task } from '../types';
import { PlusIcon } from './icons';

interface CleaningTasksProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onAddTask: (text: string) => void;
}

export const CleaningTasks: React.FC<CleaningTasksProps> = ({ tasks, onToggleTask, onAddTask }) => {
  const [newTaskText, setNewTaskText] = useState('');

  const handleAddTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTask(newTaskText);
    setNewTaskText('');
  };

  return (
    <div className="space-y-4">
      {tasks.length === 0 && (
        <p className="text-slate-500 italic">Inga städuppgifter att visa. Genererar automatiskt när du väljer ett rum första gången.</p>
      )}

      {tasks.length > 0 && (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li key={task.id} className="flex items-center">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggleTask(task.id)}
                  className="w-5 h-5 rounded text-blue-600 bg-slate-200 border-slate-300 focus:ring-blue-500 transition duration-200 flex-shrink-0"
                />
                <span className={`text-slate-700 group-hover:text-slate-900 transition-colors ${task.completed ? 'line-through text-slate-400' : ''}`}>
                  {task.text}
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
        
      <form onSubmit={handleAddTaskSubmit} className="flex gap-2 pt-2">
        <input
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          placeholder="Lägg till egen uppgift..."
          className="flex-grow p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-sm"
        />
        <button
          type="submit"
          className="bg-slate-200 text-slate-700 p-2 rounded-md hover:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:bg-slate-300 disabled:text-slate-500"
          disabled={!newTaskText.trim()}
          aria-label="Lägg till ny städuppgift"
        >
          <PlusIcon className="w-5 h-5"/>
        </button>
      </form>
    </div>
  );
};
