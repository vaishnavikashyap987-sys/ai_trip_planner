// Dynamic premium data generator for the AI Trip Planner frontend.
// Automatically adapts based on destination keywords (Paris, Bali, Tokyo, London, Goa, Kashmir, Swiss, etc.)

const fallbackPhotos = [
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80'
];

const KEYWORD_MAPS = {
  paris: ['paris', 'france', 'lyon', 'marseille', 'nice', 'cannes', 'bordeaux', 'strasbourg', 'versailles', 'louvre', 'eiffel'],
  bali: ['bali', 'ubud', 'seminyak', 'kuta', 'uluwatu', 'canggu', 'nusa dua', 'denpasar', 'sanur', 'indonesia'],
  swiss: ['swiss', 'switzerland', 'zurich', 'geneva', 'bern', 'luzern', 'lucerne', 'interlaken', 'wengen', 'zermatt', 'alps', 'basel', 'lausanne', 'chf'],
  tokyo: ['tokyo', 'japan', 'kyoto', 'osaka', 'shinjuku', 'shibuya', 'ginza', 'akihabara', 'nara', 'hiroshima', 'fuji', 'yokohama'],
  goa: ['goa', 'panaji', 'panjim', 'calangute', 'baga', 'anjuna', 'candolim', 'colva', 'margao', 'vagator', 'benaulim']
};

