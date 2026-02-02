// Region data model with mock data
const regions = [
  {
    id: 'new-york',
    name: 'New York',
    country: 'United States',
    type: 'city',
    coordinates: { lat: 40.7128, lng: -74.0060 },
    timezone: 'America/New_York'
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles',
    country: 'United States',
    type: 'city',
    coordinates: { lat: 34.0522, lng: -118.2437 },
    timezone: 'America/Los_Angeles'
  },
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    type: 'city',
    coordinates: { lat: 51.5074, lng: -0.1278 },
    timezone: 'Europe/London'
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    type: 'city',
    coordinates: { lat: 35.6762, lng: 139.6503 },
    timezone: 'Asia/Tokyo'
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    type: 'city',
    coordinates: { lat: 48.8566, lng: 2.3522 },
    timezone: 'Europe/Paris'
  },
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'Australia',
    type: 'city',
    coordinates: { lat: -33.8688, lng: 151.2093 },
    timezone: 'Australia/Sydney'
  },
  {
    id: 'toronto',
    name: 'Toronto',
    country: 'Canada',
    type: 'city',
    coordinates: { lat: 43.6532, lng: -79.3832 },
    timezone: 'America/Toronto'
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    type: 'city',
    coordinates: { lat: 25.2048, lng: 55.2708 },
    timezone: 'Asia/Dubai'
  },
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    type: 'city',
    coordinates: { lat: 1.3521, lng: 103.8198 },
    timezone: 'Asia/Singapore'
  },
  {
    id: 'bangkok',
    name: 'Bangkok',
    country: 'Thailand',
    type: 'city',
    coordinates: { lat: 13.7563, lng: 100.5018 },
    timezone: 'Asia/Bangkok'
  },
  {
    id: 'berlin',
    name: 'Berlin',
    country: 'Germany',
    type: 'city',
    coordinates: { lat: 52.5200, lng: 13.4050 },
    timezone: 'Europe/Berlin'
  },
  {
    id: 'san-francisco',
    name: 'San Francisco',
    country: 'United States',
    type: 'city',
    coordinates: { lat: 37.7749, lng: -122.4194 },
    timezone: 'America/Los_Angeles'
  }
];

class Region {
  static getAll() {
    return regions;
  }

  static getById(id) {
    return regions.find(r => r.id === id);
  }

  static search(query) {
    const lowerQuery = query.toLowerCase();
    return regions.filter(r =>
      r.name.toLowerCase().includes(lowerQuery) ||
      r.country.toLowerCase().includes(lowerQuery)
    );
  }

  static getByCountry(country) {
    return regions.filter(r => r.country === country);
  }
}

module.exports = Region;
