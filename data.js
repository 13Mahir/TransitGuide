// data.js — All mock data for the prototype

const STATIONS = [
  {
    id: 'central', name: 'Central Station', icon: 'train-front',
    primaryLine: 'Blue', lines: ['Blue Line', 'Red Line'],
    estimatedMinutes: 0, platform: 1,
    facilities: ['elevator', 'tactile', 'wheelchair', 'restrooms', 'ticket-machine'],
    isCurrentStation: true, emoji: '🚉',
    alternateNames: ['Central', 'City Centre Station'],
  },
  {
    id: 'airport', name: 'International Airport T1', icon: 'plane',
    primaryLine: 'Blue', lines: ['Blue Line'],
    estimatedMinutes: 42, platform: 4,
    facilities: ['elevator', 'tactile', 'wheelchair', 'restrooms', 'info-desk'],
    emoji: '✈️', alternateNames: ['Airport', 'T1', 'Terminal 1'],
  },
  {
    id: 'museum', name: 'National Museum', icon: 'landmark',
    primaryLine: 'Green', lines: ['Green Line'],
    estimatedMinutes: 18, platform: 2,
    facilities: ['elevator', 'tactile', 'wheelchair'],
    emoji: '🏛️', alternateNames: ['Museum', 'Heritage Centre'],
  },
  {
    id: 'hospital', name: 'City General Hospital', icon: 'cross',
    primaryLine: 'Red', lines: ['Red Line'],
    estimatedMinutes: 12, platform: 3,
    facilities: ['elevator', 'tactile', 'wheelchair', 'priority-seating'],
    emoji: '🏥', alternateNames: ['Hospital', 'City Hospital'],
  },
  {
    id: 'university', name: 'University Campus', icon: 'graduation-cap',
    primaryLine: 'Yellow', lines: ['Yellow Line', 'Green Line'],
    estimatedMinutes: 25, platform: 5,
    facilities: ['elevator', 'tactile', 'restrooms'],
    emoji: '🎓', alternateNames: ['Uni', 'Campus'],
  },
  {
    id: 'market', name: 'Central Market', icon: 'shopping-bag',
    primaryLine: 'Red', lines: ['Red Line', 'Yellow Line'],
    estimatedMinutes: 8, platform: 2,
    facilities: ['elevator', 'tactile', 'restrooms', 'ticket-machine'],
    emoji: '🛍️', alternateNames: ['Market', 'Shopping Centre'],
  },
  {
    id: 'stadium', name: 'Sports Stadium', icon: 'trophy',
    primaryLine: 'Purple', lines: ['Purple Line'],
    estimatedMinutes: 30, platform: 6,
    facilities: ['elevator', 'wheelchair', 'restrooms'],
    emoji: '🏟️', alternateNames: ['Stadium', 'Sports Ground'],
  },
  {
    id: 'park', name: 'City Gardens', icon: 'tree-pine',
    primaryLine: 'Green', lines: ['Green Line'],
    estimatedMinutes: 14, platform: 1,
    facilities: ['tactile'],
    emoji: '🌳', alternateNames: ['Park', 'Gardens'],
  },
];

const POPULAR_DESTINATIONS = ['airport', 'museum', 'hospital', 'university', 'market', 'stadium'];