const DESTINATION_CONFIGS = {
  paris: {
    flag: '🇫🇷',
    visa: 'Schengen Visa Required (or Visa-Free for EU/US)',
    timezone: 'GMT+1 (Central European Time)',
    currency: 'Euro (€)',
    language: 'French',
    weatherToday: { temp: '24°C', condition: 'Partly Cloudy', icon: 'cloud-sun' },
    weatherForecast: [
      { day: 'Mon', temp: '24°C', condition: 'Cloudy' },
      { day: 'Tue', temp: '26°C', condition: 'Sunny' },
      { day: 'Wed', temp: '25°C', condition: 'Sunny' },
      { day: 'Thu', temp: '22°C', condition: 'Showers' },
      { day: 'Fri', temp: '21°C', condition: 'Partly Cloudy' },
      { day: 'Sat', temp: '23°C', condition: 'Sunny' },
      { day: 'Sun', temp: '24°C', condition: 'Sunny' }
    ],
    hotels: [
      { name: 'Hôtel Plaza Athénée', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80', rating: '4.9', price: '€240', distance: '0.4 km from Eiffel Tower' },
      { name: 'Le Bristol Paris', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80', rating: '4.8', price: '€390', distance: '1.2 km from Louvre' },
      { name: 'Hôtel Regina Louvre', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80', rating: '4.7', price: '€110', distance: '0.1 km from Center' },
      { name: 'Shangri-La Paris', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80', rating: '4.9', price: '€420', distance: '0.6 km from Eiffel Tower' },
      { name: 'The Peninsula Paris', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80', rating: '4.8', price: '€380', distance: '1.0 km from Arc de Triomphe' },
      { name: 'Hôtel de Crillon', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80', rating: '4.9', price: '€450', distance: '0.2 km from Concorde' },
      { name: 'Mandarin Oriental Paris', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80', rating: '4.7', price: '€310', distance: '0.5 km from Louvre' },
      { name: 'Pullman Paris Tour Eiffel', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80', rating: '4.6', price: '€190', distance: '0.3 km from Eiffel Tower' }
    ],
    flights: [
      { airline: 'Air France', logo: 'AF', departure: '09:25 AM', arrival: '02:40 PM', duration: '8h 45m', price: '€550', status: 'Scheduled' },
      { airline: 'Air India', logo: 'AI', departure: '01:15 PM', arrival: '06:50 PM', duration: '9h 05m', price: '€480', status: 'Scheduled' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1499856871958-5b9647a64060?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1508873696983-2df519fcd3ad?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1522093007474-d86e9b99c2ae?auto=format&fit=crop&w=600&q=80'
    ]
  },
  bali: {
    flag: '🇮🇩',
    visa: 'Visa on Arrival (VoA) / Electronic Visa (e-VOA)',
    timezone: 'GMT+8 (Central Indonesian Time)',
    currency: 'Indonesian Rupiah (IDR)',
    language: 'Balinese & Indonesian',
    weatherToday: { temp: '29°C', condition: 'Sunny & Humid', icon: 'sun' },
    weatherForecast: [
      { day: 'Mon', temp: '29°C', condition: 'Sunny' },
      { day: 'Tue', temp: '30°C', condition: 'Sunny' },
      { day: 'Wed', temp: '31°C', condition: 'Sunny' },
      { day: 'Thu', temp: '28°C', condition: 'Humid Rain' },
      { day: 'Fri', temp: '29°C', condition: 'Partly Cloudy' },
      { day: 'Sat', temp: '30°C', condition: 'Sunny' },
      { day: 'Sun', temp: '30°C', condition: 'Sunny' }
    ],
    hotels: [
      { name: 'Four Seasons Resort Sayan', image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80', rating: '4.9', price: 'Rp 2,400,000', distance: '1.5 km from Ubud Center' },
      { name: 'The Kayon Jungle Resort', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80', rating: '4.8', price: 'Rp 1,200,000', distance: '4.0 km from Tegallalang' },
      { name: 'Maya Ubud Resort & Spa', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80', rating: '4.7', price: 'Rp 800,000', distance: '0.8 km from Center' },
      { name: 'Alila Villas Uluwatu', image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80', rating: '4.9', price: 'Rp 3,500,000', distance: '2.0 km from Uluwatu' },
      { name: 'Ayana Resort Bali', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80', rating: '4.8', price: 'Rp 2,100,000', distance: '1.0 km from Jimbaran' },
      { name: 'The Seminyak Beach Resort', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80', rating: '4.7', price: 'Rp 1,600,000', distance: '0.1 km from Seminyak' },
      { name: 'W Bali Seminyak', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80', rating: '4.8', price: 'Rp 2,800,000', distance: '0.3 km from Beach' },
      { name: 'Padma Resort Ubud', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80', rating: '4.6', price: 'Rp 1,400,000', distance: '5.0 km from Center' }
    ],
    flights: [
      { airline: 'Singapore Airlines', logo: 'SQ', departure: '09:05 AM', arrival: '08:35 PM', duration: '9h 00m', price: 'Rp 6,800,000', status: 'Scheduled' },
      { airline: 'VietJet Air', logo: 'VJ', departure: '12:10 AM', arrival: '09:50 AM', duration: '7h 10m', price: 'Rp 4,200,000', status: 'Scheduled' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1518548419070-ad8e04e8d350?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=600&q=80'
    ]
  },
  swiss: {
    flag: '🇨🇭',
    visa: 'Schengen Visa Required',
    timezone: 'GMT+1 (Central European Time)',
    currency: 'Swiss Franc (CHF)',
    language: 'German, French, Italian',
    weatherToday: { temp: '16°C', condition: 'Sunny & Crisp', icon: 'cloud-sun' },
    weatherForecast: [
      { day: 'Mon', temp: '16°C', condition: 'Sunny' },
      { day: 'Tue', temp: '17°C', condition: 'Partly Cloudy' },
      { day: 'Wed', temp: '18°C', condition: 'Sunny' },
      { day: 'Thu', temp: '15°C', condition: 'Cloudy' },
      { day: 'Fri', temp: '12°C', condition: 'Showers' },
      { day: 'Sat', temp: '14°C', condition: 'Sunny' },
      { day: 'Sun', temp: '16°C', condition: 'Sunny' }
    ],
    hotels: [
      { name: 'The Dolder Grand Zurich', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80', rating: '4.9', price: 'CHF 380', distance: '2.0 km from Zurich Center' },
      { name: 'Hotel Bellevue Palace Bern', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80', rating: '4.8', price: 'CHF 240', distance: '0.2 km from Parliament' },
      { name: 'Alpine Hotel Wengen', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80', rating: '4.7', price: 'CHF 140', distance: 'Near Wengen Railway' },
      { name: 'Badrutts Palace Hotel', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80', rating: '4.9', price: 'CHF 490', distance: '0.2 km from St. Moritz' },
      { name: 'Grand Hotel Les Trois Rois', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80', rating: '4.8', price: 'CHF 350', distance: '0.1 km from Basel Rhine' },
      { name: 'Victoria Jungfrau Interlaken', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80', rating: '4.7', price: 'CHF 290', distance: '0.4 km from Interlaken' },
      { name: 'The Chedi Andermatt', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80', rating: '4.9', price: 'CHF 420', distance: '0.5 km from gemsstock' },
      { name: 'Hotel Central Luzern', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80', rating: '4.5', price: 'CHF 160', distance: '0.3 km from Bridge' }
    ],
    flights: [
      { airline: 'Swiss International Air', logo: 'LX', departure: '01:50 AM', arrival: '06:15 AM', duration: '8h 55m', price: 'CHF 850', status: 'Scheduled' },
      { airline: 'Lufthansa', logo: 'LH', departure: '03:40 AM', arrival: '11:15 AM', duration: '12h 05m', price: 'CHF 620', status: 'Scheduled' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80'
    ]
  },
  tokyo: {
    flag: '🇯🇵',
    visa: 'Short-Term Tourist Visa Required / eVisa',
    timezone: 'GMT+9 (Japan Standard Time)',
    currency: 'Japanese Yen (¥)',
    language: 'Japanese',
    weatherToday: { temp: '22°C', condition: 'Sunny', icon: 'sun' },
    weatherForecast: [
      { day: 'Mon', temp: '22°C', condition: 'Sunny' },
      { day: 'Tue', temp: '24°C', condition: 'Sunny' },
      { day: 'Wed', temp: '23°C', condition: 'Partly Cloudy' },
      { day: 'Thu', temp: '20°C', condition: 'Rainy' },
      { day: 'Fri', temp: '19°C', condition: 'Overcast' },
      { day: 'Sat', temp: '21°C', condition: 'Sunny' },
      { day: 'Sun', temp: '22°C', condition: 'Sunny' }
    ],
    hotels: [
      { name: 'Aman Tokyo', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80', rating: '4.9', price: '¥62,000', distance: '0.1 km from Otemachi Station' },
      { name: 'Park Hyatt Tokyo', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80', rating: '4.8', price: '¥44,000', distance: '1.0 km from Shinjuku Station' },
      { name: 'Hotel Gracery Shinjuku', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80', rating: '4.6', price: '¥7,200', distance: '0.4 km from Center' },
      { name: 'The Ritz-Carlton Tokyo', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80', rating: '4.9', price: '¥58,000', distance: '0.2 km from Roppongi' },
      { name: 'Mandarin Oriental Tokyo', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80', rating: '4.8', price: '¥52,000', distance: '0.1 km from Nihonbashi' },
      { name: 'Hotel Metropolitan Tokyo', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80', rating: '4.6', price: '¥14,000', distance: '0.2 km from Ikebukuro' },
      { name: 'Trunk Hotel Tokyo', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80', rating: '4.7', price: '¥28,000', distance: '0.5 km from Shibuya' },
      { name: 'Capsule Hotel Anshin Oyado', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80', rating: '4.5', price: '¥5,500', distance: '0.2 km from Station' }
    ],
    flights: [
      { airline: 'Japan Airlines', logo: 'JL', departure: '07:15 PM', arrival: '06:35 AM', duration: '7h 50m', price: '¥85,000', status: 'Scheduled' },
      { airline: 'All Nippon Airways', logo: 'NH', departure: '11:20 PM', arrival: '10:55 AM', duration: '8h 05m', price: '¥72,000', status: 'Scheduled' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?auto=format&fit=crop&w=600&q=80'
    ]
  },
  goa: {
    flag: '🇮🇳',
    visa: 'Visa Free (Domestic) / eVisa for foreign tourists',
    timezone: 'GMT+5:30 (Indian Standard Time)',
    currency: 'Indian Rupee (₹)',
    language: 'Konkani & English',
    weatherToday: { temp: '31°C', condition: 'Sunny & Breeze', icon: 'sun' },
    weatherForecast: [
      { day: 'Mon', temp: '31°C', condition: 'Sunny' },
      { day: 'Tue', temp: '32°C', condition: 'Sunny' },
      { day: 'Wed', temp: '31°C', condition: 'Partly Cloudy' },
      { day: 'Thu', temp: '30°C', condition: 'Humid' },
      { day: 'Fri', temp: '29°C', condition: 'Light Shower' },
      { day: 'Sat', temp: '31°C', condition: 'Sunny' },
      { day: 'Sun', temp: '31°C', condition: 'Sunny' }
    ],
    hotels: [
      { name: 'Taj Exotica Resort & Spa', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80', rating: '4.8', price: '₹18,500', distance: '0.1 km from Benaulim Beach' },
      { name: 'W Goa', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80', rating: '4.7', price: '₹12,000', distance: '0.3 km from Vagator Beach' },
      { name: 'Lemon Tree Amarante Beach', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80', rating: '4.4', price: '₹2,500', distance: '0.5 km from Candolim Beach' },
      { name: 'The Leela Goa', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80', rating: '4.9', price: '₹22,000', distance: '0.1 km from Mobor Beach' },
      { name: 'Alila Diwa Goa', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80', rating: '4.7', price: '₹10,500', distance: '0.5 km from Gonsua Beach' },
      { name: 'Novotel Goa Resort & Spa', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80', rating: '4.5', price: '₹6,800', distance: '1.2 km from Candolim' },
      { name: 'Goan Heritage Hotel', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80', rating: '4.3', price: '₹3,200', distance: '0.1 km from Calangute' },
      { name: 'Cidade de Goa', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80', rating: '4.6', price: '₹9,000', distance: '0.1 km from Vainguinim' }
    ],
    flights: [
      { airline: 'IndiGo Airlines', logo: '6E', departure: '08:15 AM', arrival: '10:55 AM', duration: '2h 40m', price: '₹5,800', status: 'Scheduled' },
      { airline: 'Air India Express', logo: 'IX', departure: '05:30 PM', arrival: '08:10 PM', duration: '2h 40m', price: '₹6,200', status: 'Scheduled' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1587922449488-751052968f4a?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=600&q=80'
    ]
  }
};

const DEFAULT_CONFIG = {
  flag: '🌍',
  visa: 'Tourist Visa Required (Check local embassy)',
  timezone: 'GMT+5:30 (Indian Standard Time)',
  currency: 'Indian Rupee (₹)',
  language: 'English & Local Dialects',
  weatherToday: { temp: '26°C', condition: 'Clear Sky', icon: 'sun' },
  weatherForecast: [
    { day: 'Mon', temp: '26°C', condition: 'Sunny' },
    { day: 'Tue', temp: '27°C', condition: 'Sunny' },
    { day: 'Wed', temp: '28°C', condition: 'Sunny' },
    { day: 'Thu', temp: '25°C', condition: 'Partly Cloudy' },
    { day: 'Fri', temp: '24°C', condition: 'Cloudy' },
    { day: 'Sat', temp: '26°C', condition: 'Sunny' },
    { day: 'Sun', temp: '27°C', condition: 'Sunny' }
  ],
  hotels: [
    { name: 'Luxury Palace & Spa', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80', rating: '4.8', price: '₹14,500', distance: '1.2 km from Landmark' },
    { name: 'Premier Garden Hotel', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80', rating: '4.5', price: '₹8,900', distance: '0.8 km from City Center' },
    { name: 'Scenic View Inn', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80', rating: '4.3', price: '₹4,500', distance: '2.5 km from Airport' }
  ],
  flights: [
    { airline: 'IndiGo Airlines', logo: '6E', departure: '06:00 AM', arrival: '09:30 AM', duration: '3h 30m', price: '₹6,500', status: 'Scheduled' },
    { airline: 'Air India', logo: 'AI', departure: '03:15 PM', arrival: '07:05 PM', duration: '3h 50m', price: '₹8,200', status: 'Scheduled' }
  ],
  gallery: fallbackPhotos
};

export function getPremiumDetails(destinationName) {
  if (!destinationName) return DEFAULT_CONFIG;
  
  const searchKey = destinationName.toLowerCase().trim();
  for (const [key, config] of Object.entries(DESTINATION_CONFIGS)) {
    const keywords = KEYWORD_MAPS[key] || [key];
    if (keywords.some(kw => searchKey.includes(kw))) {
      return { ...config };
    }
  }
  
  // Classify the destination to provide highly realistic dynamic weather, timezone, language, and visa defaults
  let temp = '25°C';
  let condition = 'Mild & Clear';
  let icon = 'sun';
  let flag = '🌍';
  let currency = 'Indian Rupee (₹)';
  let visa = 'Tourist Visa Required (Check local embassy)';
  let timezone = 'GMT+5:30 (Indian Standard Time)';
  let language = 'English & Local Dialects';
  
  // Cold regions
  if (/(shimla|manali|kashmir|srinagar|leh|ladakh|swiss|switzerland|alps|zermatt|himalayas|gulmarg|iceland|norway|finland|canada|russia|alaska)/i.test(searchKey)) {
    temp = '13°C';
    condition = 'Crisp & Cool';
    icon = 'cloud-snow';
    flag = '🏔️';
    if (/(swiss|switzerland|alps|zermatt)/i.test(searchKey)) {
      currency = 'Swiss Franc (CHF)';
      visa = 'Schengen Visa Required';
      timezone = 'GMT+1 (CET)';
      language = 'German, French, Italian';
      flag = '🇨🇭';
    } else if (/(norway|iceland|finland)/i.test(searchKey)) {
      currency = 'Euro (€) / Local Krone';
      visa = 'Schengen Visa Required';
      timezone = 'GMT+1';
      language = 'Nordic Languages';
      flag = '🇳🇴';
    } else if (/(canada)/i.test(searchKey)) {
      currency = 'Canadian Dollar (C$)';
      visa = 'eTA Required';
      timezone = 'GMT-5';
      language = 'English & French';
      flag = '🇨🇦';
    }
  }
  // Hot Desert/Gulf regions
  else if (/(dubai|egypt|cairo|rajasthan|jaipur|udaipur|jaisalmer|sahara|abudhabi|qatar|doha|riyadh|saudi)/i.test(searchKey)) {
    temp = '34°C';
    condition = 'Sunny & Dry';
    icon = 'sun';
    flag = '🏜️';
    if (/(dubai|abudhabi|uae)/i.test(searchKey)) {
      currency = 'UAE Dirham (AED)';
      visa = 'Tourist Visa on Arrival / eVisa';
      timezone = 'GMT+4';
      language = 'Arabic & English';
      flag = '🇦🇪';
    } else if (/(egypt|cairo)/i.test(searchKey)) {
      currency = 'Egyptian Pound (EGP)';
      visa = 'Visa on Arrival Required';
      timezone = 'GMT+3';
      language = 'Arabic';
      flag = '🇪🇬';
    }
  }
  // Tropical/Beach regions
  else if (/(goa|bali|phuket|thailand|maldives|hawaii|caribbean|miami|kerala|andaman|mauritius|seychelles|srilanka|colombo|fiji|bora)/i.test(searchKey)) {
    temp = '30°C';
    condition = 'Humid & Sunny';
    icon = 'sun';
    flag = '🌴';
    if (/(bali)/i.test(searchKey)) {
      currency = 'Indonesian Rupiah (IDR)';
      visa = 'Visa on Arrival Required';
      timezone = 'GMT+8';
      language = 'Indonesian';
      flag = '🇮🇩';
    } else if (/(phuket|thailand|bangkok)/i.test(searchKey)) {
      currency = 'Thai Baht (฿)';
      visa = 'Visa Free / Visa on Arrival';
      timezone = 'GMT+7';
      language = 'Thai';
      flag = '🇹🇭';
    } else if (/(maldives)/i.test(searchKey)) {
      currency = 'Maldivian Rufiyaa (MVR)';
      visa = '30-Day Free Visa on Arrival';
      timezone = 'GMT+5';
      language = 'Dhivehi & English';
      flag = '🇲🇻';
    } else if (/(srilanka|colombo)/i.test(searchKey)) {
      currency = 'Sri Lankan Rupee (LKR)';
      visa = 'ETA Required';
      timezone = 'GMT+5:30';
      language = 'Sinhala & Tamil';
      flag = '🇱🇰';
    }
  }
  // European/Western cities
  else if (/(london|londoner|uk|england|paris|france|rome|italy|amsterdam|netherlands|barcelona|spain|berlin|germany|new york|nyc|usa|america|sydney|australia)/i.test(searchKey)) {
    temp = '17°C';
    condition = 'Mild & Clear';
    icon = 'cloud-sun';
    flag = '✈️';
    if (/(london|uk|england)/i.test(searchKey)) {
      currency = 'British Pound (£)';
      visa = 'Standard Visitor Visa Required';
      timezone = 'GMT+0 (GMT)';
      language = 'English';
      flag = '🇬🇧';
    } else if (/(paris|france|rome|italy|amsterdam|netherlands|barcelona|spain|berlin|germany)/i.test(searchKey)) {
      currency = 'Euro (€)';
      visa = 'Schengen Visa Required';
      timezone = 'GMT+1 (CET)';
      language = 'Local European Languages';
      flag = '🇪🇺';
    } else if (/(new york|nyc|usa|america)/i.test(searchKey)) {
      currency = 'US Dollar ($)';
      visa = 'ESTA / Tourist Visa Required';
      timezone = 'GMT-5 (EST)';
      language = 'English';
      flag = '🇺🇸';
    } else if (/(sydney|australia|melbourne)/i.test(searchKey)) {
      currency = 'Australian Dollar (A$)';
      visa = 'eVisitor / ETA Required';
      timezone = 'GMT+11';
      language = 'English';
      flag = '🇦🇺';
    }
  }

  const pSymbol = currency.includes('€') ? '€' : (currency.includes('CHF') ? 'CHF ' : (currency.includes('¥') ? '¥' : (currency.includes('AED') ? 'AED ' : (currency.includes('£') ? '£' : (currency.includes('Rp') ? 'Rp ' : '₹')))));
  const tVal = parseInt(temp) || 25;
  let forecastConditions = [];
  if (tVal <= 14) {
    forecastConditions = ['Chilly', 'Overcast', 'Light Snow', 'Flurries', 'Cloudy', 'Chilly', 'Cold Sun'];
  } else if (tVal >= 33) {
    forecastConditions = ['Sunny', 'Clear Sky', 'Dry Heat', 'Sunny', 'Clear Sky', 'Sunny', 'Breezy Dry'];
  } else if (condition.toLowerCase().includes('humid') || condition.toLowerCase().includes('tropical') || /(beach|goa|bali|phuket|maldives|kerala)/i.test(searchKey)) {
    forecastConditions = ['Humid Sun', 'Sunny', 'Passing Showers', 'Tropical Rain', 'Partly Cloudy', 'Sunny', 'Humid'];
  } else {
    forecastConditions = ['Mild & Clear', 'Partly Cloudy', 'Overcast', 'Light Drizzle', 'Clear Sky', 'Mild & Sunny', 'Cloudy'];
  }

  return {
    flag,
    visa,
    timezone,
    currency,
    language,
    weatherToday: { temp: `${tVal}°C`, condition, icon },
    weatherForecast: [
      { day: 'Mon', temp: `${tVal - 1}°C`, condition: forecastConditions[0] },
      { day: 'Tue', temp: `${tVal}°C`, condition: forecastConditions[1] },
      { day: 'Wed', temp: `${tVal + 1}°C`, condition: forecastConditions[2] },
      { day: 'Thu', temp: `${tVal - 2}°C`, condition: forecastConditions[3] },
      { day: 'Fri', temp: `${tVal - 3}°C`, condition: forecastConditions[4] },
      { day: 'Sat', temp: `${tVal - 1}°C`, condition: forecastConditions[5] },
      { day: 'Sun', temp: `${tVal}°C`, condition: forecastConditions[6] }
    ],
    hotels: [
      { name: 'Grand Royal Stay', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80', rating: '4.8', price: pSymbol === '€' ? '€160' : (pSymbol === 'CHF ' ? 'CHF 180' : (pSymbol === '¥' ? '¥18,000' : (pSymbol === 'AED ' ? 'AED 450' : (pSymbol === '£' ? '£130' : (pSymbol === 'Rp ' ? 'Rp 1,100,000' : '₹6,500'))))), distance: '1.2 km from Center' },
      { name: 'Boutique Garden Inn', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80', rating: '4.6', price: pSymbol === '€' ? '€110' : (pSymbol === 'CHF ' ? 'CHF 120' : (pSymbol === '¥' ? '¥12,000' : (pSymbol === 'AED ' ? 'AED 300' : (pSymbol === '£' ? '£90' : (pSymbol === 'Rp ' ? 'Rp 750,000' : '₹4,000'))))), distance: '0.8 km from City View' },
      { name: 'Heritage Palace Resort', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80', rating: '4.7', price: pSymbol === '€' ? '€220' : (pSymbol === 'CHF ' ? 'CHF 250' : (pSymbol === '¥' ? '¥24,000' : (pSymbol === 'AED ' ? 'AED 600' : (pSymbol === '£' ? '£180' : (pSymbol === 'Rp ' ? 'Rp 1,600,000' : '₹9,800'))))), distance: '1.5 km from Center' },
      { name: 'Scenic Hill Retreat', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80', rating: '4.5', price: pSymbol === '€' ? '€140' : (pSymbol === 'CHF ' ? 'CHF 150' : (pSymbol === '¥' ? '¥14,000' : (pSymbol === 'AED ' ? 'AED 350' : (pSymbol === '£' ? '£110' : (pSymbol === 'Rp ' ? 'Rp 950,000' : '₹5,500'))))), distance: '3.0 km from Valley' },
      { name: 'The Urban Nest Hotel', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80', rating: '4.4', price: pSymbol === '€' ? '€95' : (pSymbol === 'CHF ' ? 'CHF 110' : (pSymbol === '¥' ? '¥9,500' : (pSymbol === 'AED ' ? 'AED 240' : (pSymbol === '£' ? '£75' : (pSymbol === 'Rp ' ? 'Rp 650,000' : '₹3,500'))))), distance: '0.4 km from Subway' },
      { name: 'Golden Sands Resort', image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80', rating: '4.7', price: pSymbol === '€' ? '€200' : (pSymbol === 'CHF ' ? 'CHF 220' : (pSymbol === '¥' ? '¥21,000' : (pSymbol === 'AED ' ? 'AED 500' : (pSymbol === '£' ? '£160' : (pSymbol === 'Rp ' ? 'Rp 1,400,000' : '₹8,900'))))), distance: 'Beachfront Location' },
      { name: 'Serene Woods Lodge', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80', rating: '4.6', price: pSymbol === '€' ? '€130' : (pSymbol === 'CHF ' ? 'CHF 140' : (pSymbol === '¥' ? '¥13,000' : (pSymbol === 'AED ' ? 'AED 320' : (pSymbol === '£' ? '£100' : (pSymbol === 'Rp ' ? 'Rp 850,000' : '₹5,000'))))), distance: '2.1 km from Forest' },
      { name: 'Signature Suites', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80', rating: '4.9', price: pSymbol === '€' ? '€320' : (pSymbol === 'CHF ' ? 'CHF 360' : (pSymbol === '¥' ? '¥31,000' : (pSymbol === 'AED ' ? 'AED 750' : (pSymbol === '£' ? '£240' : (pSymbol === 'Rp ' ? 'Rp 2,200,000' : '₹12,550'))))), distance: '0.2 km from Downtown' }
    ],
    flights: [
      { airline: 'Star Alliance Express', logo: 'SA', departure: '08:00 AM', arrival: '11:30 AM', duration: '3h 30m', price: pSymbol === '€' ? '€350' : (pSymbol === 'CHF ' ? 'CHF 400' : (pSymbol === '¥' ? '¥45,000' : (pSymbol === 'AED ' ? 'AED 900' : (pSymbol === '£' ? '£280' : (pSymbol === 'Rp ' ? 'Rp 3,800,000' : '₹8,500'))))), status: 'Scheduled' }
    ],
    gallery: [
      `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80`,
      `https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80`,
      `https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80`,
      `https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80`
    ]
  };
}

export function generateBudgetBreakdown(estimatedBudget, currencySymbol = '₹') {
  const budgetStr = estimatedBudget || '₹15,000';
  let symbol = currencySymbol;
  if (budgetStr.includes('€')) symbol = '€';
  else if (budgetStr.includes('CHF')) symbol = 'CHF ';
  else if (budgetStr.includes('¥')) symbol = '¥';
  else if (budgetStr.includes('Rp')) symbol = 'Rp ';
  else if (budgetStr.includes('$')) symbol = '$';

  const cleanStr = budgetStr.replace(/[₹$,€¥RpCHF\s]/g, '').trim();
  const rawBudget = parseInt(cleanStr.replace(/,/g, '')) || 15000;
  
  return {
    flights: Math.floor(rawBudget * 0.35),
    hotels: Math.floor(rawBudget * 0.3),
    food: Math.floor(rawBudget * 0.15),
    transport: Math.floor(rawBudget * 0.1),
    activities: Math.floor(rawBudget * 0.07),
    shopping: Math.floor(rawBudget * 0.03),
    total: rawBudget,
    symbol: symbol
  };
}
