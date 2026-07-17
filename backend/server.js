import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for all routes (allow frontend connection)
app.use(cors());
app.use(express.json());

// Initialize Gemini API if key is present
const geminiApiKey = process.env.GEMINI_API_KEY;
let genAI = null;
if (geminiApiKey) {
  try {
    genAI = new GoogleGenerativeAI(geminiApiKey);
    console.log('Gemini API client initialized successfully.');
  } catch (error) {
    console.error('Error initializing Gemini client:', error);
  }
} else {
  console.warn('GEMINI_API_KEY is not set. Server will operate in Mock Fallback Mode.');
}

// -------------------------------------------------------------
// Fallback Mock Data Generator
// Generates high-quality mock itineraries if Gemini is offline
// -------------------------------------------------------------
function generateMockItinerary(destination, duration, budget, tripType) {
  const daysCount = parseInt(duration) || 3;
  const destName = destination || 'Destiny';
  
  // Coordinates helper for some standard destinations, else random offset near destination
  const coordsMap = {
    'goa': { lat: 15.2993, lng: 74.1240 },
    'udaipur': { lat: 24.5854, lng: 73.7125 },
    'himachal': { lat: 31.1048, lng: 77.1734 },
    'delhi': { lat: 28.7041, lng: 77.1025 },
    'mumbai': { lat: 19.0760, lng: 72.8777 },
    'paris': { lat: 48.8566, lng: 2.3522 },
    'tokyo': { lat: 35.6762, lng: 139.6503 },
    'kerala': { lat: 10.8505, lng: 76.2711 },
    'shimla': { lat: 31.1048, lng: 77.1734 },
    'manali': { lat: 32.2396, lng: 77.1887 },
    'london': { lat: 51.5074, lng: -0.1278 },
    'srinagar': { lat: 34.0837, lng: 74.7973 },
    'agra': { lat: 27.1767, lng: 78.0081 },
    'jaipur': { lat: 26.9124, lng: 75.7873 }
  };
  
  const cleanDest = destName.toLowerCase().trim();
  let baseCoords = { lat: 15.4909, lng: 73.8278 }; // Default Goa
  for (const [key, value] of Object.entries(coordsMap)) {
    if (cleanDest.includes(key)) {
      baseCoords = value;
      break;
    }
  }

  const destinationsData = {
    'goa': {
      places: [
        { name: 'Calangute Beach', desc: 'Relax at the famous sandy beach. Dip in the ocean and watch the sunset.', cat: 'Relaxation' },
        { name: 'Fort Aguada', desc: 'Visit the historic 17th-century Portuguese fort and lighthouse overlooking the Arabian Sea.', cat: 'Sightseeing' },
        { name: 'Basilica of Bom Jesus', desc: 'Explore the UNESCO heritage church containing the mortal remains of St. Francis Xavier.', cat: 'Sightseeing' },
        { name: 'Brittos Restaurant', desc: 'Savor beachside seafood curries, mocktails, and local Goan bebinca dessert.', cat: 'Food' },
        { name: 'Dudhsagar Waterfalls Trek', desc: 'Go on a thrilling jeep safari and moderate hike to witness the majestic four-tiered waterfall.', cat: 'Adventure' },
        { name: 'Anjuna Flea Market', desc: 'Browse colorful stalls offering local clothing, souvenirs, jewelry, and handmade crafts.', cat: 'Shopping' }
      ],
      tips: [
        'Rent a scooter to explore both North and South Goa easily.',
        'Carry light cotton clothing and sunscreen for the coastal weather.',
        'Try local beach shacks for fresh fish rawa fry.'
      ]
    },
    'kerala': {
      places: [
        { name: 'Munnar Tea Gardens', desc: 'Walk through lush green valleys of tea plantations and breathe fresh mountain air.', cat: 'Sightseeing' },
        { name: 'Alleppey Houseboat Cruise', desc: 'Drift along the scenic backwaters on a traditional wooden Kettuvallam houseboat.', cat: 'Relaxation' },
        { name: 'Fort Kochi Chinese Fishing Nets', desc: 'Watch local fishermen operate the iconic giant cantilevered fishing nets along the coastline.', cat: 'Sightseeing' },
        { name: 'Kerala Sadhya Feast', desc: 'Enjoy a rich traditional vegetarian feast served on a plantain leaf with 20+ curries.', cat: 'Food' },
        { name: 'Athirappilly Waterfalls', desc: 'Marvel at the "Niagara of India", a spectacular 80-foot waterfall surrounded by rain forests.', cat: 'Adventure' },
        { name: 'Kovalam Beach Stroll', desc: 'Watch the beautiful red-and-white striped Lighthouse at sunset on the crescent beaches.', cat: 'Relaxation' }
      ],
      tips: [
        'Book houseboats in advance, especially during the peak winter season.',
        'Buy authentic spices directly from local plantations in Thekkady.',
        'Carry insect repellent for backwater and forest trails.'
      ]
    },
    'london': {
      places: [
        { name: 'Big Ben & Houses of Parliament', desc: 'View the iconic clock tower and the architectural masterpiece of Westminster Palace.', cat: 'Sightseeing' },
        { name: 'The British Museum', desc: 'Discover world-famous artifacts, including the Rosetta Stone and Egyptian mummies.', cat: 'Sightseeing' },
        { name: 'Tower Bridge & Tower of London', desc: 'Cross the majestic glass-floored drawbridge and explore the historic royal castle.', cat: 'Sightseeing' },
        { name: 'Dishoom Restaurant', desc: 'Experience the bustling atmosphere and taste the legendary chicken ruby and house black daal.', cat: 'Food' },
        { name: 'Hyde Park Boating', desc: 'Rent a rowboat on the Serpentine lake or walk around the peaceful royal gardens.', cat: 'Relaxation' },
        { name: 'Oxford Street Shopping', desc: 'Browse the major flagship department stores and high-street fashion boutiques.', cat: 'Shopping' }
      ],
      tips: [
        'Get an Oyster card or use contactless card payment for the Tube network.',
        'Most national museums in London have free general entry admissions.',
        'Carry a compact umbrella as weather can change unexpectedly.'
      ]
    },
    'paris': {
      places: [
        { name: 'Eiffel Tower Summit', desc: 'Ascend to the top deck for breathtaking, panoramic views of the Paris city skyline.', cat: 'Sightseeing' },
        { name: 'Louvre Museum Art Tour', desc: 'See the legendary Mona Lisa, Venus de Milo, and thousands of historical masterpieces.', cat: 'Sightseeing' },
        { name: 'Seine River Sunset Cruise', desc: 'Sail past historic bridges, Notre-Dame, and illuminated monuments in the evening.', cat: 'Relaxation' },
        { name: 'Traditional French Bakery', desc: 'Treat yourself to freshly baked warm butter croissants and colorful sweet macarons.', cat: 'Food' },
        { name: 'Montmartre & Sacré-Cœur', desc: 'Stroll the cobblestone streets, see the artists, and climb the steps to the white basilica.', cat: 'Sightseeing' },
        { name: 'Champs-Élysées Walk', desc: 'Walk down the famous avenue toward the massive Arc de Triomphe monument.', cat: 'Shopping' }
      ],
      tips: [
        'Buy museum passes online in advance to bypass long ticket queues.',
        'Learn basic greetings like "Bonjour" and "Merci" to show politeness to locals.',
        'Use the Metro transit network to travel between landmarks efficiently.'
      ]
    },
    'tokyo': {
      places: [
        { name: 'Shibuya Crossing & Hachiko', desc: 'Experience the world\'s busiest pedestrian intersection and see the faithful dog statue.', cat: 'Sightseeing' },
        { name: 'Senso-ji Temple Asakusa', desc: 'Walk through the grand Kaminarimon Gate to visit Tokyo\'s oldest buddhist temple.', cat: 'Sightseeing' },
        { name: 'Shinjuku Gyoen Garden', desc: 'Relax in the beautiful landscaped gardens featuring traditional Japanese bridges.', cat: 'Relaxation' },
        { name: 'Tsukiji Outer Market Sushi', desc: 'Tuck into incredibly fresh sashimi and grilled tamago skewers at local stalls.', cat: 'Food' },
        { name: 'Akihabara Electric Town', desc: 'Explore multi-level shops filled with anime merchandise, retro video games, and gadgets.', cat: 'Shopping' },
        { name: 'Harajuku Takeshita Street', desc: 'Enjoy giant rainbow cotton candy and view colorful kawaii fashion boutiques.', cat: 'Shopping' }
      ],
      tips: [
        'Download a digital SUICA/PASMO transit card on your mobile wallet.',
        'Carry a small trash bag in your daypack, as street garbage cans are rare.',
        'Tipping is not customary in Japan and can sometimes be seen as impolite.'
      ]
    },
    'udaipur': {
      places: [
        { name: 'City Palace Complex', desc: 'Explore the grand corridors, glass mosaics, and historical museum overlooking Lake Pichola.', cat: 'Sightseeing' },
        { name: 'Lake Pichola Boat Cruise', desc: 'Enjoy a tranquil boat ride past the glowing white Lake Palace at sunset.', cat: 'Relaxation' },
        { name: 'Sajjangarh Monsoon Palace', desc: 'Drive up the hilltop sanctuary for stunning panoramic sunset views of Udaipur lakes.', cat: 'Sightseeing' },
        { name: 'Ambrai Restaurant', desc: 'Dine by the lakeside, enjoying authentic Rajasthani Lal Maans under the stars.', cat: 'Food' },
        { name: 'Saheliyon-ki-Bari Gardens', desc: 'Relax near marble fountains, lotus pools, and lush green lawns built for royal maidens.', cat: 'Relaxation' },
        { name: 'Shilpgram Craft Village', desc: 'Discover traditional rural art, handmade pottery, and local folk dance performances.', cat: 'Shopping' }
      ],
      tips: [
        'Hire a local guide at the City Palace to understand the rich Mewar history.',
        'Take a sunset boat ride from Lal Ghat for the best photographic angles.',
        'Shop for miniature paintings and traditional bandhani textiles.'
      ]
    },
    'delhi': {
      places: [
        { name: 'Qutub Minar Complex', desc: 'Marvel at the 73-meter tall red sandstone tower, a fine example of Indo-Islamic architecture.', cat: 'Sightseeing' },
        { name: 'Red Fort & Chandni Chowk', desc: 'Visit the majestic Mughal fort, then take a cycle rickshaw ride through bustling spice markets.', cat: 'Sightseeing' },
        { name: 'India Gate & Rajpath', desc: 'Stroll around the green lawns of the national war memorial monument in the evening.', cat: 'Relaxation' },
        { name: 'Paranthe Wali Gali', desc: 'Savor hot, deep-fried stuffed flatbreads served with sweet tamarind chutney.', cat: 'Food' },
        { name: 'Humayun\'s Tomb', desc: 'Explore the gorgeous garden-tomb, which inspired the architecture of the Taj Mahal.', cat: 'Sightseeing' },
        { name: 'Dilli Haat Market', desc: 'Shop for ethnic handicrafts and taste cuisines from different Indian states.', cat: 'Shopping' }
      ],
      tips: [
        'Use the air-conditioned Delhi Metro to escape traffic and heat.',
        'Avoid drinking tap water directly; stick to bottled mineral water.',
        'Dress modestly when visiting active places of worship like Jama Masjid.'
      ]
    },
    'mumbai': {
      places: [
        { name: 'Gateway of India', desc: 'Stand before the monumental arch overlooking the harbor next to the iconic Taj Mahal Hotel.', cat: 'Sightseeing' },
        { name: 'Marine Drive Queens Necklace', desc: 'Sit along the seaside promenade at night and watch the curved streetlights glow.', cat: 'Relaxation' },
        { name: 'Colaba Causeway Bazaar', desc: 'Bargain for vintage clocks, handicrafts, block-print shirts, and brass jewelry.', cat: 'Shopping' },
        { name: 'Elco Pani Puri & Vada Pav', desc: 'Savor spicy street-food bites including the legendary Mumbai potato slider (Vada Pav).', cat: 'Food' },
        { name: 'Elephanta Caves Boat Ride', desc: 'Take a ferry from the Gateway to explore the ancient rock-cut cave temples of Lord Shiva.', cat: 'Adventure' },
        { name: 'Siddhivinayak Temple', desc: 'Visit the historic temple dedicated to Lord Ganesha to receive traditional sweets.', cat: 'Sightseeing' }
      ],
      tips: [
        'Travel during non-peak hours if taking the Mumbai Local trains.',
        'Carry a small umbrella or raincoat if visiting during the monsoon season.',
        'Try local Kala Khatta gola (shaved ice) at Juhu Beach.'
      ]
    },
    'kashmir': {
      places: [
        { name: 'Dal Lake Shikara Ride', desc: 'Cruise in a colorful wooden boat past floating vegetable markets and houseboats.', cat: 'Relaxation' },
        { name: 'Gulmarg Gondola Ride', desc: 'Ascend the world\'s second-highest cable car to witness snowy Himalayan peaks.', cat: 'Adventure' },
        { name: 'Shalimar & Nishat Gardens', desc: 'Walk through terraced Mughal gardens filled with bright flowerbeds and tall Chinar trees.', cat: 'Sightseeing' },
        { name: 'Traditional Wazwan Feast', desc: 'Taste the ultimate multi-course mutton meal featuring Gustaba and Rogan Josh.', cat: 'Food' },
        { name: 'Pahalgam Valley Horse Ride', desc: 'Ride horses through pine forests to see the picturesque Betaab Valley meadows.', cat: 'Adventure' },
        { name: 'Srinagar Old Market', desc: 'Shop for luxury pashmina shawls, handmade paper mache items, and saffron.', cat: 'Shopping' }
      ],
      tips: [
        'Ensure you have a postpaid mobile connection, as prepaid cards do not work in J&K.',
        'Hire registered ponies and check fixed government rates before riding.',
        'Sip hot local Kahwa (saffron almond green tea) to stay warm.'
      ]
    },
    'shimla': {
      places: [
        { name: 'Shimla Ridge & Mall Road', desc: 'Walk along the pedestrian-only pine-lined avenue and see the gothic Christ Church.', cat: 'Sightseeing' },
        { name: 'Kufri Adventure Valley', desc: 'Enjoy hiking, horse riding, and winter snow slide parks on the high mountain slopes.', cat: 'Adventure' },
        { name: 'Jakhoo Temple Monkey Hill', desc: 'Climb the pine forest path to see the giant 108-foot orange statue of Lord Hanuman.', cat: 'Sightseeing' },
        { name: 'Local Himachali Cafe', desc: 'Sample traditional Siddu (steamed walnut-stuffed bread) served with ghee and chutney.', cat: 'Food' },
        { name: 'Toy Train Ride to Kalka', desc: 'Ride the UNESCO heritage narrow-gauge train through mountain tunnels and bridges.', cat: 'Relaxation' },
        { name: 'Lakkar Bazaar Shopping', desc: 'Browse wooden toys, walking sticks, and hand-woven warm shawls.', cat: 'Shopping' }
      ],
      tips: [
        'Wear shoes with good grip, as streets are steep and can be slippery.',
        'Avoid carrying open food bags near the Ridge to prevent monkey attention.',
        'Use the government passenger lift to easily go between the Cart Road and the Mall.'
      ]
    }
  };

  const defaultData = {
    places: [
      { name: 'Scenic Viewpoint', desc: `Start the day exploring a beautiful scenic viewpoint in ${destName}.`, cat: 'Sightseeing' },
      { name: 'Traditional Café', desc: `Delicious lunch at a local café in ${destName}. Taste local specialties.`, cat: 'Food' },
      { name: 'Historical Landmark', desc: `Stroll through the historic center of ${destName} and take photos.`, cat: 'Sightseeing' },
      { name: 'Local Market bazaar', desc: `Browse colorful local shops in ${destName} for souvenirs and spices.`, cat: 'Shopping' },
      { name: 'Nature Walk Trail', desc: 'Enjoy a peaceful walk along nature trails and gardens.', cat: 'Relaxation' },
      { name: 'Activity Spot', desc: `Experience thrilling sports or local outdoor entertainment in ${destName}.`, cat: 'Adventure' }
    ],
    tips: [
      `Use local public transit or taxis to explore ${destName} efficiently.`,
      `Taste regional street food at popular, busy stalls for authentic flavors.`,
      `Book sightseeing passes online to bypass long queues.`
    ]
  };

  let matchedData = defaultData;
  for (const [key, value] of Object.entries(destinationsData)) {
    if (cleanDest.includes(key)) {
      matchedData = value;
      break;
    }
  }

  const packingList = [
    'Comfortable walking shoes',
    'Rechargeable power bank',
    'Personal medication & first aid',
    'Sunscreen & sunglasses',
    'Weather-appropriate clothing',
    'Reusable water bottle',
    'Copies of IDs & travel insurance'
  ];

  const travelTips = [...(matchedData.tips || defaultData.tips)];

  // Dynamic budget mapping based on destination name
  let resolvedBudget = budget;
  if (!resolvedBudget || resolvedBudget === '₹15,000') {
    const key = cleanDest;
    if (/(paris|france|rome|italy|amsterdam|netherlands|europe)/i.test(key)) {
      resolvedBudget = `€${daysCount * 180}`;
    } else if (/(swiss|switzerland|alps|zermatt)/i.test(key)) {
      resolvedBudget = `CHF ${daysCount * 220}`;
    } else if (/(tokyo|japan|kyoto)/i.test(key)) {
      resolvedBudget = `¥${daysCount * 15000}`;
    } else if (/(bali|indonesia)/i.test(key)) {
      resolvedBudget = `Rp ${(daysCount * 1200000).toLocaleString()}`;
    } else if (/(london|uk|england)/i.test(key)) {
      resolvedBudget = `£${daysCount * 150}`;
    } else if (/(dubai|uae|abudhabi)/i.test(key)) {
      resolvedBudget = `AED ${daysCount * 450}`;
    } else if (/(kashmir|srinagar|gulmarg|leh|ladakh)/i.test(key)) {
      resolvedBudget = `₹${(daysCount * 6000).toLocaleString()}`;
    } else if (/(goa|kerala|udaipur|jaipur|shimla|manali)/i.test(key)) {
      resolvedBudget = `₹${(daysCount * 4500).toLocaleString()}`;
    } else {
      resolvedBudget = `₹${(daysCount * 4000).toLocaleString()}`;
    }
  }

  // Custom budget tips adjustment
  const lowerBudget = resolvedBudget.toLowerCase();
  const isHighBudget = lowerBudget.includes('50,000') || lowerBudget.includes('1,00,000') || lowerBudget.includes('luxury') || lowerBudget.includes('premium');
  const isLowBudget = lowerBudget.includes('5,000') || lowerBudget.includes('10,000') || lowerBudget.includes('budget') || lowerBudget.includes('low');

  if (isHighBudget) {
    travelTips.push('Book a private chauffeur-driven vehicle to travel in comfort.');
    travelTips.push('Stay at a heritage resort or boutique villa for the best experience.');
  } else if (isLowBudget) {
    travelTips.push('Look for dormitory hostels or homestays to keep accommodation costs low.');
    travelTips.push('Rent a local two-wheeler or walk to skip high taxi fares.');
  }

  // Determine currency and cost factor relative to INR base
  let currencySymbol = '₹';
  let costFactor = 1;
  if (resolvedBudget.includes('€')) { currencySymbol = '€'; costFactor = 0.01; }
  else if (resolvedBudget.includes('CHF')) { currencySymbol = 'CHF '; costFactor = 0.012; }
  else if (resolvedBudget.includes('¥')) { currencySymbol = '¥'; costFactor = 1.5; }
  else if (resolvedBudget.includes('Rp')) { currencySymbol = 'Rp '; costFactor = 150; }
  else if (resolvedBudget.includes('£')) { currencySymbol = '£'; costFactor = 0.009; }
  else if (resolvedBudget.includes('AED')) { currencySymbol = 'AED '; costFactor = 0.04; }
  else if (resolvedBudget.includes('$')) { currencySymbol = '$'; costFactor = 0.012; }

  const getRealisticCost = (category, isHigh, isLow) => {
    let base = 250;
    if (category === 'Food') base = 300;
    else if (category === 'Adventure') base = 600;
    else if (category === 'Relaxation') base = 150;
    else if (category === 'Shopping') base = 400;

    let multiplier = 1;
    if (isHigh) multiplier = 2;
    if (isLow) multiplier = 0.4;

    let finalCost = base * multiplier * costFactor;

    // Round logically based on currency size
    if (currencySymbol.includes('Rp')) {
      return Math.round(finalCost / 10000) * 10000 || 10000;
    } else if (currencySymbol.includes('¥')) {
      return Math.round(finalCost / 100) * 100 || 100;
    } else if (currencySymbol === '₹') {
      return Math.round(finalCost / 50) * 50 || 50;
    } else {
      // Small currency like USD, Euro, CHF, GBP
      return Math.round(finalCost / 5) * 5 || 5; 
    }
  };

  const itinerary = [];
  for (let d = 1; d <= daysCount; d++) {
    const dayTheme = d === 1 ? 'Arrival & Orientation' : (d === daysCount ? 'Souvenirs & Departure' : `Exploring the Heart of ${destName}`);
    const activities = [];
    
    // Choose 3 places for this day
    const morningPlace = matchedData.places[(d * 3 - 3) % matchedData.places.length];
    const afternoonPlace = matchedData.places[(d * 3 - 2) % matchedData.places.length];
    const eveningPlace = matchedData.places[(d * 3 - 1) % matchedData.places.length];
    
    activities.push({
      time: '09:00 AM',
      place: morningPlace.name.includes(destName) ? morningPlace.name : `${morningPlace.name} in ${destName}`,
      description: morningPlace.desc,
      cost: getRealisticCost(morningPlace.cat, isHighBudget, isLowBudget),
      duration: '2 hours',
      category: morningPlace.cat,
      coordinates: { lat: baseCoords.lat + (Math.random() - 0.5) * 0.04, lng: baseCoords.lng + (Math.random() - 0.5) * 0.04 }
    });

    activities.push({
      time: '01:30 PM',
      place: afternoonPlace.name.includes(destName) ? afternoonPlace.name : `${afternoonPlace.name} in ${destName}`,
      description: afternoonPlace.desc,
      cost: getRealisticCost(afternoonPlace.cat, isHighBudget, isLowBudget),
      duration: '1.5 hours',
      category: afternoonPlace.cat,
      coordinates: { lat: baseCoords.lat + (Math.random() - 0.5) * 0.04, lng: baseCoords.lng + (Math.random() - 0.5) * 0.04 }
    });

    activities.push({
      time: '05:00 PM',
      place: eveningPlace.name.includes(destName) ? eveningPlace.name : `${eveningPlace.name} in ${destName}`,
      description: eveningPlace.desc,
      cost: getRealisticCost(eveningPlace.cat, isHighBudget, isLowBudget),
      duration: '3 hours',
      category: eveningPlace.cat,
      coordinates: { lat: baseCoords.lat + (Math.random() - 0.5) * 0.04, lng: baseCoords.lng + (Math.random() - 0.5) * 0.04 }
    });

    itinerary.push({
      dayNumber: d,
      theme: dayTheme,
      activities
    });
  }

  // Calculate dynamic total cost
  let totalCostSum = 0;
  itinerary.forEach(day => {
    day.activities.forEach(act => {
      totalCostSum += act.cost;
    });
  });

  return {
    destination: destName,
    duration: daysCount,
    estimatedBudget: resolvedBudget,
    tripType: tripType || 'Leisure',
    summary: `A lovely ${daysCount}-day trip to ${destName} configured as a ${tripType || 'custom'} trip. Enjoy curated sights, local culinary experiences, and exciting spots.`,
    bestSeason: 'October to March (Recommended)',
    packingChecklist: packingList.slice(0, 5),
    travelTips: travelTips.slice(0, 5),
    totalCost: `${currencySymbol}${totalCostSum.toLocaleString()} approx. per person`,
    itinerary
  };
}