const ROUTE_TEMPLATES = {
  default: [
    {
      id: 'route-1', badge: '⚡ Fastest', badgeClass: 'badge-recommended',
      durationMin: 38, transfers: 1, fare: 45,
      segments: [
        { line: 'Blue', lineCss: 'line-blue', stops: 6, from: 'Central', to: 'City Hub' },
        { line: 'Red', lineCss: 'line-red', stops: 4, from: 'City Hub', to: 'Destination' },
      ],
      steps: [
        { type: 'walk', icon: 'footprints', badge: 'Walk', badgeClass: 'badge-walk', duration: '~3 min', title: 'Go to Platform 3', description: 'Head straight from the main entrance. Platform 3 is on Level 2. Use the escalator on your right.', heroIcon: 'arrow-up' },
        { type: 'board', icon: 'train-front', badge: 'Board', badgeClass: 'badge-board', duration: 'Next: 4 min', title: 'Board Blue Line Train', description: 'Take any Blue Line train heading towards City Hub Terminal. Trains run every 6 minutes.', heroIcon: 'train-front' },
        { type: 'ride', icon: 'zap', badge: 'Ride', badgeClass: 'badge-ride', duration: '18 min · 6 stops', title: 'Ride for 6 Stops', description: 'Stay on the Blue Line for 6 stops until you reach City Hub. Check the display above the doors.', heroIcon: 'map' },
        { type: 'transfer', icon: 'arrow-right-left', badge: 'Transfer', badgeClass: 'badge-transfer', duration: '~5 min', title: 'Transfer at City Hub', description: 'Exit through the yellow gate. Follow signs for Red Line. Platform 7 is on the same level.', heroIcon: 'arrow-right-left' },
        { type: 'board', icon: 'train-front', badge: 'Board', badgeClass: 'badge-board', duration: 'Next: 2 min', title: 'Board Red Line Train', description: 'Take the Red Line heading toward Airport/Terminal. Your destination is 4 stops away.', heroIcon: 'train-front' },
        { type: 'exit', icon: 'door-open', badge: 'Exit', badgeClass: 'badge-exit', duration: 'Final stop', title: 'Exit at Your Destination', description: 'Take Exit B for the main terminal. Look for signage on the right side of the platform.', heroIcon: 'map-pin' },
      ],
    },
    {
      id: 'route-2', badge: '🔄 Fewest Changes', badgeClass: 'badge-fewest',
      durationMin: 52, transfers: 0, fare: 38,
      segments: [
        { line: 'Green', lineCss: 'line-green', stops: 10, from: 'Central', to: 'Destination' },
      ],
      steps: [
        { type: 'walk', icon: 'footprints', badge: 'Walk', badgeClass: 'badge-walk', duration: '~2 min', title: 'Go to Platform 5', description: 'Platform 5 is at the far end of the station. Follow the green signs.', heroIcon: 'arrow-up' },
        { type: 'board', icon: 'train-front', badge: 'Board', badgeClass: 'badge-board', duration: 'Next: 7 min', title: 'Board Green Line Direct', description: 'This is a direct service — no changes required. Ride for 10 stops.', heroIcon: 'train-front' },
        { type: 'exit', icon: 'door-open', badge: 'Exit', badgeClass: 'badge-exit', duration: 'Final stop', title: 'Exit at Your Destination', description: 'Follow the exit signs. Use the lift for level access.', heroIcon: 'map-pin' },
      ],
    },
    {
      id: 'route-3', badge: '💰 Cheapest', badgeClass: 'badge-cheapest',
      durationMin: 68, transfers: 2, fare: 22,
      segments: [
        { line: 'Yellow', lineCss: 'line-yellow', stops: 4, from: 'Central', to: 'Park Gate' },
        { line: 'Purple', lineCss: 'line-purple', stops: 6, from: 'Park Gate', to: 'South Hub' },
        { line: 'Red', lineCss: 'line-red', stops: 3, from: 'South Hub', to: 'Destination' },
      ],
      steps: [
        { type: 'walk', icon: 'footprints', badge: 'Walk', badgeClass: 'badge-walk', duration: '~4 min', title: 'Go to Platform 1', description: 'Platform 1 is on the ground level, follow the yellow signs from the entrance.', heroIcon: 'arrow-up' },
        { type: 'board', icon: 'train-front', badge: 'Board', badgeClass: 'badge-board', duration: 'Next: 5 min', title: 'Board Yellow Line Train', description: 'Take the Yellow Line towards Park Gate. Trains run every 8 minutes.', heroIcon: 'train-front' },
        { type: 'ride', icon: 'zap', badge: 'Ride', badgeClass: 'badge-ride', duration: '12 min · 4 stops', title: 'Ride for 4 Stops', description: 'Stay on the Yellow Line for 4 stops until Park Gate.', heroIcon: 'map' },
        { type: 'transfer', icon: 'arrow-right-left', badge: 'Transfer', badgeClass: 'badge-transfer', duration: '~6 min', title: 'Transfer at Park Gate', description: 'Follow signs to Purple Line. Use the underground passage to reach Platform 4.', heroIcon: 'arrow-right-left' },
        { type: 'board', icon: 'train-front', badge: 'Board', badgeClass: 'badge-board', duration: 'Next: 3 min', title: 'Board Purple Line Train', description: 'Take the Purple Line towards South Hub. Ride for 6 stops.', heroIcon: 'train-front' },
        { type: 'transfer', icon: 'arrow-right-left', badge: 'Transfer', badgeClass: 'badge-transfer', duration: '~4 min', title: 'Transfer at South Hub', description: 'Exit and follow signs for Red Line Platform 2.', heroIcon: 'arrow-right-left' },
        { type: 'board', icon: 'train-front', badge: 'Board', badgeClass: 'badge-board', duration: 'Next: 4 min', title: 'Board Red Line Train', description: 'Take the Red Line for 3 final stops to your destination.', heroIcon: 'train-front' },
        { type: 'exit', icon: 'door-open', badge: 'Exit', badgeClass: 'badge-exit', duration: 'Final stop', title: 'Exit at Your Destination', description: 'Follow Exit A signs. The main exit is on your left after the gates.', heroIcon: 'map-pin' },
      ],
    },
  ]
};

const FACILITIES_MAP = {
  elevator:           { icon: 'arrow-up-from-dot', label: 'Elevator',        available: true },
  tactile:            { icon: 'accessibility',      label: 'Tactile Path',   available: true },
  wheelchair:         { icon: 'accessibility',      label: 'Wheelchair',     available: true },
  restrooms:          { icon: 'door-open',          label: 'Restrooms',      available: true },
  'ticket-machine':   { icon: 'credit-card',        label: 'Ticket Machine', available: true },
  'info-desk':        { icon: 'info',               label: 'Info Desk',      available: true },
  'priority-seating': { icon: 'armchair',            label: 'Priority Seat',  available: true },
};

function getUpcomingTrains(lineColor, direction) {
  const now = new Date();
  return [
    { time: formatTime(new Date(now.getTime() + 4 * 60000)), direction, platform: '3', status: 'arriving' },
    { time: formatTime(new Date(now.getTime() + 10 * 60000)), direction, platform: '3', status: 'ontime' },
    { time: formatTime(new Date(now.getTime() + 16 * 60000)), direction, platform: '3', status: 'ontime' },
  ];
}

function formatTime(date) {
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}
