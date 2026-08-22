const mongoose = require('mongoose');
require('dotenv').config();
const Destination = require('./models/Destination');

const destinationsData = [
  // ── INDIA DESTINATIONS (28) ────────────────────────────────────────────────
  {
    name: 'Jaipur', country: 'India', region: 'India', category: 'Heritage',
    rating: 4.9, ranking: 1, reviewsCount: 3420,
    coverImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Known as the Pink City, Jaipur is renowned for magnificent palaces, ancient forts, vibrant bazaars, and rich royal Rajput culture.',
    highlights: ['Hawa Mahal', 'Amber Fort', 'City Palace', 'Jantar Mantar'],
    bestTimeToVisit: 'October to March', budgetEstimatePerDay: 3500,
    topActivities: ['Palace Tour', 'Hot Air Ballooning', 'Bazaar Shopping', 'Rajasthani Thali Dining']
  },
  {
    name: 'Goa', country: 'India', region: 'India', category: 'Beach',
    rating: 4.8, ranking: 2, reviewsCount: 4890,
    coverImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'India’s beach capital blending Portuguese heritage, golden sandy beaches, lively nightlife, water sports, and tranquil backwaters.',
    highlights: ['Baga & Calangute Beaches', 'Dudhsagar Waterfalls', 'Fontainhas Latin Quarter', 'Old Goa Churches'],
    bestTimeToVisit: 'November to February', budgetEstimatePerDay: 4000,
    topActivities: ['Water Sports', 'Sunset Cruise', 'Beach Shack Party', 'Spice Plantation Tour']
  },
  {
    name: 'Leh Ladakh', country: 'India', region: 'India', category: 'Adventure',
    rating: 4.9, ranking: 3, reviewsCount: 2950,
    coverImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A high-altitude desert featuring dramatic barren mountains, crystal-clear blue lakes, Buddhist monasteries, and high mountain passes.',
    highlights: ['Pangong Lake', 'Nubra Valley', 'Khardung La Pass', 'Thiksey Monastery'],
    bestTimeToVisit: 'May to September', budgetEstimatePerDay: 5000,
    topActivities: ['Motorbike Expedition', 'Camel Safari in Nubra', 'Monastery Camping', 'Stargazing']
  },
  {
    name: 'Kerala Backwaters (Alleppey)', country: 'India', region: 'India', category: 'Nature',
    rating: 4.9, ranking: 4, reviewsCount: 3810,
    coverImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80'],
    description: 'Serene network of emerald lagoons, canals, and lakes lined with coconut palms. Famous for overnight luxury houseboat cruises.',
    highlights: ['Vembanad Lake', 'Punnamada Lake', 'Kettuvallam Houseboats', 'Marari Beach'],
    bestTimeToVisit: 'September to March', budgetEstimatePerDay: 4500,
    topActivities: ['Houseboat Stay', 'Ayurvedic Massage', 'Village Kayaking', 'Seafood Tasting']
  },
  {
    name: 'Varanasi', country: 'India', region: 'India', category: 'Heritage',
    rating: 4.8, ranking: 5, reviewsCount: 3100,
    coverImage: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80'],
    description: 'One of the world’s oldest continuously inhabited cities, spiritual heart of India located along the sacred River Ganges.',
    highlights: ['Dashashwamedh Ghat', 'Kashi Vishwanath Temple', 'Sarnath', 'Manikarnika Ghat'],
    bestTimeToVisit: 'October to March', budgetEstimatePerDay: 2500,
    topActivities: ['Sunrise Ganges Boat Ride', 'Ganga Aarti Ceremony', 'Sarnath Stupa Visit', 'Silk Weaving Tour']
  },
  {
    name: 'Udaipur', country: 'India', region: 'India', category: 'Heritage',
    rating: 4.9, ranking: 6, reviewsCount: 2750,
    coverImage: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=800&q=80'],
    description: 'The City of Lakes, romantic palaces floating on serene blue waters, narrow medieval lanes, and breathtaking sunsets.',
    highlights: ['City Palace', 'Lake Pichola', 'Jag Mandir', 'Saheliyon-ki-Bari'],
    bestTimeToVisit: 'September to March', budgetEstimatePerDay: 4200,
    topActivities: ['Lake Pichola Boat Cruise', 'City Palace Museum Tour', 'Rooftop Dinner', 'Heritage Walk']
  },
  {
    name: 'Manali', country: 'India', region: 'India', category: 'Mountain',
    rating: 4.7, ranking: 7, reviewsCount: 4120,
    coverImage: 'https://images.unsplash.com/photo-1626714424833-d51683076162?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1626714424833-d51683076162?auto=format&fit=crop&w=800&q=80'],
    description: 'Nestled in the Himalayas, Manali offers snow-capped peaks, lush pine valleys, rushing rivers, and thrilling mountain sports.',
    highlights: ['Solang Valley', 'Rohtang Pass', 'Hadimba Temple', 'Old Manali Cafes'],
    bestTimeToVisit: 'October to June', budgetEstimatePerDay: 3200,
    topActivities: ['Paragliding', 'River Rafting', 'Snow Sports in Solang', 'Trekking to Jogini Waterfall']
  },
  {
    name: 'Agra (Taj Mahal)', country: 'India', region: 'India', category: 'Heritage',
    rating: 4.9, ranking: 8, reviewsCount: 5200,
    coverImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80'],
    description: 'Home to the iconic Taj Mahal, Mughal emperor red fortresses, and world-renowned marble craftsmanship.',
    highlights: ['Taj Mahal', 'Agra Fort', 'Fatehpur Sikri', 'Mehtab Bagh'],
    bestTimeToVisit: 'October to March', budgetEstimatePerDay: 3000,
    topActivities: ['Sunrise Taj Mahal Photography', 'Agra Fort Tour', 'Petha Sweet Tasting', 'Mughal Architecture Walk']
  },
  {
    name: 'Rishikesh', country: 'India', region: 'India', category: 'Adventure',
    rating: 4.8, ranking: 9, reviewsCount: 3340,
    coverImage: 'https://images.unsplash.com/photo-1596707328003-7a916a2ef119?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1596707328003-7a916a2ef119?auto=format&fit=crop&w=800&q=80'],
    description: 'Yoga capital of the world located at the foothills of the Himalayas along the Ganges. Popular for whitewater rafting and spiritual retreats.',
    highlights: ['Laxman Jhula', 'Beatles Ashram', 'Triveni Ghat', 'Shivpuri Rafting Point'],
    bestTimeToVisit: 'September to November & March to May', budgetEstimatePerDay: 2800,
    topActivities: ['Whitewater Rafting', 'Bungee Jumping', 'Ganga Aarti', 'Yoga & Meditation']
  },
  {
    name: 'Andaman & Nicobar Islands', country: 'India', region: 'India', category: 'Island',
    rating: 4.9, ranking: 10, reviewsCount: 2200,
    coverImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80'],
    description: 'Tropical archipelago with turquoise waters, untouched white sand beaches, coral reefs, and dense rainforests.',
    highlights: ['Radhanagar Beach', 'Cellular Jail', 'Elephant Beach', 'Baratang Limestone Caves'],
    bestTimeToVisit: 'October to May', budgetEstimatePerDay: 6000,
    topActivities: ['Scuba Diving', 'Sea Walking', 'Coral Snorkeling', 'Glass Bottom Boat Ride']
  },
  {
    name: 'Munnar', country: 'India', region: 'India', category: 'Nature',
    rating: 4.8, ranking: 11, reviewsCount: 2600,
    coverImage: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80'],
    description: 'Rolling green tea gardens, misty hill slopes, exotic flora, and wildlife sanctuaries in the Western Ghats of Kerala.',
    highlights: ['Tea Museum', 'Eravikulam National Park', 'Mattupetty Dam', 'Anamudi Peak'],
    bestTimeToVisit: 'September to March', budgetEstimatePerDay: 3200,
    topActivities: ['Tea Estate Walk', 'Nilgiri Tahr Spotting', 'Trekking', 'Spice Garden Visit']
  },
  {
    name: 'Darjeeling', country: 'India', region: 'India', category: 'Mountain',
    rating: 4.7, ranking: 12, reviewsCount: 2450,
    coverImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80'],
    description: 'Queen of the Hills in West Bengal, famous for Kanchenjunga sunrise views, UNESCO Toy Train, and world-class Darjeeling tea.',
    highlights: ['Tiger Hill Sunrise', 'Darjeeling Himalayan Railway', 'Batasia Loop', 'Happy Valley Tea Estate'],
    bestTimeToVisit: 'October to December & March to May', budgetEstimatePerDay: 3000,
    topActivities: ['Toy Train Ride', 'Tiger Hill Sunrise Photo', 'Tea Tasting', 'Monastery Tour']
  },
  {
    name: 'Hampi', country: 'India', region: 'India', category: 'Heritage',
    rating: 4.9, ranking: 13, reviewsCount: 1980,
    coverImage: 'https://images.unsplash.com/photo-1600100397608-f010e423b963?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1600100397608-f010e423b963?auto=format&fit=crop&w=800&q=80'],
    description: 'UNESCO World Heritage site featuring surreal boulder-scattered landscapes and ancient Vijayanagara Empire stone temples.',
    highlights: ['Virupaksha Temple', 'Vittala Temple Stone Chariot', 'Hippie Island', 'Matanga Hill Sunset'],
    bestTimeToVisit: 'October to February', budgetEstimatePerDay: 2200,
    topActivities: ['Bouldering', 'Coracle Ride across Tungabhadra', 'Bicycle Temple Tour', 'Sunset at Matanga Hill']
  },
  {
    name: 'Srinagar (Kashmir)', country: 'India', region: 'India', category: 'Nature',
    rating: 4.9, ranking: 14, reviewsCount: 3100,
    coverImage: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80'],
    description: 'Paradise on Earth featuring serene Dal Lake, traditional wooden houseboats, Mughal gardens, and snow-topped mountain vistas.',
    highlights: ['Dal Lake Shikara Ride', 'Shalimar Bagh', 'Gulmarg Gondola', 'Nishat Bagh'],
    bestTimeToVisit: 'April to October (Spring/Summer) & Dec to Feb (Snow)', budgetEstimatePerDay: 4200,
    topActivities: ['Shikara Ride on Dal Lake', 'Houseboat Stay', 'Gulmarg Gondola Ride', 'Tulip Garden Visit']
  },
  {
    name: 'Coorg', country: 'India', region: 'India', category: 'Nature',
    rating: 4.7, ranking: 15, reviewsCount: 2800,
    coverImage: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80'],
    description: 'Scotland of India, known for lush coffee plantations, misty hills, waterfalls, and rich Kodava culture.',
    highlights: ['Abbey Falls', 'Raja Seat', 'Namdroling Nyingmapa Monastery (Golden Temple)', 'Nagarhole National Park'],
    bestTimeToVisit: 'October to March', budgetEstimatePerDay: 3500,
    topActivities: ['Coffee Plantation Walk', 'Elephant Bathing at Dubare', 'Trekking to Tadiandamol', 'Ziplining']
  },
  {
    name: 'Meghalaya (Shillong & Cherrapunji)', country: 'India', region: 'India', category: 'Adventure',
    rating: 4.9, ranking: 16, reviewsCount: 1850,
    coverImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80'],
    description: 'Abode of Clouds with ancient living root bridges, crystal-clear Dawki River, roaring waterfalls, and subterranean caves.',
    highlights: ['Double Decker Living Root Bridge', 'Dawki Umngot River', 'Nohkalikai Falls', 'Mawsmai Cave'],
    bestTimeToVisit: 'October to April', budgetEstimatePerDay: 3800,
    topActivities: ['Living Root Bridge Trek', 'Boating on Crystal Clear Dawki Lake', 'Cave Exploration', 'Waterfall Hopping']
  },
  {
    name: 'Jaisalmer', country: 'India', region: 'India', category: 'Heritage',
    rating: 4.8, ranking: 17, reviewsCount: 2300,
    coverImage: 'https://images.unsplash.com/photo-1572445271230-a78b5944a659?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1572445271230-a78b5944a659?auto=format&fit=crop&w=800&q=80'],
    description: 'The Golden City of Thar Desert, crowned by a living golden sandstone fort, desert dunes, and folk music under the stars.',
    highlights: ['Jaisalmer Fort (Sonar Qila)', 'Sam Sand Dunes', 'Patwon Ki Haveli', 'Gadisar Lake'],
    bestTimeToVisit: 'October to March', budgetEstimatePerDay: 3600,
    topActivities: ['Thar Desert Camel Safari', 'Luxury Tent Camping', 'Dune Bashing', 'Folk Dance Show']
  },
  {
    name: 'Shimla', country: 'India', region: 'India', category: 'Mountain',
    rating: 4.6, ranking: 18, reviewsCount: 3900,
    coverImage: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=800&q=80'],
    description: 'Former summer capital of British India with colonial architecture, Mall Road, snow peaks, and pine forest hills.',
    highlights: ['The Ridge', 'Mall Road', 'Jakhoo Temple', 'Kalka-Shimla Toy Train'],
    bestTimeToVisit: 'March to June & December to February (Snowfall)', budgetEstimatePerDay: 3000,
    topActivities: ['Mall Road Stroll', 'Kufri Ice Skating', 'Toy Train Ride', 'Jakhoo Ropeway']
  },
  {
    name: 'Ooty', country: 'India', region: 'India', category: 'Mountain',
    rating: 4.6, ranking: 19, reviewsCount: 3150,
    coverImage: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80'],
    description: 'Queen of Hill Stations in the Nilgiri Hills, famous for botanical gardens, tea estates, and Nilgiri Mountain Railway.',
    highlights: ['Ooty Lake', 'Botanical Gardens', 'Doddabetta Peak', 'Nilgiri Toy Train'],
    bestTimeToVisit: 'October to June', budgetEstimatePerDay: 2900,
    topActivities: ['Boating on Ooty Lake', 'Nilgiri Mountain Train Ride', 'Homemade Chocolate Tasting', 'Tea Factory Tour']
  },
  {
    name: 'Sikkim (Gangtok & Pelling)', country: 'India', region: 'India', category: 'Mountain',
    rating: 4.9, ranking: 20, reviewsCount: 2100,
    coverImage: 'https://images.unsplash.com/photo-1589802829985-817e51171b92?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1589802829985-817e51171b92?auto=format&fit=crop&w=800&q=80'],
    description: 'Organic Himalayan state featuring glacial lakes, high passes, rhododendron valleys, and views of Mount Kanchenjunga.',
    highlights: ['Tsomgo Lake', 'Nathula Pass', 'Rumtek Monastery', 'Yumthang Valley of Flowers'],
    bestTimeToVisit: 'March to May & October to December', budgetEstimatePerDay: 4000,
    topActivities: ['Nathula Border Visit', 'Yak Ride at Tsomgo Lake', 'Monastery Tour', 'Ropeway Cable Car']
  },
  {
    name: 'Spiti Valley', country: 'India', region: 'India', category: 'Adventure',
    rating: 4.9, ranking: 21, reviewsCount: 1600,
    coverImage: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80'],
    description: 'Cold desert mountain valley in Himachal Pradesh with centuries-old Key Monastery, Chandratal Lake, and pristine starscapes.',
    highlights: ['Key Monastery', 'Chandratal Lake', 'Hikkim Post Office (Highest in World)', 'Chicham Bridge'],
    bestTimeToVisit: 'June to September', budgetEstimatePerDay: 3500,
    topActivities: ['Postcard from Hikkim', 'Camping at Chandratal', 'High Altitude Trekking', 'Astrophotography']
  },
  {
    name: 'Gokarna', country: 'India', region: 'India', category: 'Beach',
    rating: 4.7, ranking: 22, reviewsCount: 1950,
    coverImage: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80'],
    description: 'Laidback coastal town in Karnataka with pristine crescent beaches, cliffside treks, and ancient Mahabaleshwar temple.',
    highlights: ['Om Beach', 'Kudle Beach', 'Half Moon Beach Trek', 'Mahabaleshwar Temple'],
    bestTimeToVisit: 'October to March', budgetEstimatePerDay: 2200,
    topActivities: ['Beach Trekking', 'Cliff Camping', 'Yoga on Kudle Beach', 'Bioluminescence Spotting']
  },

  // ── INTERNATIONAL DESTINATIONS (28) ───────────────────────────────────────
  {
    name: 'Paris', country: 'France', region: 'International', category: 'City',
    rating: 4.9, ranking: 23, reviewsCount: 8900,
    coverImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The City of Light, world capital of art, fashion, gastronomy, romantic boulevards, and the iconic Eiffel Tower.',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame Cathedral', 'Arc de Triomphe'],
    bestTimeToVisit: 'June to August & September to October', budgetEstimatePerDay: 12000,
    topActivities: ['Eiffel Tower Summit', 'Seine River Dinner Cruise', 'Louvre Mona Lisa Tour', 'Montmartre Walk']
  },
  {
    name: 'Bali', country: 'Indonesia', region: 'International', category: 'Island',
    rating: 4.9, ranking: 24, reviewsCount: 9400,
    coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80'],
    description: 'Island of the Gods featuring lush terraced rice paddies, volcanic peaks, sacred sea temples, world-class surf, and beach clubs.',
    highlights: ['Ubud Rice Terraces', 'Uluwatu Temple Sunset', 'Nusa Penida Kelingking Beach', 'Mount Batur Sunrise'],
    bestTimeToVisit: 'April to October', budgetEstimatePerDay: 5500,
    topActivities: ['Mount Batur Volcano Trek', 'Floating Breakfast', 'Uluwatu Kecak Dance', 'Snorkeling with Manta Rays']
  },
  {
    name: 'Tokyo', country: 'Japan', region: 'International', category: 'City',
    rating: 4.9, ranking: 25, reviewsCount: 7800,
    coverImage: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80'],
    description: 'Ultramodern metropolis blending futuristic skyscrapers, neon lit streets, pop culture, ancient Shinto shrines, and Michelin-star sushi.',
    highlights: ['Shibuya Crossing', 'Senso-ji Temple', 'Tokyo Skytree', 'Akihabara Electric Town'],
    bestTimeToVisit: 'March to May (Cherry Blossom) & Sept to Nov', budgetEstimatePerDay: 10000,
    topActivities: ['Shibuya Crossing Walk', 'Robot Cafe Show', 'Tsukiji Outer Market Tasting', 'Mount Fuji Day Trip']
  },
  {
    name: 'Dubai', country: 'UAE', region: 'International', category: 'City',
    rating: 4.8, ranking: 26, reviewsCount: 8200,
    coverImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80'],
    description: 'Global luxury city famous for Burj Khalifa, Palm Jumeirah, mega shopping malls, indoor skiing, and desert safaris.',
    highlights: ['Burj Khalifa 148th Floor', 'Dubai Mall & Fountain', 'Palm Jumeirah Atlantis', 'Desert Safari Dunes'],
    bestTimeToVisit: 'November to March', budgetEstimatePerDay: 11000,
    topActivities: ['Burj Khalifa At The Top', '4x4 Desert Dune Bashing', 'Dhow Dinner Cruise', 'Skydiving over Palm Jumeirah']
  },
  {
    name: 'Maldives', country: 'Maldives', region: 'International', category: 'Island',
    rating: 4.9, ranking: 27, reviewsCount: 6100,
    coverImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80'],
    description: 'Tropical paradise of overwater bungalows, crystal clear turquoise lagoons, coral reefs, and pristine white sand islands.',
    highlights: ['Overwater Villa Stay', 'Maafushi Local Island', 'Baa Atoll Biosphere Reserve', 'Submarine Dining'],
    bestTimeToVisit: 'November to April', budgetEstimatePerDay: 18000,
    topActivities: ['Overwater Bungalow Stay', 'Dolphin Watching Sunset Cruise', 'Underwater Restaurant Dining', 'Scuba Diving with Whale Sharks']
  },
  {
    name: 'Swiss Alps (Interlaken & Zermatt)', country: 'Switzerland', region: 'International', category: 'Mountain',
    rating: 5.0, ranking: 28, reviewsCount: 5400,
    coverImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80'],
    description: 'Alpine wonderland featuring iconic Matterhorn mountain, Jungfraujoch Top of Europe, pristine lakes, and scenic mountain trains.',
    highlights: ['Jungfraujoch', 'Matterhorn Peak', 'Lake Thun & Brienz', 'Glacier Express Train'],
    bestTimeToVisit: 'December to April (Skiing) & June to September (Hiking)', budgetEstimatePerDay: 16000,
    topActivities: ['Glacier Express Scenic Train', 'Jungfraujoch Cable Car', 'Swiss Cheese & Chocolate Tour', 'Paragliding in Interlaken']
  },
  {
    name: 'Santorini', country: 'Greece', region: 'International', category: 'Island',
    rating: 4.9, ranking: 29, reviewsCount: 7100,
    coverImage: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80'],
    description: 'Iconic Cycladic island with whitewashed cliffside villages, blue-domed churches, volcanic black sand beaches, and world-famous sunsets.',
    highlights: ['Oia Sunset Viewpoint', 'Fira Cliff Walk', 'Red Beach', 'Akrotiri Archaeological Site'],
    bestTimeToVisit: 'April to October', budgetEstimatePerDay: 11500,
    topActivities: ['Oia Sunset Watching', 'Catamaran Caldera Cruise', 'Greek Wine Tasting', 'Volcanic Hot Springs Dip']
  },
  {
    name: 'New York City', country: 'USA', region: 'International', category: 'City',
    rating: 4.8, ranking: 30, reviewsCount: 9100,
    coverImage: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80'],
    description: 'The Big Apple, featuring Times Square lights, Central Park, Broadway shows, world-famous museums, and iconic skyline observations.',
    highlights: ['Statue of Liberty', 'Times Square', 'Central Park', 'Empire State Building'],
    bestTimeToVisit: 'September to November & December (Holiday Lights)', budgetEstimatePerDay: 14000,
    topActivities: ['Broadway Show Ticket', 'Central Park Bike Ride', 'Summit One Vanderbilt View', 'Brooklyn Bridge Walk']
  },
  {
    name: 'Rome', country: 'Italy', region: 'International', category: 'Heritage',
    rating: 4.9, ranking: 31, reviewsCount: 8400,
    coverImage: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'],
    description: 'The Eternal City packed with ancient Roman ruins, Colosseum, Vatican City St. Peter’s Basilica, Trevi Fountain, and authentic gelato.',
    highlights: ['Colosseum & Roman Forum', 'Vatican Museums & Sistine Chapel', 'Trevi Fountain', 'Pantheon'],
    bestTimeToVisit: 'April to June & September to October', budgetEstimatePerDay: 10500,
    topActivities: ['Colosseum Underground Tour', 'Trevi Fountain Coin Toss', 'Vatican Sistine Chapel Walk', 'Italian Pasta Making Class']
  },
  {
    name: 'London', country: 'United Kingdom', region: 'International', category: 'City',
    rating: 4.8, ranking: 32, reviewsCount: 8700,
    coverImage: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80'],
    description: 'Historic capital featuring Big Ben, Tower Bridge, Buckingham Palace, West End theaters, and world-class free museums.',
    highlights: ['Big Ben & Parliament', 'Tower Bridge & Tower of London', 'London Eye', 'British Museum'],
    bestTimeToVisit: 'May to September', budgetEstimatePerDay: 13000,
    topActivities: ['London Eye Flight', 'West End Musical Show', 'Hop-on Hop-off Bus Tour', 'Thames River Cruise']
  },
  {
    name: 'Singapore', country: 'Singapore', region: 'International', category: 'City',
    rating: 4.9, ranking: 33, reviewsCount: 7500,
    coverImage: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80'],
    description: 'Garden City state with futuristic Gardens by the Bay, Marina Bay Sands infinity pool, Hawker food centers, and Jewel Changi waterfall.',
    highlights: ['Gardens by the Bay Supertrees', 'Marina Bay Sands SkyPark', 'Sentosa Island Universal Studios', 'Changi Rain Vortex'],
    bestTimeToVisit: 'Year-round (Best Nov to Aug)', budgetEstimatePerDay: 9500,
    topActivities: ['Gardens by the Bay Light Show', 'Universal Studios Sentosa', 'Hawker Center Food Tour', 'Night Safari']
  },
  {
    name: 'Bangkok', country: 'Thailand', region: 'International', category: 'City',
    rating: 4.7, ranking: 34, reviewsCount: 8900,
    coverImage: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80'],
    description: 'Vibrant street life, ornate golden temples like Wat Arun, bustling floating night markets, and legendary Thai culinary scene.',
    highlights: ['Grand Palace', 'Wat Arun (Temple of Dawn)', 'Chatuchak Weekend Market', 'Chao Phraya River'],
    bestTimeToVisit: 'November to February', budgetEstimatePerDay: 4000,
    topActivities: ['Grand Palace Tour', 'Chao Phraya Dinner Cruise', 'Tuk-Tuk Food Tour', 'Traditional Thai Massage']
  },
  {
    name: 'Cairo & Pyramids', country: 'Egypt', region: 'International', category: 'Heritage',
    rating: 4.8, ranking: 35, reviewsCount: 5200,
    coverImage: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=800&q=80'],
    description: 'Cradle of ancient civilization, home to the Great Pyramids of Giza, Great Sphinx, Grand Egyptian Museum, and Nile River cruises.',
    highlights: ['Great Pyramids of Giza', 'Great Sphinx', 'Grand Egyptian Museum', 'Khan el-Khalili Bazaar'],
    bestTimeToVisit: 'October to April', budgetEstimatePerDay: 4500,
    topActivities: ['Pyramids Camel Ride', 'Nile Felucca Sail', 'Egyptian Museum Treasures Tour', 'Bazaar Bargain Shopping']
  },
  {
    name: 'Reykjavik (Iceland)', country: 'Iceland', region: 'International', category: 'Adventure',
    rating: 4.9, ranking: 36, reviewsCount: 4300,
    coverImage: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=800&q=80'],
    description: 'Land of Fire & Ice featuring Northern Lights, geothermal Blue Lagoon, erupting geysers, black sand beaches, and ice caves.',
    highlights: ['Blue Lagoon Geothermal Spa', 'Golden Circle Geysers', 'Reynisfjara Black Sand Beach', 'Northern Lights (Aurora)'],
    bestTimeToVisit: 'September to March (Aurora) & June to August (Midnight Sun)', budgetEstimatePerDay: 15000,
    topActivities: ['Northern Lights Hunt', 'Blue Lagoon Soak', 'Glacier Ice Cave Trek', 'Golden Circle Waterfall Road Trip']
  },
  {
    name: 'Kyoto', country: 'Japan', region: 'International', category: 'Heritage',
    rating: 4.9, ranking: 37, reviewsCount: 6200,
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80'],
    description: 'Cultural heart of Japan with thousands of classical Zen Buddhist temples, Shinto shrines, geisha districts, and bamboo groves.',
    highlights: ['Fushimi Inari Torii Gates', 'Arashiyama Bamboo Grove', 'Kinkaku-ji (Golden Pavilion)', 'Gion Geisha District'],
    bestTimeToVisit: 'March to May & October to November', budgetEstimatePerDay: 9000,
    topActivities: ['Fushimi Inari Shrine Hike', 'Kimono Tea Ceremony', 'Arashiyama Bamboo Forest Walk', 'Gion Evening Tour']
  },
  {
    name: 'Istanbul', country: 'Turkey', region: 'International', category: 'Heritage',
    rating: 4.8, ranking: 38, reviewsCount: 7100,
    coverImage: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80'],
    description: 'Crossroads of Europe and Asia along the Bosphorus Strait, famed for Hagia Sophia, Blue Mosque, Grand Bazaar, and Turkish baths.',
    highlights: ['Hagia Sophia', 'Blue Mosque', 'Grand Bazaar', 'Bosphorus Strait Cruise'],
    bestTimeToVisit: 'April to May & September to November', budgetEstimatePerDay: 5000,
    topActivities: ['Bosphorus Sunset Ferry', 'Grand Bazaar Shopping', 'Hammam Spa Session', 'Cappadocia Hot Air Balloon Day Trip']
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      tls: true,
      tlsAllowInvalidCertificates: false,
      serverSelectionTimeoutMS: 10000,
      family: 4,
    });
    console.log('✅ Connected to MongoDB Atlas for Seeding...');

    await Destination.deleteMany({});
    console.log('🗑️ Existing destinations cleared.');

    const created = await Destination.insertMany(destinationsData);
    console.log(`✨ Successfully seeded ${created.length} destinations into MongoDB Atlas!`);

    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding error:', err);
    process.exit(1);
  }
}

seed();
