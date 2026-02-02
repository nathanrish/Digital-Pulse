// Generate realistic mock data for population index
// In a real app, this would fetch from actual online activity data sources

const generateCurrentIndex = (regionId, baseValue = 50) => {
  // Simulate daily variations with some randomness
  const hour = new Date().getHours();
  const dayOfWeek = new Date().getDay();
  
  // Peak hours are typically 6 PM - 11 PM
  let timeMultiplier = 0.6;
  if (hour >= 18 && hour <= 23) {
    timeMultiplier = 1.2;
  } else if (hour >= 12 && hour <= 17) {
    timeMultiplier = 1.0;
  } else if (hour >= 8 && hour <= 11) {
    timeMultiplier = 0.8;
  } else if (hour >= 0 && hour <= 5) {
    timeMultiplier = 0.3;
  }

  // Weekends typically have more activity
  const dayMultiplier = (dayOfWeek === 0 || dayOfWeek === 6) ? 1.1 : 1.0;

  // Generate region-specific base values (some regions naturally more active)
  const regionBases = {
    'new-york': 75,
    'los-angeles': 72,
    'london': 68,
    'tokyo': 70,
    'paris': 65,
    'sydney': 60,
    'toronto': 62,
    'dubai': 58,
    'singapore': 65,
    'bangkok': 63,
    'berlin': 60,
    'san-francisco': 73
  };

  const base = regionBases[regionId] || baseValue;
  
  // Add random variation
  const noise = (Math.random() - 0.5) * 15;
  
  let value = base * timeMultiplier * dayMultiplier + noise;
  
  // Clamp between 0 and 100
  return Math.max(0, Math.min(100, Math.round(value * 10) / 10));
};

const generateHistoricalData = (regionId, hoursBack = 24) => {
  const data = [];
  const now = new Date();
  
  for (let i = hoursBack; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    
    // Simulate varying activity throughout the day
    const hour = timestamp.getHours();
    let timeMultiplier = 0.6;
    if (hour >= 18 && hour <= 23) {
      timeMultiplier = 1.2;
    } else if (hour >= 12 && hour <= 17) {
      timeMultiplier = 1.0;
    } else if (hour >= 8 && hour <= 11) {
      timeMultiplier = 0.8;
    } else if (hour >= 0 && hour <= 5) {
      timeMultiplier = 0.3;
    }

    const regionBases = {
      'new-york': 75,
      'los-angeles': 72,
      'london': 68,
      'tokyo': 70,
      'paris': 65,
      'sydney': 60,
      'toronto': 62,
      'dubai': 58,
      'singapore': 65,
      'bangkok': 63,
      'berlin': 60,
      'san-francisco': 73
    };

    const base = regionBases[regionId] || 50;
    const noise = (Math.sin(i / 3) + Math.random() - 0.5) * 10;
    let value = base * timeMultiplier + noise;
    
    value = Math.max(0, Math.min(100, Math.round(value * 10) / 10));
    
    data.push({
      timestamp: timestamp.toISOString(),
      value: value,
      hour: timestamp.getHours()
    });
  }
  
  return data;
};

const generateWeeklyData = (regionId) => {
  const data = [];
  const now = new Date();
  
  for (let day = 6; day >= 0; day--) {
    const date = new Date(now.getTime() - day * 24 * 60 * 60 * 1000);
    const dayOfWeek = date.getDay();
    const dayMultiplier = (dayOfWeek === 0 || dayOfWeek === 6) ? 1.1 : 1.0;
    
    const regionBases = {
      'new-york': 75,
      'los-angeles': 72,
      'london': 68,
      'tokyo': 70,
      'paris': 65,
      'sydney': 60,
      'toronto': 62,
      'dubai': 58,
      'singapore': 65,
      'bangkok': 63,
      'berlin': 60,
      'san-francisco': 73
    };

    const base = regionBases[regionId] || 50;
    const value = base * dayMultiplier + (Math.random() - 0.5) * 8;
    
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    data.push({
      timestamp: date.toISOString(),
      date: dayNames[dayOfWeek],
      value: Math.max(0, Math.min(100, Math.round(value * 10) / 10))
    });
  }
  
  return data;
};

const generateMonthlyData = (regionId) => {
  const data = [];
  const now = new Date();
  
  for (let day = 29; day >= 0; day--) {
    const date = new Date(now.getTime() - day * 24 * 60 * 60 * 1000);
    const dayOfWeek = date.getDay();
    const dayMultiplier = (dayOfWeek === 0 || dayOfWeek === 6) ? 1.1 : 1.0;
    
    const regionBases = {
      'new-york': 75,
      'los-angeles': 72,
      'london': 68,
      'tokyo': 70,
      'paris': 65,
      'sydney': 60,
      'toronto': 62,
      'dubai': 58,
      'singapore': 65,
      'bangkok': 63,
      'berlin': 60,
      'san-francisco': 73
    };

    const base = regionBases[regionId] || 50;
    const value = base * dayMultiplier + (Math.random() - 0.5) * 12;
    
    data.push({
      timestamp: date.toISOString(),
      dayOfMonth: date.getDate(),
      value: Math.max(0, Math.min(100, Math.round(value * 10) / 10))
    });
  }
  
  return data;
};

module.exports = {
  generateCurrentIndex,
  generateHistoricalData,
  generateWeeklyData,
  generateMonthlyData
};
