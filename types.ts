export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export type IconName = 'KitchenIcon' | 'LivingRoomIcon' | 'BathroomIcon' | 'BedroomIcon' | 'LaundryIcon' | 'GenericRoomIcon' | 'HallIcon' | 'DiningRoomIcon' | 'KidsRoomIcon' | 'FamilyRoomIcon';

export interface Room {
  id: string;
  name: string;
  icon: IconName;
  cleaningTasks: Task[];
  restockItems: string[];
  tasksFetched: boolean;
}

export interface Zone {
  id: string;
  name: string;
  rooms: Room[];
}

export interface StatsData {
    roomCleanCounts: { [roomName: string]: number };
    taskCompletionCounts: { [taskText: string]: number };
}