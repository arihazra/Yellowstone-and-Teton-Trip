export interface Waypoint {
  name: string;
  lat: number;
  lng: number;
}

export interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  icon?: string;
  type?: 'charging' | 'wildlife' | 'activity' | 'meal' | 'overnight' | 'driving' | 'photo';
}

export interface DayData {
  day: number;
  date: string;
  title: string;
  distance: string;
  overnight: string;
  overnightType: 'hotel' | 'camping';
  color: string;
  route: Waypoint[];
  events: TimelineEvent[];
  highlights: string[];
}

export interface ChargingStop {
  day: number;
  location: string;
  network: string;
  speed: string;
  duration: string;
  coordinates: [number, number];
}

export interface CostcoItem {
  name: string;
  category: 'frozen' | 'canned' | 'dry';
  description: string;
  icon: string;
}

export const MAP_CENTER: [number, number] = [45.0, -112.0];
export const MAP_ZOOM = 6;

export const WAYPOINTS: Record<string, [number, number]> = {
  'Vancouver BC': [49.2827, -123.1207],
  'Sumas Border': [49.0011, -122.3287],
  'Moses Lake': [47.1302, -119.2782],
  'Spokane': [47.6588, -117.4260],
  'Missoula': [46.8721, -113.9940],
  'Bozeman': [45.6770, -111.0429],
  'Gardiner': [45.0383, -110.7049],
  'Mammoth Hot Springs': [45.0273, -110.6894],
  'Lamar Valley': [44.9250, -110.3800],
  'Tower Fall': [44.9153, -110.3926],
  'Canyon Village': [44.7315, -110.4984],
  'Norris Geyser': [44.7259, -110.7025],
  'Old Faithful': [44.4605, -110.8281],
  'Grand Prismatic': [44.5261, -110.8312],
  'West Thumb': [44.4170, -110.8540],
  'Grant Village': [44.3922, -110.5657],
  'South Entrance': [44.1350, -110.8200],
  'Jackson Lake Dam': [43.8660, -110.6590],
  'Colter Bay': [43.8520, -110.6670],
  'Jenny Lake': [43.7550, -110.7120],
  'Jackson': [43.4799, -110.7628],
  'Mormon Row': [43.7333, -110.5833],
  'Schwabacher Landing': [43.7470, -110.6450],
  'Salt Lake City': [40.7608, -111.8910],
  'Antelope Island': [41.0340, -112.1830],
  'Twin Falls': [42.5620, -114.4600],
  'Boise': [43.6150, -116.2023],
  'Pendleton': [45.6720, -118.7876],
  'Tri-Cities': [46.2360, -119.1320],
  'Ellensburg': [46.9965, -120.5478],
  'Bellingham': [48.7519, -122.4787],
};

