export const venues = [
  { id: 1, name: 'Madison Square Garden', city: 'New York, NY', sport: 'Basketball', capacity: '20,789', sections: 42, lastUpdated: 'Mar 15, 2026' },
  { id: 2, name: 'Staples Center', city: 'Los Angeles, CA', sport: 'Basketball', capacity: '18,997', sections: 38, lastUpdated: 'Mar 12, 2026' },
  { id: 3, name: 'Wrigley Field', city: 'Chicago, IL', sport: 'Baseball', capacity: '41,649', sections: 56, lastUpdated: 'Mar 10, 2026' },
  { id: 4, name: 'MetLife Stadium', city: 'East Rutherford, NJ', sport: 'Football', capacity: '82,500', sections: 72, lastUpdated: 'Mar 8, 2026' },
  { id: 5, name: 'Chase Center', city: 'San Francisco, CA', sport: 'Basketball', capacity: '18,064', sections: 35, lastUpdated: 'Mar 14, 2026' },
  { id: 6, name: 'Fenway Park', city: 'Boston, MA', sport: 'Baseball', capacity: '37,755', sections: 48, lastUpdated: 'Mar 11, 2026' },
];

export const sections = [
  { id: 1, name: 'Section 101', zone: 'Lower Bowl', rows: 'A-R', seats: 324, photos: 312, tier: 'Premium' },
  { id: 2, name: 'Section 102', zone: 'Lower Bowl', rows: 'A-R', seats: 318, photos: 305, tier: 'Premium' },
  { id: 3, name: 'Section 108', zone: 'Lower Bowl', rows: 'A-T', seats: 360, photos: 348, tier: 'Premium' },
  { id: 4, name: 'Section 201', zone: 'Club Level', rows: 'A-L', seats: 216, photos: 210, tier: 'Club' },
  { id: 5, name: 'Section 205', zone: 'Club Level', rows: 'A-L', seats: 204, photos: 198, tier: 'Club' },
  { id: 6, name: 'Section 301', zone: 'Upper Deck', rows: 'A-W', seats: 414, photos: 380, tier: 'Standard' },
  { id: 7, name: 'Section 305', zone: 'Upper Deck', rows: 'A-W', seats: 420, photos: 395, tier: 'Standard' },
  { id: 8, name: 'Suite A1', zone: 'Suites', rows: '-', seats: 18, photos: 18, tier: 'Luxury' },
  { id: 9, name: 'Floor Seat 1', zone: 'Floor', rows: '1-5', seats: 50, photos: 50, tier: 'VIP' },
];

export const sharedLinks = [
  { id: 1, client: 'John Peterson', venue: 'Madison Square Garden', seat: 'Sec 108, Row 12, Seat 4', date: 'Mar 17, 2026', views: 8, status: 'active' as const },
  { id: 2, client: 'Sarah Miller', venue: 'Wrigley Field', seat: 'Sec 201, Row C, Seat 7', date: 'Mar 16, 2026', views: 12, status: 'active' as const },
  { id: 3, client: 'Corporate Group - Acme', venue: 'MetLife Stadium', seat: 'Suite A1', date: 'Mar 15, 2026', views: 24, status: 'active' as const },
  { id: 4, client: 'David Chen', venue: 'Chase Center', seat: 'Sec 101, Row A, Seat 1', date: 'Mar 14, 2026', views: 5, status: 'active' as const },
  { id: 5, client: 'Emily Brown', venue: 'Fenway Park', seat: 'Sec 305, Row F, Seat 12', date: 'Mar 10, 2026', views: 3, status: 'expired' as const },
  { id: 6, client: 'Michael Wong', venue: 'Staples Center', seat: 'Floor 1, Row 2, Seat 3', date: 'Mar 8, 2026', views: 15, status: 'expired' as const },
];

export const stats = { venues: 8, totalSeats: 12450, sharedToday: 23, activeClients: 5 };
