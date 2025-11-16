import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { RoomSelector } from './components/RoomSelector';
import { RoomDetail } from './components/RoomDetail';
import { Statistics } from './components/Statistics';
import { INITIAL_ZONES } from './constants';
import { Room, Task, Zone, StatsData } from './types';
import { generateCleaningTasks } from './services/geminiService';
import { HouseIcon, ChartBarIcon, CleaningIcon } from './components/icons';

const getWeekNumber = (d: Date): number => {
  d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return weekNo;
};

const App: React.FC = () => {
  const [zones, setZones] = useState<Zone[]>(() => {
    const savedZones = localStorage.getItem('cleaningAppZones');
    return savedZones ? JSON.parse(savedZones) : INITIAL_ZONES;
  });
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'cleaning' | 'stats'>('cleaning');

  const [focusZoneId, setFocusZoneId] = useState<string | null>(null);
  const [statsData, setStatsData] = useState<StatsData>(() => {
    const savedStats = localStorage.getItem('cleaningAppStats');
    return savedStats ? JSON.parse(savedStats) : { roomCleanCounts: {}, taskCompletionCounts: {} };
  });

  useEffect(() => {
    localStorage.setItem('cleaningAppZones', JSON.stringify(zones));
  }, [zones]);

  useEffect(() => {
    localStorage.setItem('cleaningAppStats', JSON.stringify(statsData));
  }, [statsData]);

  useEffect(() => {
    const currentWeek = getWeekNumber(new Date());
    if (zones.length > 0) {
      const zoneIndex = (currentWeek - 1) % zones.length;
      setFocusZoneId(zones[zoneIndex].id);
    }
  }, [zones]);

  const handleSelectRoom = useCallback(async (roomId: string) => {
    setSelectedRoomId(roomId);
    const allRooms = zones.flatMap(z => z.rooms);
    const currentRoom = allRooms.find(r => r.id === roomId);

    if (currentRoom && currentRoom.cleaningTasks.length === 0 && !currentRoom.tasksFetched) {
      setIsLoading(true);
      setError(null);
      try {
        const tasksText = await generateCleaningTasks(currentRoom.name);
        const newTasks: Task[] = tasksText.map(text => ({ id: `task_${Date.now()}_${Math.random()}`, text, completed: false }));
        
        setZones(prevZones => prevZones.map(zone => ({
          ...zone,
          rooms: zone.rooms.map(r => 
            r.id === roomId ? { ...r, cleaningTasks: newTasks, tasksFetched: true } : r
          )
        })));
      } catch (err) {
        setError('Kunde inte hämta städuppgifter. Försök igen senare.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
  }, [zones]);

  const updateRoomState = (roomId: string, updateFn: (room: Room) => Room) => {
    setZones(prevZones => prevZones.map(zone => ({
      ...zone,
      rooms: zone.rooms.map(room => room.id === roomId ? updateFn(room) : room)
    })));
  };

  const handleToggleTask = (roomId: string, taskId: string) => {
    let taskText = '';
    let isCompleted = false;

    updateRoomState(roomId, room => {
      const updatedTasks = room.cleaningTasks.map(task => {
        if (task.id === taskId) {
          taskText = task.text;
          isCompleted = !task.completed;
          return { ...task, completed: !task.completed };
        }
        return task;
      });
      return { ...room, cleaningTasks: updatedTasks };
    });

    if (isCompleted) {
      setStatsData(prev => {
        const newCounts = { ...prev.taskCompletionCounts };
        newCounts[taskText] = (newCounts[taskText] || 0) + 1;
        return { ...prev, taskCompletionCounts: newCounts };
      });
    }
  };

  const handleUncheckAll = (roomId: string) => {
    updateRoomState(roomId, room => {
      const totalTasks = room.cleaningTasks.length;
      const completedTasks = room.cleaningTasks.filter(t => t.completed).length;
      if (totalTasks > 0 && (completedTasks / totalTasks) >= 0.8) {
         setStatsData(prev => ({
           ...prev,
           roomCleanCounts: {
             ...prev.roomCleanCounts,
             [room.name]: (prev.roomCleanCounts[room.name] || 0) + 1
           }
         }));
      }

      const updatedTasks = room.cleaningTasks.map(task => ({ ...task, completed: false }));
      return { ...room, cleaningTasks: updatedTasks };
    });
  };

  const handleAddTask = (roomId: string, taskText: string) => {
    if (!taskText.trim()) return;
    const newTask: Task = {
        id: `task_${Date.now()}`,
        text: taskText.trim(),
        completed: false,
    };
    updateRoomState(roomId, room => ({
        ...room,
        cleaningTasks: [...room.cleaningTasks, newTask],
    }));
  };

  const handleAddItem = (roomId: string, itemText: string) => {
    if (!itemText.trim()) return;
    updateRoomState(roomId, room => ({
      ...room,
      restockItems: [...room.restockItems, itemText.trim()]
    }));
  };

  const handleRemoveItem = (roomId: string, itemIndex: number) => {
    updateRoomState(roomId, room => {
      const updatedItems = room.restockItems.filter((_, index) => index !== itemIndex);
      return { ...room, restockItems: updatedItems };
    });
  };

  const handleAddRoom = (name: string, zoneId: string) => {
    if (!name.trim() || !zoneId) return;

    const newRoom: Room = {
      id: `room_${Date.now()}`,
      name: name.trim(),
      icon: 'GenericRoomIcon',
      cleaningTasks: [],
      restockItems: [],
      tasksFetched: false,
    };

    setZones(prevZones => prevZones.map(zone => {
      if (zone.id === zoneId) {
        return { ...zone, rooms: [...zone.rooms, newRoom] };
      }
      return zone;
    }));
  };

  const handleMoveRoom = (roomId: string, destinationZoneId: string) => {
    let sourceZoneId = '';
    let roomToMove: Room | undefined;

    for (const zone of zones) {
        const foundRoom = zone.rooms.find(r => r.id === roomId);
        if (foundRoom) {
            roomToMove = foundRoom;
            sourceZoneId = zone.id;
            break;
        }
    }

    if (!roomToMove || sourceZoneId === destinationZoneId) {
        return;
    }

    setZones(prevZones => {
        const newZones = prevZones.map(z => ({...z, rooms: [...z.rooms]}));
        
        const sourceZone = newZones.find(z => z.id === sourceZoneId);
        const destZone = newZones.find(z => z.id === destinationZoneId);

        if (sourceZone && destZone && roomToMove) {
            sourceZone.rooms = sourceZone.rooms.filter(r => r.id !== roomId);
            destZone.rooms.push(roomToMove);
        }

        return newZones;
    });
  };


  const selectedRoom = useMemo(() => 
    zones.flatMap(z => z.rooms).find(r => r.id === selectedRoomId),
    [zones, selectedRoomId]
  );
  
  const handleBack = () => {
    setSelectedRoomId(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans">
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-blue-600">
                <HouseIcon className="w-8 h-8"/>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                Familjens Städhjälp
              </h1>
            </div>
            <nav className="flex items-center gap-2 sm:gap-4 p-1 bg-slate-100 rounded-full">
                <button 
                    onClick={() => setActiveTab('cleaning')}
                    className={`flex items-center gap-2 px-3 py-1.5 sm:px-4 text-sm font-semibold rounded-full transition-colors ${activeTab === 'cleaning' ? 'bg-white text-blue-600 shadow' : 'text-slate-600 hover:bg-slate-200'}`}
                >
                    <CleaningIcon className="w-5 h-5" />
                    <span className="hidden sm:inline">Städning</span>
                </button>
                <button 
                    onClick={() => setActiveTab('stats')}
                    className={`flex items-center gap-2 px-3 py-1.5 sm:px-4 text-sm font-semibold rounded-full transition-colors ${activeTab === 'stats' ? 'bg-white text-blue-600 shadow' : 'text-slate-600 hover:bg-slate-200'}`}
                >
                    <ChartBarIcon className="w-5 h-5" />
                    <span className="hidden sm:inline">Statistik</span>
                </button>
            </nav>
        </div>
      </header>
      
      {activeTab === 'cleaning' && (
         <main className="container mx-auto p-4 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <aside className={`md:col-span-1 lg:col-span-1 ${selectedRoomId ? 'hidden md:block' : 'block'}`}>
                <RoomSelector 
                zones={zones}
                selectedRoomId={selectedRoomId}
                onSelectRoom={handleSelectRoom}
                onAddRoom={handleAddRoom}
                onMoveRoom={handleMoveRoom}
                focusZoneId={focusZoneId}
                />
            </aside>

            <section className={`md:col-span-2 lg:col-span-3 ${selectedRoomId ? 'block' : 'hidden md:block'}`}>
                <RoomDetail 
                room={selectedRoom}
                isLoading={isLoading}
                error={error}
                onToggleTask={handleToggleTask}
                onAddItem={handleAddItem}
                onRemoveItem={handleRemoveItem}
                onBack={handleBack}
                onUncheckAll={handleUncheckAll}
                onAddTask={handleAddTask}
                />
            </section>
            </div>
        </main>
      )}

      {activeTab === 'stats' && (
        <main className="container mx-auto p-4 md:p-6">
            <Statistics stats={statsData} />
        </main>
      )}

    </div>
  );
};

export default App;