export const DAYS: DayData[] = [
  {
    day: 1,
    date: 'Fri Jul 31',
    title: 'Vancouver BC → Spokane, WA',
    distance: '~485 km',
    overnight: 'Spokane, WA',
    overnightType: 'hotel',
    color: '#3b82f6',
    route: [
      { name: 'Vancouver BC', lat: 49.2827, lng: -123.1207 },
      { name: 'Sumas Border', lat: 49.0011, lng: -122.3287 },
      { name: 'Moses Lake', lat: 47.1302, lng: -119.2782 },
      { name: 'Spokane', lat: 47.6588, lng: -117.4260 },
    ],
    events: [
      { time: '3:00 PM', title: 'Depart Vancouver', description: 'Cross border at Sumas, head south on I-5 then east on US-2', type: 'driving' },
      { time: '5:30 PM', title: 'Charge at Moses Lake EA', description: '30-40 min charge, dinner break', icon: '⚡', type: 'charging' },
      { time: '9:00 PM', title: 'Arrive Spokane', description: 'Hotel overnight', type: 'overnight' },
    ],
    highlights: ['Cross US-Canada border', 'First EV charge stop', 'Eastern Washington scenery'],
  },
  {
    day: 2,
    date: 'Sat Aug 1',
    title: 'Spokane → Missoula → Bozeman → Gardiner, MT',
    distance: '~650 km',
    overnight: 'Gardiner, MT',
    overnightType: 'hotel',
    color: '#8b5cf6',
    route: [
      { name: 'Spokane', lat: 47.6588, lng: -117.4260 },
      { name: 'Missoula', lat: 46.8721, lng: -113.9940 },
      { name: 'Bozeman', lat: 45.6770, lng: -111.0429 },
      { name: 'Gardiner', lat: 45.0383, lng: -110.7049 },
    ],
    events: [
      { time: '8:00 AM', title: 'Depart Spokane', description: '100% charge, head east on I-90', type: 'driving' },
      { time: '11:00 AM', title: 'Missoula Charge Stop', description: 'EA at Walmart, 75 min rest + lunch', icon: '⚡', type: 'charging' },
      { time: '3:00 PM', title: 'Bozeman Fast Charge', description: 'Rivian Adventure Network (300kW, charge to 90%)', icon: '⚡', type: 'charging' },
      { time: '4:30 PM', title: 'Paradise Valley Drive', description: 'Continue south to Gardiner via stunning Paradise Valley', type: 'driving' },
      { time: '6:00 PM', title: 'Arrive Gardiner', description: 'Charge at Rivian Adventure Network (4x300kW, charge to 100%)', icon: '⚡', type: 'charging' },
      { time: '6:30 PM', title: 'Check in & Dinner', description: 'Yellowstone Grill or Tumbleweed Café', type: 'meal' },
    ],
    highlights: ['Montana mountain scenery', 'Paradise Valley drive', 'Gardiner gateway to Yellowstone'],
  },
  {
    day: 3,
    date: 'Sun Aug 2',
    title: 'Gardiner → Lamar Valley → Mammoth → Tower Fall → Canyon Campground',
    distance: 'Park driving',
    overnight: 'Canyon Campground',
    overnightType: 'camping',
    color: '#059669',
    route: [
      { name: 'Gardiner', lat: 45.0383, lng: -110.7049 },
      { name: 'Lamar Valley', lat: 44.9250, lng: -110.3800 },
      { name: 'Gardiner', lat: 45.0383, lng: -110.7049 },
      { name: 'Mammoth Hot Springs', lat: 45.0273, lng: -110.6894 },
      { name: 'Tower Fall', lat: 44.9153, lng: -110.3926 },
      { name: 'Canyon Village', lat: 44.7315, lng: -110.4984 },
    ],
    events: [
      { time: '5:00 AM', title: 'Early Rise!', description: 'Drive to Lamar Valley for DAWN wildlife viewing (30 min from Gardiner)', type: 'driving' },
      { time: '5:30 AM', title: 'LAMAR VALLEY DAWN', description: 'Wolf watching, bison herds, best wildlife on the planet. Look for wolf-watchers with spotting scopes!', icon: '🐺', type: 'wildlife' },
      { time: '7:30 AM', title: 'Wildlife Continue', description: 'Bison herds, pronghorn, possibly grizzly bears', icon: '🦌', type: 'wildlife' },
      { time: '8:00 AM', title: 'Return to Gardiner', description: 'Breakfast, final charge check', type: 'meal' },
      { time: '8:45 AM', title: 'Yellowstone North Entrance', description: 'Roosevelt Arch photo!', icon: '📸', type: 'photo' },
      { time: '9:00 AM', title: 'Mammoth Hot Springs', description: 'Upper & Lower Terraces boardwalks (1.5 hrs)', type: 'activity' },
      { time: '10:45 AM', title: 'Tower Fall Overlook', description: 'Short walk to the overlook', type: 'activity' },
      { time: '12:00 PM', title: 'Drive to Canyon Village', description: 'Picnic lunch en route', type: 'meal' },
      { time: '1:30 PM', title: 'Check in Canyon Campground', description: 'Set up camp', type: 'overnight' },
      { time: '2:00 PM', title: 'Plug in at Canyon Village', description: 'Free Level 2 charger', icon: '⚡', type: 'charging' },
      { time: '3:00 PM', title: 'Grand Canyon of Yellowstone', description: 'North Rim Trail, Brink of Lower Falls, Artist Point', type: 'activity' },
      { time: '7:00 PM', title: 'Dinner at Canyon Lodge', description: 'Canyon Lodge Eatery', type: 'meal' },
      { time: '9:00 PM', title: 'Campfire & Stargazing', description: 'Dark sky views!', type: 'activity' },
    ],
    highlights: ['Lamar Valley dawn wildlife', 'Roosevelt Arch', 'Mammoth Hot Springs terraces', 'Grand Canyon of Yellowstone', 'First night camping!'],
  },
  {
    day: 4,
    date: 'Mon Aug 3',
    title: 'Geothermal Wonder Day (Norris → Old Faithful → Grand Prismatic → West Thumb)',
    distance: 'Park driving',
    overnight: 'Canyon Campground',
    overnightType: 'camping',
    color: '#d97706',
    route: [
      { name: 'Canyon Village', lat: 44.7315, lng: -110.4984 },
      { name: 'Norris Geyser', lat: 44.7259, lng: -110.7025 },
      { name: 'Old Faithful', lat: 44.4605, lng: -110.8281 },
      { name: 'Grand Prismatic', lat: 44.5261, lng: -110.8312 },
      { name: 'West Thumb', lat: 44.4170, lng: -110.8540 },
      { name: 'Canyon Village', lat: 44.7315, lng: -110.4984 },
    ],
    events: [
      { time: '5:00 AM', title: 'Hayden Valley Dawn Drive', description: 'Early wildlife spotting at Hayden Valley', icon: '🦌', type: 'wildlife' },
      { time: '6:30 AM', title: 'Camp Breakfast', description: 'Plug in car', type: 'meal' },
      { time: '8:00 AM', title: 'Norris Geyser Basin', description: 'Back Basin + Porcelain Basin loops — Steamboat Geyser!', type: 'activity' },
      { time: '10:30 AM', title: 'Firehole Canyon Drive', description: 'Swimming hole stop!', type: 'activity' },
      { time: '11:30 AM', title: 'Old Faithful Eruption', description: 'Watch the iconic eruption + Upper Geyser Basin walk', icon: '📸', type: 'photo' },
      { time: '12:30 PM', title: 'Lunch at Old Faithful Inn', description: 'Old Faithful Inn/Lodge dining', type: 'meal' },
      { time: '1:30 PM', title: 'Upper Geyser Basin Boardwalk', description: 'Continue exploring geothermal features', type: 'activity' },
      { time: '3:00 PM', title: 'Grand Prismatic Spring Overlook', description: 'THE best view — Fairy Falls trailhead to overlook', type: 'activity' },
      { time: '4:30 PM', title: 'West Thumb Geyser Basin', description: 'Lakeside hot springs, Fishing Cone', type: 'activity' },
      { time: '7:00 PM', title: 'Dinner', description: 'Canyon Lodge or cook at campsite', type: 'meal' },
    ],
    highlights: ['Norris Geyser Basin', 'Old Faithful eruption', 'Grand Prismatic Overlook', 'Firehole Canyon swim', 'West Thumb lakeside'],
  },
  {
    day: 5,
    date: 'Tue Aug 4',
    title: 'Wildlife + Summit Day',
    distance: 'Park driving',
    overnight: 'Canyon Campground',
    overnightType: 'camping',
    color: '#dc2626',
    route: [
      { name: 'Canyon Village', lat: 44.7315, lng: -110.4984 },
      { name: 'Canyon Village', lat: 44.7315, lng: -110.4984 },
    ],
    events: [
      { time: '5:00 AM', title: 'Optional Hayden Valley Dawn', description: 'Bison + bears at golden hour', icon: '🐻', type: 'wildlife' },
      { time: '7:30 AM', title: 'Hearty Camp Breakfast', description: 'Cook up a big breakfast at the campsite', type: 'meal' },
      { time: '9:00 AM', title: 'Mount Washburn Hike', description: '6.4 mi RT, 1400 ft gain, 10,219 ft summit — BRING BEAR SPRAY', type: 'activity' },
      { time: '1:00 PM', title: 'Lunch at Canyon General Store', description: 'Refuel after the big hike', type: 'meal' },
      { time: '2:30 PM', title: 'Storm Point Loop', description: '2.5 mi easy walk, Yellowstone Lake shore', type: 'activity' },
      { time: '4:00 PM', title: 'Hayden Valley Golden Hour', description: 'Wildlife drive — bison, bears, elk', icon: '🦌', type: 'wildlife' },
      { time: '6:00 PM', title: 'Final Campfire Dinner', description: 'Pack ALL gear tonight!', type: 'meal' },
      { time: '8:30 PM', title: 'Stargazing', description: 'Dark skies — amazing Milky Way views!', type: 'activity' },
    ],
    highlights: ['Mount Washburn summit (10,219 ft)', 'No second Lamar Valley trip needed!', 'Storm Point Lake walk', 'Dark sky stargazing', 'Final camp night'],
  },
  {
    day: 6,
    date: 'Wed Aug 5',
    title: 'Yellowstone → Grand Teton National Park',
    distance: 'Park driving',
    overnight: 'Grand Teton area',
    overnightType: 'camping',
    color: '#0891b2',
    route: [
      { name: 'Canyon Village', lat: 44.7315, lng: -110.4984 },
      { name: 'West Thumb', lat: 44.4170, lng: -110.8540 },
      { name: 'Grant Village', lat: 44.3922, lng: -110.5657 },
      { name: 'South Entrance', lat: 44.1350, lng: -110.8200 },
      { name: 'Jackson Lake Dam', lat: 43.8660, lng: -110.6590 },
      { name: 'Colter Bay', lat: 43.8520, lng: -110.6670 },
      { name: 'Jenny Lake', lat: 43.7550, lng: -110.7120 },
      { name: 'Jackson', lat: 43.4799, lng: -110.7628 },
    ],
    events: [
      { time: '6:00 AM', title: 'Check Out Canyon Campground', description: 'Pack up camp, load the car', type: 'driving' },
      { time: '6:30 AM', title: 'Drive South Through Yellowstone', description: 'Lake Village, Fishing Bridge to South Entrance', type: 'driving' },
      { time: '8:00 AM', title: 'Enter Grand Teton!', description: 'Exit Yellowstone → Enter Grand Teton National Park', type: 'activity' },
      { time: '8:30 AM', title: 'Jackson Lake Dam Overlook', description: 'First iconic Teton view!', icon: '📸', type: 'photo' },
      { time: '9:00 AM', title: 'Colter Bay Village', description: 'Breakfast + Lakeshore Trail', type: 'meal' },
      { time: '11:00 AM', title: 'Jenny Lake', description: 'Boat shuttle to Hidden Falls & Inspiration Point', type: 'activity' },
      { time: '1:00 PM', title: 'Lunch at Jenny Lake Lodge', description: 'Refuel with a scenic lunch', type: 'meal' },
      { time: '2:30 PM', title: 'Taggart Lake Trail', description: '3.8 mi RT — beautiful lake beneath the Tetons', type: 'activity' },
      { time: '5:00 PM', title: 'Check In Accommodation', description: 'Gros Ventre Campground or Jackson hotel', type: 'overnight' },
      { time: '5:30 PM', title: 'Sunset at Schwabacher Landing', description: 'Iconic Teton reflection photos!', icon: '📸', type: 'photo' },
      { time: '7:30 PM', title: 'Dinner', description: 'Signal Mountain Lodge or Jackson', type: 'meal' },
    ],
    highlights: ['First Teton views!', 'Jenny Lake boat shuttle', 'Taggart Lake hike', 'Schwabacher Landing sunset'],
  },
  {
    day: 7,
    date: 'Thu Aug 6',
    title: 'Grand Teton Full Day + Mormon Row',
    distance: 'Park driving',
    overnight: 'Grand Teton area',
    overnightType: 'camping',
    color: '#7c3aed',
    route: [
      { name: 'Jackson', lat: 43.4799, lng: -110.7628 },
      { name: 'Schwabacher Landing', lat: 43.7470, lng: -110.6450 },
      { name: 'Mormon Row', lat: 43.7333, lng: -110.5833 },
      { name: 'Jenny Lake', lat: 43.7550, lng: -110.7120 },
      { name: 'Jackson', lat: 43.4799, lng: -110.7628 },
    ],
    events: [
      { time: '6:00 AM', title: 'Sunrise at Schwabacher Landing', description: 'Mormon Row (Moulton Barn) — iconic Teton sunrise', icon: '📸', type: 'photo' },
      { time: '8:00 AM', title: 'Breakfast in Jackson', description: 'Town square area café', type: 'meal' },
      { time: '9:30 AM', title: 'String Lake Kayaking', description: 'Or Phelps Lake Overlook hike', type: 'activity' },
      { time: '12:00 PM', title: 'Lunch in Jackson', description: 'Snake River Grill or Mangy Moose', type: 'meal' },
      { time: '2:00 PM', title: 'Moose-Wilson Road', description: 'Scenic drive — look for moose! + Craig Thomas Discovery Center', icon: '🦌', type: 'wildlife' },
      { time: '4:00 PM', title: 'Antelope Flats Road', description: 'Scenic drive with bison and historic ranches', type: 'activity' },
      { time: '5:30 PM', title: 'Sunset at Oxbow Bend', description: 'Classic Teton reflection sunset', icon: '📸', type: 'photo' },
      { time: '7:30 PM', title: 'Dinner in Teton Village', description: 'Mangy Moose or Jackson', type: 'meal' },
    ],
    highlights: ['Mormon Row sunrise', 'Moulton Barn photo', 'Moose spotting', 'Oxbow Bend sunset', 'Antelope Flats'],
  },
  {
    day: 8,
    date: 'Fri Aug 7',
    title: 'Grand Teton → Salt Lake City, UT',
    distance: '~302 mi',
    overnight: 'Salt Lake City, UT',
    overnightType: 'hotel',
    color: '#ea580c',
    route: [
      { name: 'Jackson', lat: 43.4799, lng: -110.7628 },
      { name: 'Salt Lake City', lat: 40.7608, lng: -111.8910 },
      { name: 'Antelope Island', lat: 41.0340, lng: -112.1830 },
      { name: 'Salt Lake City', lat: 40.7608, lng: -111.8910 },
    ],
    events: [
      { time: '7:00 AM', title: 'Breakfast & Pack Up', description: 'Say goodbye to the Tetons', type: 'meal' },
      { time: '8:00 AM', title: 'Depart Grand Teton', description: 'Drive south through Star Valley, ID → Salt Lake City (~302 mi, 5 hrs)', type: 'driving' },
      { time: '10:00 AM', title: 'Quick Charge in Pocatello, ID', description: 'EA station — stretch break', icon: '⚡', type: 'charging' },
      { time: '1:00 PM', title: 'Arrive Salt Lake City', description: 'Charge at EA or Tesla Supercharger downtown', icon: '⚡', type: 'charging' },
      { time: '2:00 PM', title: 'Great Salt Lake Visit', description: 'Antelope Island State Park — drive across causeway, see bison herd, float in the lake (10x saltier than ocean!)', type: 'activity' },
      { time: '4:30 PM', title: 'SLC Highlights', description: 'Temple Square, Utah State Capitol (panoramic city views)', type: 'activity' },
      { time: '6:00 PM', title: 'Early Dinner in SLC', description: 'Red Iguana — famous Mexican, or Station 22 Café', type: 'meal' },
      { time: '7:30 PM', title: 'Downtown SLC Walk', description: 'City Creek Center or stroll downtown', type: 'activity' },
    ],
    highlights: ['Star Valley scenic drive', 'Great Salt Lake float!', 'Antelope Island bison', 'Temple Square', 'Red Iguana dinner'],
  },
  {
    day: 9,
    date: 'Sat Aug 8',
    title: 'Salt Lake City → Boise, ID',
    distance: '~340 mi',
    overnight: 'Boise, ID',
    overnightType: 'hotel',
    color: '#0d9488',
    route: [
      { name: 'Salt Lake City', lat: 40.7608, lng: -111.8910 },
      { name: 'Twin Falls', lat: 42.5620, lng: -114.4600 },
      { name: 'Boise', lat: 43.6150, lng: -116.2023 },
    ],
    events: [
      { time: '7:00 AM', title: 'SLC Morning', description: 'Liberty Park walk or quick revisit to Temple Square', type: 'activity' },
      { time: '8:00 AM', title: 'Depart SLC Northbound', description: 'I-15 north toward Boise (~340 mi, 5 hrs with charge stop)', type: 'driving' },
      { time: '10:30 AM', title: 'Twin Falls Charge Stop', description: 'Visit Shoshone Falls ("Niagara of the West") while charging!', icon: '⚡', type: 'charging' },
      { time: '2:00 PM', title: 'Arrive Boise', description: 'Explore downtown, Boise River Greenbelt', type: 'activity' },
      { time: '5:00 PM', title: 'Charge in Boise', description: 'EA station — top up for tomorrow\'s long drive', icon: '⚡', type: 'charging' },
      { time: 'Evening', title: 'Dinner in Boise', description: 'Fork or Bardenay — local favorites', type: 'meal' },
    ],
    highlights: ['Shoshone Falls', 'Boise River Greenbelt', 'Idaho capital city'],
  },
  {
    day: 10,
    date: 'Sun Aug 9',
    title: 'Boise → Vancouver BC (Return Home!)',
    distance: '~670 mi',
    overnight: 'Home — Vancouver, BC',
    overnightType: 'hotel',
    color: '#4f46e5',
    route: [
      { name: 'Boise', lat: 43.6150, lng: -116.2023 },
      { name: 'Pendleton', lat: 45.6720, lng: -118.7876 },
      { name: 'Tri-Cities', lat: 46.2360, lng: -119.1320 },
      { name: 'Ellensburg', lat: 46.9965, lng: -120.5478 },
      { name: 'Bellingham', lat: 48.7519, lng: -122.4787 },
      { name: 'Vancouver BC', lat: 49.2827, lng: -123.1207 },
    ],
    events: [
      { time: '7:00 AM', title: 'Depart Boise', description: '100% charge — long drive day! (~670 mi, ~14 hrs)', type: 'driving' },
      { time: '9:30 AM', title: 'Charge in Pendleton, OR', description: 'Quick top-up', icon: '⚡', type: 'charging' },
      { time: '12:00 PM', title: 'Lunch + Charge in Tri-Cities', description: 'Richland/Kennewick area', icon: '⚡', type: 'charging' },
      { time: '3:00 PM', title: 'Charge in Ellensburg, WA', description: 'Quick charge before crossing the mountains', icon: '⚡', type: 'charging' },
      { time: '5:00 PM', title: 'Seattle Area', description: 'I-5 North through Seattle', type: 'driving' },
      { time: '7:00 PM', title: 'Charge + Dinner', description: 'Burlington, WA or Bellingham', icon: '⚡', type: 'charging' },
      { time: '9:00 PM', title: 'Cross US-Canada Border', description: 'Peace Arch crossing', type: 'driving' },
      { time: '10:30 PM', title: 'Arrive Home!', description: 'Vancouver, BC — trip complete! 🎉', type: 'overnight' },
    ],
    highlights: ['Longest drive day', 'Shoshone Falls en route (Day 9)', 'Home by 11 PM!'],
  },
];