// Helper to clean JSON string from Markdown code fences if needed
function parseJSONFromAI(text) {
  let cleaned = text.trim();
  // Remove markdown code block symbols if they are returned
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```json\s*/i, '');
    cleaned = cleaned.replace(/```$/, '');
  }
  return JSON.parse(cleaned.trim());
}

// System prompt instructing the model to yield valid, structured JSON
const SYSTEM_PROMPT = `You are a high-end, expert AI Travel Planner.
Your job is to generate a comprehensive, premium travel itinerary based on the user's travel request.
You MUST respond with a SINGLE, STICKY, VALID JSON OBJECT ONLY.
Do NOT write markdown, do NOT write notes, do NOT write explanations, do NOT write any introductory or concluding text.
The JSON structure MUST follow this exact schema:
{
  "destination": "Name of the destination city/region",
  "duration": number (number of days, e.g. 5),
  "estimatedBudget": "Budget details (e.g. ₹20,000)",
  "tripType": "Type of trip (e.g. Adventure, Friends, Romantic, Solo, Family)",
  "summary": "A premium, engaging 2-3 sentence overview of the trip style and highlights",
  "bestSeason": "The best time of the year to visit this destination",
  "packingChecklist": ["item 1", "item 2", ... (5-8 crucial travel essentials for this specific trip)],
  "travelTips": ["tip 1", "tip 2", ... (3-5 highly practical local tips, transport hacks, or savings secrets)],
  "totalCost": "Detailed cost summary estimate",
  "itinerary": [
    {
      "dayNumber": 1,
      "theme": "Theme of Day 1 (e.g. Arrival & Beach Walk)",
      "activities": [
        {
          "time": "Time slot (e.g. 09:00 AM)",
          "place": "Name of the place/attraction",
          "description": "Engaging description of what to do there (1-2 sentences)",
          "cost": number (Estimated cost in INR or local currency, e.g. 500. Use 0 for free activities),
          "duration": "Duration (e.g. 2 hours)",
          "category": "One of: Sightseeing, Food, Adventure, Relaxation, Transit, Shopping",
          "coordinates": {
            "lat": float (approximate latitude coordinates of the place for mapping, e.g., 15.5828. Be realistic based on destination location),
            "lng": float (approximate longitude coordinates of the place, e.g., 73.7423. Be realistic based on destination location)
          }
        }
      ]
    }
  ]
}

Ensure the latitude and longitude coordinates are reasonably accurate and distinct for each place in the destination, allowing Leaflet map rendering.

## REALISTIC TRAVEL DATA (Very Important)

Use realistic and destination-specific travel information.

Do NOT generate random or placeholder prices.

Every price, hotel rate, transportation cost, attraction ticket, and food estimate should closely match real-world averages for the selected destination.

Examples:

For Paris:
• Eiffel Tower Ticket: ~€23
• Louvre Museum: ~€22
• Metro Day Pass: ~€12
• Budget Hotel: €90–120/night
• Mid-range Hotel: €180–250/night
• Coffee: €4–6
• Lunch: €15–25
• Dinner: €30–50
• Airport Taxi: €55–65

For Switzerland:
• Budget Hotel: CHF 120–180/night
• Train Pass: CHF 50–80/day
• Coffee: CHF 5–7

For Japan:
• Capsule Hotel: ¥4,000–8,000/night
• JR Pass (if applicable)
• Local Metro Fare: ¥180–350

For Goa:
• Budget Hotel: ₹1,500–3,000/night
• Scooter Rental: ₹400–700/day
• Seafood Meal: ₹500–1,000

For Bali:
• Villa: ₹4,000–8,000/night
• Scooter Rental: ₹300–500/day
• Meal: ₹300–800

Display prices in the local currency or the user's preferred currency, and ensure all calculations (hotels, food, transport, attractions, flights, and total trip budget) are internally consistent.

The estimated total trip cost should be the sum of all individual expenses instead of a random number.

Avoid placeholder values like:
❌ ₹1561
❌ ₹9999
❌ ₹42,500 (unless it matches the calculated breakdown)

Every cost shown on the page should feel believable and match actual travel expenses.`;

