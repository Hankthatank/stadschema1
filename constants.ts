import { Zone } from './types';

export const INITIAL_ZONES: Zone[] = [
  {
    id: 'zone1',
    name: 'Zon 1: Hall / Matsal',
    rooms: [
      {
        id: 'hall',
        name: 'Hall',
        icon: 'HallIcon',
        cleaningTasks: [],
        restockItems: [],
        tasksFetched: false,
      },
      {
        id: 'dining_room',
        name: 'Matsal',
        icon: 'DiningRoomIcon',
        cleaningTasks: [],
        restockItems: [],
        tasksFetched: false,
      },
    ],
  },
  {
    id: 'zone2',
    name: 'Zon 2: Kök',
    rooms: [
      {
        id: 'kitchen',
        name: 'Kök',
        icon: 'KitchenIcon',
        cleaningTasks: [],
        restockItems: ['Diskmedel', 'Kökssvamp', 'Bakplåtspapper'],
        tasksFetched: false,
      },
    ],
  },
  {
    id: 'zone3',
    name: 'Zon 3: Badrum / Tvättstuga',
    rooms: [
       {
        id: 'bathroom',
        name: 'Badrum',
        icon: 'BathroomIcon',
        cleaningTasks: [],
        restockItems: ['Toalettpapper', 'Tvål', 'Tandkräm'],
        tasksFetched: false,
      },
      {
        id: 'laundry_room',
        name: 'Tvättstuga',
        icon: 'LaundryIcon',
        cleaningTasks: [],
        restockItems: ['Tvättmedel', 'Sköljmedel'],
        tasksFetched: false,
      },
    ],
  },
  {
    id: 'zone4',
    name: 'Zon 4: Sovrum / Barnrum',
    rooms: [
      {
        id: 'bedroom',
        name: 'Sovrum',
        icon: 'BedroomIcon',
        cleaningTasks: [],
        restockItems: [],
        tasksFetched: false,
      },
      {
        id: 'kids_room',
        name: 'Barnrum',
        icon: 'KidsRoomIcon',
        cleaningTasks: [],
        restockItems: [],
        tasksFetched: false,
      },
    ],
  },
  {
    id: 'zone5',
    name: 'Zon 5: Vardagsrum / Allrum',
    rooms: [
      {
        id: 'living_room',
        name: 'Vardagsrum',
        icon: 'LivingRoomIcon',
        cleaningTasks: [],
        restockItems: [],
        tasksFetched: false,
      },
       {
        id: 'family_room',
        name: 'Allrum',
        icon: 'FamilyRoomIcon',
        cleaningTasks: [],
        restockItems: [],
        tasksFetched: false,
      },
    ],
  },
];