export const CHARGING_STOPS: ChargingStop[] = [
  { day: 1, location: 'Moses Lake, WA', network: 'Electrify America', speed: '150kW', duration: '30-40 min', coordinates: [47.1302, -119.2782] },
  { day: 2, location: 'Missoula, MT (Walmart)', network: 'Electrify America', speed: '150kW', duration: '75 min', coordinates: [46.8721, -113.9940] },
  { day: 2, location: 'Bozeman, MT', network: 'Rivian Adventure Network', speed: '300kW', duration: '30 min', coordinates: [45.6770, -111.0429] },
  { day: 2, location: 'Gardiner, MT', network: 'Rivian Adventure Network', speed: '300kW', duration: '45 min', coordinates: [45.0383, -110.7049] },
  { day: 3, location: 'Canyon Village, WY', network: 'NPS Free L2', speed: '7kW', duration: 'Overnight', coordinates: [44.7315, -110.4984] },
  { day: 8, location: 'Pocatello, ID', network: 'Electrify America', speed: '150kW', duration: '20 min', coordinates: [42.8620, -112.4450] },
  { day: 8, location: 'Salt Lake City, UT', network: 'EA / Tesla Supercharger', speed: '250kW', duration: '30 min', coordinates: [40.7608, -111.8910] },
  { day: 9, location: 'Twin Falls, ID', network: 'Electrify America', speed: '150kW', duration: '30 min', coordinates: [42.5620, -114.4600] },
  { day: 9, location: 'Boise, ID', network: 'Electrify America', speed: '150kW', duration: '30 min', coordinates: [43.6150, -116.2023] },
  { day: 10, location: 'Pendleton, OR', network: 'Electrify America', speed: '150kW', duration: '20 min', coordinates: [45.6720, -118.7876] },
  { day: 10, location: 'Tri-Cities, WA', network: 'Electrify America', speed: '150kW', duration: '30 min', coordinates: [46.2360, -119.1320] },
  { day: 10, location: 'Ellensburg, WA', network: 'Electrify America', speed: '150kW', duration: '20 min', coordinates: [46.9965, -120.5478] },
  { day: 10, location: 'Burlington/Bellingham, WA', network: 'EA / Tesla', speed: '250kW', duration: '25 min', coordinates: [48.7519, -122.4787] },
];

