import photoData from './photos.json';

export interface Photo {
  id: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  src: string;
  srcSet: string;
  avifSrcSet?: string;
  position?: string;
}

export const photos = photoData as Photo[];
export const property = {
  name: 'The Nordic Nest',
  location: 'Basye, Virginia · Shenandoah Valley',
  bookingUrl: 'https://www.airbnb.com/rooms/1680455604549877304',
  parking: 'Two-car garage with EV charging',
  fireplaceNote: 'A floor-to-ceiling stone wood-burning fireplace anchors the living room. Follow the host’s instructions for use.',
  facts: [
    { value: '14', label: 'guests' },
    { value: '4', label: 'bedrooms' },
    { value: '8', label: 'beds' },
    { value: '3.5', label: 'bathrooms' },
  ],
  checkIn: 'After 3:00 PM',
  checkOut: 'Before 11:00 AM',
};

export const links = { lakeLaura: 'https://bryceresort.com/summer/lake-laura' };
export const familyStay = {
  hero: 'Bring your favorite people. Four bedrooms, a separate apartment, your own theater, and a private hot tub — with room for up to 14.',
  introduction: 'Welcome to The Nordic Nest: 4,100 square feet across three spacious levels in the Bryce Resort area of Basye, Virginia. Four bedrooms, 3.5 bathrooms, and room for up to 14 guests make it a place for big family gatherings, friends’ weekends, and a little mountain downtime.',
  everyday: 'Gather beneath cathedral ceilings beside the stone fireplace, cook together in the stocked chef’s kitchen, or settle into the library with a good book. Downstairs, find pool, ping-pong, Skeeball, Ms. Pac-Man, and a dedicated theater. A separate apartment gives your group another living room and a quiet place to retreat.',
  bedrooms: 'A king suite, two queen bedrooms, and a three-twin room.\nPlus a loft and a library sleeper for your group of up to 14.',
} as const;
export const patio = {
  status: 'FRESH AIR. A LITTLE MORE PLAY. A LONGER EXHALE.',
  title: 'Your evening starts outside.',
  description: 'Let the day wind down with a soak in the private hot tub, a meal on the deck, or a little time around the front-yard fire pit.',
  amenities: [
    { id: 'hot-tub', name: 'Private hot tub', text: 'A soak off the lower deck after a day on the mountain.' },
    { id: 'deck', name: 'Dinner among the trees', text: 'A BBQ, outdoor seating, a lounger, and a bistro table for fresh-air meals.' },
    { id: 'fire-pit', name: 'Gather around the fire', text: 'A front-yard fire pit and a level lawn for a little friendly cornhole.' },
  ],
} as const;
export const navigation = [
  { label: 'The home', href: '#the-home' },
  { label: 'Patio evenings', href: '#patio' },
  { label: 'Lake days', href: '#lake-laura' },
  { label: 'Adventure', href: '#adventure' },
  { label: 'Explore nearby', href: '#explore' },
];
export const comforts = [
  { icon: 'coffee', title: 'Your morning, made', text: 'Three coffee areas, four coffee machines, and an espresso machine. Find your favorite cup and take it slow.' },
  { icon: 'trees', title: 'A little room to breathe', text: 'A private hot tub, a deck with a BBQ and outdoor seating, a fire pit, and a level lawn for yard games.' },
  { icon: 'games', title: 'One more game. One more movie.', text: 'Pool, ping-pong, Skeeball, Ms. Pac-Man, electronic darts, and retro Sega Genesis. Then settle into the dedicated theater.' },
  { icon: 'home', title: 'Together, with room to spread out', text: 'Three levels, a separate apartment with its own entrance, a library with a piano, and a dining table that expands to seat 12.' },
] as const;
export const bedrooms = [
  { id: 'bedroom-1', name: 'The primary suite', bed: '1 king bed', note: 'Main level · Ensuite with jetted tub' },
  { id: 'bedroom-2', name: 'The bunk room', bed: '3 single beds', note: 'Upper level · Shared full bath' },
  { id: 'bedroom-3', name: 'The upstairs retreat', bed: '1 queen bed', note: 'Upper level · Travel crib available' },
  { id: 'bedroom-4', name: 'The apartment bedroom', bed: '1 queen bed', note: 'Lower level · Separate living area & entrance' },
];

export const activities = [
  { id: 'ski', icon: 'snow', season: 'WINTER DAYS', title: 'Find your mountain legs.', text: 'Ski and snowboard at Bryce Resort, whether you’re finding your first turns or heading back for another run. Then come home to a cozy evening.', linkLabel: 'Skiing at Bryce', url: 'https://bryceresort.com/winter/ski-and-snowboard' },
  { id: 'bike', icon: 'bike', season: 'TRAIL SEASON', title: 'A few more laps. Always.', text: 'Head to Bryce Bike Park for lift-served downhill trails and a day of finding your flow. Explore rentals and lessons through the resort.', linkLabel: 'Explore the bike park', url: 'https://bryceresort.com/summer/bike-park' },
  { id: 'golf', icon: 'golf', season: 'FAIRWAY MORNINGS', title: 'Take the scenic round.', text: 'Tree-lined fairways, mountain scenery, and 18 holes at Bryce. Make a tee time, take your time, and enjoy a different kind of green.', linkLabel: 'Golf at Bryce', url: 'https://bryceresort.com/summer/golf-course' },
] as const;