// Dynamic Destination Extractor Helper
function extractDestination(prompt) {
  if (!prompt) return 'Goa';
  
  // 1. Check patterns like "trip to [Place]" or "vacation to [Place]" or "visit [Place]" or "explore [Place]" or "in [Place]"
  const pattern1 = prompt.match(/(?:trip to|vacation to|go to|visit|explore|plan for|in)\s+([a-zA-Z\s]+?)(?:\s+(?:with|under|budget|for|on|\d)|$)/i);
  if (pattern1 && pattern1[1].trim()) {
    const rawDest = pattern1[1].trim();
    return rawDest.split(/\s+/).map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
  }
  
  // 2. Check patterns like "[Place] trip" or "[Place] plan" or "[Place] vacation"
  const pattern2 = prompt.match(/\b([a-zA-Z\s]+?)\s+(?:trip|plan|vacation|itinerary)\b/i);
  if (pattern2 && pattern2[1].trim()) {
    const rawDest = pattern2[1].trim();
    return rawDest.split(/\s+/).map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
  }
  
  const stopwords = new Set([
    'plan', 'trip', 'vacation', 'itinerary', 'day', 'days', 'budget', 'under', 
    'with', 'friends', 'family', 'solo', 'couple', 'romantic', 'the', 'a', 
    'an', 'of', 'for', 'to', 'in', 'on', 'at', 'by', 'group', 'low', 'travel',
    'luxury', 'escape', 'adventure', 'getaway', 'cultural', 'traditional', 'heritage',
    'modernity', 'art', 'elegance', 'scenic', 'tropical', 'relaxation', 'explore', 'style', 'styles',
    'city', 'cities', 'tour', 'tours', 'visit', 'visits', 'go', 'going', 'place', 'places', 'landmark',
    'landmarks', 'spot', 'spots', 'attraction', 'attractions', 'vacations', 'getaways', 'excursion', 'excursions'
  ]);
  const words = prompt.match(/\b[a-zA-Z]+\b/g) || [];
  for (const w of words) {
    const lw = w.toLowerCase();
    if (!stopwords.has(lw) && w.length > 2) {
      return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    }
  }
  
  return 'Goa';
}