export const COSTCO_ITEMS: CostcoItem[] = [
  // Frozen Items
  { name: "Red's Egg'Wich (Turkey Sausage)", category: 'frozen', description: 'Microwaveable breakfast sandwiches, cook on camp stove', icon: '🥪' },
  { name: 'Kirkland Breakfast Burritos', category: 'frozen', description: 'Chicken sausage & egg — heat on skillet', icon: '🌯' },
  { name: 'Jimmy Dean Breakfast Bowls', category: 'frozen', description: 'Eggs, potatoes, meat — heat on camp stove', icon: '🥣' },
  { name: 'Kirkland Frozen Waffles', category: 'frozen', description: 'Toast on camp stove griddle', icon: '🧇' },
  { name: 'Eggo Frozen Pancakes', category: 'frozen', description: 'Quick and easy for kids', icon: '🥞' },
  { name: 'Kirkland Frozen Hash Browns', category: 'frozen', description: 'Crispy on skillet', icon: '🥔' },
  { name: 'Kirkland Frozen Mixed Berries', category: 'frozen', description: 'For oatmeal/yogurt topping', icon: '🫐' },
  // Canned Items
  { name: 'Kirkland Canned Beans', category: 'canned', description: 'Breakfast burritos', icon: '🫘' },
  { name: 'Costco Canned Fruit', category: 'canned', description: 'Peaches, mandarin oranges', icon: '🍑' },
  { name: 'Kirkland Almond Butter Packets', category: 'canned', description: 'With bagels', icon: '🥜' },
  { name: 'Kirkland Maple Syrup', category: 'canned', description: 'For pancakes/waffles', icon: '🍯' },
  { name: 'Kirkland Pre-Cooked Bacon', category: 'canned', description: 'Microwaveable — no mess!', icon: '🥓' },
  { name: 'Costco Cream Cheese', category: 'canned', description: 'With bagels', icon: '🧀' },
  // Dry Goods
  { name: 'Kirkland Granola', category: 'dry', description: 'With milk or yogurt', icon: '🥣' },
  { name: 'Kirkland Coffee (House Blend)', category: 'dry', description: 'French press', icon: '☕' },
  { name: 'Kirkland Tortillas', category: 'dry', description: 'Breakfast wraps', icon: '🌯' },
  { name: 'Costco Eggs (2-dozen)', category: 'dry', description: 'Scrambled on camp stove', icon: '🥚' },
];

export const TRIP_STATS = {
  totalDistance: '~3,500 km (~2,175 mi)',
  totalDays: 10,
  campingNights: 3,
  hotelNights: 6,
  homeNight: 1,
  totalChargingStops: 13,
  vehicle: '2026 Hyundai Ioniq 9 Calligraphy AWD',
  range: '311 mi EPA',
  battery: '110.3 kWh (800V)',
  estimatedChargingCost: '~$120-150',
  estimatedLodging: '~$1,200-1,800',
  estimatedFood: '~$800-1,000',
  estimatedTotal: '~$2,500-3,500',
};