export const recommendations = [
  { category: 'PIZZA & A PINT', name: 'Pale Fire Brewing', location: 'Basye', text: 'A local stop for a relaxed meal and a beer after a day outside.', url: 'https://www.palefirebrewing.com/basye/', label: 'Visit Pale Fire' },
  { category: 'A DIFFERENT KIND OF ADVENTURE', name: 'Shenandoah Caverns', location: 'Quicksburg', text: 'Head underground for a guided cave tour and a closer look at the Valley’s remarkable formations.', url: 'https://shenandoahcaverns.com/tickets-and-tours/', label: 'Plan a cavern visit' },
  { category: 'SIP & SLOW DOWN', name: 'Cave Ridge Vineyard', location: 'Mount Jackson', text: 'Taste local wines and settle in for a relaxed afternoon in the Shenandoah Valley.', url: 'https://www.caveridge.com/visitus', label: 'Visit the vineyard' },
  { category: 'AN EVENING OUT', name: 'Music in Orkney Springs', location: 'Shrine Mont', text: 'Make a night of an outdoor concert at the Shenandoah Valley Music Festival’s historic mountain venue.', url: 'https://musicfest.org/about/venue/', label: 'Explore the festival' },
];

export const faqs = [
  { question: 'How many people can stay?', answer: 'The Nordic Nest welcomes up to 14 guests. Airbnb lists 4 bedrooms, 8 beds, and 3.5 bathrooms. There is a main-level king suite, an upstairs three-twin room and queen room, and a queen bedroom in the separate lower-level apartment. The loft has a double and single bed, and the library has a queen sleeper sofa. Review the detailed arrangements on Airbnb for your group.' },
  { question: 'What is included in the separate apartment?', answer: 'The apartment is part of your whole-home stay. It has a queen bedroom, living room, bathroom with walk-in shower, TV, electric fireplace, microwave, toaster oven, small refrigerator, coffee bar, and its own exterior entrance.' },
  { question: 'How do we check availability and book?', answer: 'All bookings are made through Airbnb. Use any “Check availability on Airbnb” button for live dates, the full price, house rules, and the cancellation policy for your reservation.' },
  { question: 'What are the check-in and checkout times?', answer: `Check-in is ${property.checkIn.toLowerCase()} and checkout is ${property.checkOut.toLowerCase()}. Self check-in is available with a smart lock. Arrival details are shared through your reservation.` },
  { question: 'What is there to do at the house?', answer: 'Enjoy the private hot tub, front-yard fire pit, deck with BBQ, game room, dedicated theater, library, piano, and board games. The game room includes pool, ping-pong, Skeeball, Ms. Pac-Man, electronic darts, and a retro Sega Genesis console.' },
  { question: 'Can we bring children or pets?', answer: 'The listing welcomes pets; review the current pet rules and any fees on Airbnb before booking. Family amenities include a travel crib, high chair, children’s dinnerware, books, toys, and board games. Check the sleeping arrangements and stairs for your family’s needs.' },
  { question: 'Is there an EV charger?', answer: 'Yes. The home has an oversized two-car garage with an EV charger, plus free parking on the property. Confirm charger compatibility with the host through Airbnb.' },
  { question: 'Are resort activities and lake access included?', answer: 'Resort activities, lift tickets, tee times, lake access, and equipment rentals are separate offerings unless your reservation states otherwise. Check Bryce Resort for current access, seasonal availability, prices, and reservations.' },
  { question: 'What is the Lake Laura walk like?', answer: 'The loop is approximately 2.5 miles with wooded stretches and lake views. The resort describes it as easy to moderate, with uneven natural terrain, and not wheelchair accessible. Check conditions before setting out.' },
  { question: 'What about Wi-Fi, laundry, and security cameras?', answer: 'The home has Wi-Fi, a dedicated workspace, air conditioning, and a washer and dryer. The listing discloses exterior Ring cameras at the front door, garage door, and lower-level apartment entry. See Airbnb for the complete amenities, safety information, and house rules.' },
];
export const soundtrack = {
  autoplay: true,
  title: 'Twilight at the Nest',
  description: 'A quiet lakeside soundtrack',
  src: './audio/twilight-at-the-nest.mp3',
  credit: 'Original instrumental generated with ElevenLabs Music v2; shared from the Basecamp site',
} as const;