// -------------------------------------------------------------
// POST /api/generate-trip
// -------------------------------------------------------------
app.post('/api/generate-trip', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'Prompt is required and must be a string.' });
  }

  console.log(`Generating trip for prompt: "${prompt.substring(0, 60)}..."`);

  // Fallback to mock data if Gemini API is not configured
  if (!genAI) {
    console.log('Using mock fallback data due to missing GEMINI_API_KEY.');
    // Simple regex parsing to extract some details
    const daysMatch = prompt.match(/(\d+)\s*-?\s*day/i);
    const duration = daysMatch ? parseInt(daysMatch[1]) : 3;

    const budgetMatch = prompt.match(/(?:₹|rs\.?|inr|budget of|under|below)\s*([\d,]+)/i) || prompt.match(/\b\d{4,}(?:,\d{3})*\b/);
    const budget = budgetMatch ? `₹${budgetMatch[1] || budgetMatch[0]}` : '₹15,000';

    const destination = extractDestination(prompt);

    let tripType = 'Budget Adventure';
    if (prompt.toLowerCase().includes('friend')) tripType = 'Friends Trip';
    else if (prompt.toLowerCase().includes('family')) tripType = 'Family Vacation';
    else if (prompt.toLowerCase().includes('solo')) tripType = 'Solo Travel';
    else if (prompt.toLowerCase().includes('couple') || prompt.toLowerCase().includes('honeymoon')) tripType = 'Romantic';

    const mockData = generateMockItinerary(destination, duration, budget, tripType);
    return res.json(mockData);
  }

  try {
    // Call Gemini API
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-1.5-flash',
      systemInstruction: SYSTEM_PROMPT
    });

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.7,
      }
    });

    const textResponse = result.response.text();
    console.log('AI Response received.');
    
    try {
      const parsedItinerary = parseJSONFromAI(textResponse);
      return res.json(parsedItinerary);
    } catch (parseErr) {
      console.error('Failed to parse AI JSON response. Sending raw text to parse helper or fallback.', parseErr);
      console.log('Raw output was:', textResponse);
      // Attempt manual extraction of json content
      const jsonStart = textResponse.indexOf('{');
      const jsonEnd = textResponse.lastIndexOf('}');
      if (jsonStart !== -1 && jsonEnd !== -1) {
        try {
          const sliceText = textResponse.substring(jsonStart, jsonEnd + 1);
          const parsedSlice = JSON.parse(sliceText);
          return res.json(parsedSlice);
        } catch (subParseErr) {
          throw new Error('Malformed JSON received from AI model');
        }
      }
      throw new Error('No JSON object structure found in response');
    }

  } catch (error) {
    console.error('Gemini Generation Error:', error);
    return res.status(500).json({ 
      error: 'Failed to generate itinerary from AI API.',
      message: error.message,
      action: 'retry'
    });
  }
});

