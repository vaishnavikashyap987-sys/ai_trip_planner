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
  
  // Coordinates helper for some standard destinations, else random offset near Goa/Delhi
  const coordsMap = {
    'goa': { lat: 15.2993, lng: 74.1240 },
    'udaipur': { lat: 24.5854, lng: 73.7125 },
    'himachal': { lat: 31.1048, lng: 77.1734 },
    'delhi': { lat: 28.7041, lng: 77.1025 },
    'mumbai': { lat: 19.0760, lng: 72.8777 },
    'paris': { lat: 48.8566, lng: 2.3522 },
    'tokyo': { lat: 35.6762, lng: 139.6503 }
  };
  
  const cleanDest = destName.toLowerCase().trim();
  let baseCoords = { lat: 15.4909, lng: 73.8278 }; // Default Goa
  for (const [key, value] of Object.entries(coordsMap)) {
    if (cleanDest.includes(key)) {
      baseCoords = value;
      break;
    }
  }

  const mockCategories = ['Sightseeing', 'Food', 'Adventure', 'Relaxation', 'Transit', 'Shopping'];
  const mockPlaces = [
    ['Scenic Viewpoint', 'Traditional Café', 'Historical Monument', 'Local Market', 'Beach Side Lounge'],
    ['Heritage Museum', 'Fine Dining Restaurant', 'Nature Walk Trail', 'Street Shopping Street', 'Sun Downer Spot'],
    ['Art Gallery', 'Street Food Corner', 'Water Sports Club', 'Botanical Garden', 'Rooftop Bar']
  ];

  const packingList = [
    'Comfortable walking shoes',
    'Rechargeable power bank',
    'Personal medication & first aid',
    'Sunscreen & sunglasses',
    'Weather-appropriate clothing',
    'Reusable water bottle',
    'Copies of IDs & travel insurance'
  ];

  const travelTips = [
    `Use local public transit or rent a two-wheeler to keep the budget within ${budget || 'reasonable limits'}.`,
    'Eat at local, busy restaurants to experience authentic cuisine at lower costs.',
    'Carry a small amount of physical cash as remote vendors might have spotty network for digital payments.',
    'Book sightseeing tickets online in advance to skip long queues and grab discounts.'
  ];

  const itinerary = [];
  for (let d = 1; d <= daysCount; d++) {
    const dayTheme = d === 1 ? 'Arrival & Orientation' : (d === daysCount ? 'Souvenirs & Departure' : `Exploring the Heart of ${destName}`);
    const activities = [];
    
    // 3 activities per day
    const morningPlace = mockPlaces[0][(d - 1) % mockPlaces[0].length];
    const afternoonPlace = mockPlaces[1][(d - 1) % mockPlaces[1].length];
    const eveningPlace = mockPlaces[2][(d - 1) % mockPlaces[2].length];
    
    activities.push({
      time: '09:00 AM',
      place: `${morningPlace} in ${destName}`,
      description: `Start the day exploring ${morningPlace}. Enjoy the serene morning atmosphere and take memorable photos.`,
      cost: Math.floor(Math.random() * 300) + 100,
      duration: '2 hours',
      category: 'Sightseeing',
      coordinates: { lat: baseCoords.lat + (Math.random() - 0.5) * 0.04, lng: baseCoords.lng + (Math.random() - 0.5) * 0.04 }
    });

    activities.push({
      time: '01:30 PM',
      place: `${afternoonPlace}`,
      description: `Delicious lunch at ${afternoonPlace}. Taste the local specialty dishes and refresh yourself for the afternoon.`,
      cost: Math.floor(Math.random() * 400) + 200,
      duration: '1.5 hours',
      category: 'Food',
      coordinates: { lat: baseCoords.lat + (Math.random() - 0.5) * 0.04, lng: baseCoords.lng + (Math.random() - 0.5) * 0.04 }
    });

    activities.push({
      time: '05:00 PM',
      place: `${eveningPlace} Promenade`,
      description: `Stroll through the local shops or enjoy outdoor activities at ${eveningPlace}. Ideal time to capture sunset vistas.`,
      cost: Math.floor(Math.random() * 200) + 100,
      duration: '3 hours',
      category: d % 2 === 0 ? 'Adventure' : 'Relaxation',
      coordinates: { lat: baseCoords.lat + (Math.random() - 0.5) * 0.04, lng: baseCoords.lng + (Math.random() - 0.5) * 0.04 }
    });

    itinerary.push({
      dayNumber: d,
      theme: dayTheme,
      activities
    });
  }

  return {
    destination: destName,
    duration: daysCount,
    estimatedBudget: budget || 'N/A',
    tripType: tripType || 'Leisure',
    summary: `A lovely ${daysCount}-day trip to ${destName} configured as a ${tripType || 'custom'} trip. Enjoy curated sights, local culinary experiences, and exciting spots.`,
    bestSeason: 'October to March (Recommended)',
    packingChecklist: packingList.slice(0, 5),
    travelTips: travelTips.slice(0, 3),
    totalCost: `₹${daysCount * 1200} approx. per person`,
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

Ensure the latitude and longitude coordinates are reasonably accurate and distinct for each place in the destination, allowing Leaflet map rendering.`;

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

    let destination = 'Goa';
    const destinations = ['goa', 'udaipur', 'himachal', 'delhi', 'mumbai', 'paris', 'tokyo'];
    for (const d of destinations) {
      if (prompt.toLowerCase().includes(d)) {
        destination = d.charAt(0).toUpperCase() + d.slice(1);
        break;
      }
    }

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
    } else {
      // General note added
      updatedItinerary.travelTips.push(`Refined: ${prompt}`);
    }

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