// -------------------------------------------------------------
// POST /api/refine-trip
// -------------------------------------------------------------
app.post('/api/refine-trip', async (req, res) => {
  const { itinerary, prompt } = req.body;

  if (!itinerary) {
    return res.status(400).json({ error: 'Current itinerary is required for refinement.' });
  }
  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'Refinement prompt is required.' });
  }

  console.log(`Refining trip with prompt: "${prompt.substring(0, 60)}..."`);

  // Fallback to mock data refinement
  if (!genAI) {
    console.log('Using mock fallback refinement.');
    // Simulate updating the itinerary based on refinement keywords
    const lowerPrompt = prompt.toLowerCase();
    const updatedItinerary = JSON.parse(JSON.stringify(itinerary));

    if (lowerPrompt.includes('family')) {
      updatedItinerary.tripType = 'Family Vacay';
      updatedItinerary.summary = 'Updated to be a lovely, family-friendly holiday with kids and elderly-accessible spots.';
      // Change some descriptions or activities
      updatedItinerary.itinerary.forEach(day => {
        day.activities.forEach(act => {
          if (act.category === 'Adventure') {
            act.place = act.place.replace('Adventure Club', 'Family Amusement Park');
            act.description = 'A pleasant, family-friendly visit with kid rides and garden relaxation.';
            act.category = 'Sightseeing';
          }
        });
      });
    } else if (lowerPrompt.includes('budget') || lowerPrompt.includes('reduce') || lowerPrompt.includes('15,000')) {
      updatedItinerary.estimatedBudget = '₹15,000';
      updatedItinerary.itinerary.forEach(day => {
        day.activities.forEach(act => {
          if (act.cost > 200) {
            act.cost = Math.floor(act.cost * 0.6);
            act.description += ' (Selected budget-friendly option)';
          }
        });
      });
      updatedItinerary.totalCost = '₹14,200 approx. per person (Optimized budget)';
    } else if (lowerPrompt.includes('adventure')) {
      updatedItinerary.tripType = 'Adventure Seekers';
      updatedItinerary.itinerary.forEach(day => {
        day.activities.forEach(act => {
          if (act.category === 'Relaxation') {
            act.place = 'Water Sports and Trekking Center';
            act.description = 'Thrilling water activities or trekking guided by professionals.';
            act.category = 'Adventure';
            act.cost += 500;
          }
        });
      });
    } else if (lowerPrompt.includes('beach') || lowerPrompt.includes('museum')) {
      updatedItinerary.itinerary.forEach(day => {
        day.activities.forEach(act => {
          if (act.place.toLowerCase().includes('museum') || act.category === 'Sightseeing') {
            act.place = 'Sunny Beach Resort';
            act.description = 'Relax by the ocean, enjoy beach volleyball, and sip coconut water.';
            act.category = 'Relaxation';
          }
        });
      });
      updatedItinerary.summary = 'Updated itinerary to include more relaxing beach vibes instead of museums.';
    } else if (lowerPrompt.includes('regenerate') || lowerPrompt.includes('day 2')) {
      if (updatedItinerary.itinerary.length >= 2) {
        updatedItinerary.itinerary[1].theme = 'A Brand New Adventure';
        updatedItinerary.itinerary[1].activities = [
          { place: 'Surprise Secret Spot', time: '10:00 AM', duration: '2h', category: 'Adventure', cost: 300, description: 'Newly generated AI activity.' },
          { place: 'Pop-up Local Cafe', time: '01:00 PM', duration: '1h', category: 'Food', cost: 150, description: 'Taste something completely new and exciting.' },
          { place: 'Regenerated Landmark', time: '03:30 PM', duration: '3h', category: 'Sightseeing', cost: 100, description: 'Brand new sightseeing location added by AI.' }
        ];
      }
      updatedItinerary.summary = 'Regenerated Day 2 with fresh new activities based on your request.';
    } else {
      // General fallback to show the user SOMETHING changed based on their custom prompt
      if (updatedItinerary.itinerary.length > 0 && updatedItinerary.itinerary[0].activities.length > 0) {
        updatedItinerary.itinerary[0].activities[0] = {
          place: 'AI Custom Generation ✨',
          time: '09:00 AM',
          duration: 'Flexible',
          category: 'Sightseeing',
          cost: 500,
          description: `Based on your request: "${prompt}". (Note: Add Gemini API key for true AI intelligence!)`
        };
      }
      updatedItinerary.summary = `Custom Refinement: "${prompt}"`;
      updatedItinerary.travelTips.push(`Refined: ${prompt}`);
    }

    // Add a small delay to simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 800));
    return res.json(updatedItinerary);
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      systemInstruction: SYSTEM_PROMPT
    });

    const userPrompt = `Here is the current itinerary in JSON format:
${JSON.stringify(itinerary, null, 2)}

Please refine this itinerary based on this request: "${prompt}"
You should keep the overall structure but update the budget, destination, tips, checklist, day themes, or specific activities as requested. Keep unchanged sections exactly the same.
Return only the complete updated JSON object.`;

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.5,
      }
    });

    const textResponse = result.response.text();
    console.log('AI Refinement Response received.');

    try {
      const parsedItinerary = parseJSONFromAI(textResponse);
      return res.json(parsedItinerary);
    } catch (parseErr) {
      console.error('Failed to parse AI refinement JSON response.', parseErr);
      const jsonStart = textResponse.indexOf('{');
      const jsonEnd = textResponse.lastIndexOf('}');
      if (jsonStart !== -1 && jsonEnd !== -1) {
        try {
          const sliceText = textResponse.substring(jsonStart, jsonEnd + 1);
          return res.json(JSON.parse(sliceText));
        } catch (subErr) {
          throw new Error('Malformed JSON received during refinement');
        }
      }
      throw new Error('Malformed response from AI refiner');
    }

  } catch (error) {
    console.error('Gemini Refinement Error:', error);
    return res.status(500).json({ 
      error: 'Failed to refine itinerary.',
      message: error.message,
      action: 'retry'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
