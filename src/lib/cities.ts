export interface CityInfo {
  slug: string;
  name: string;
  county: string;
  dfwMinutes?: number;
  loveFieldMinutes?: number;
  intro: string;
  highlights: string[];
  occasions: string[];
}

export const CITIES: CityInfo[] = [
  {
    slug: 'rockwall',
    name: 'Rockwall',
    county: 'Rockwall County',
    dfwMinutes: 45,
    loveFieldMinutes: 40,
    intro:
      "From the shores of Lake Ray Hubbard to The Harbor's waterfront dining, Rockwall deserves transportation as refined as the city itself. Arslan Edwan Limousine provides white-glove chauffeured service throughout Rockwall — airport transfers, elegant date nights, and corporate travel with convenient planning.",
    highlights: ['The Harbor at Rockwall', 'Lake Ray Hubbard', 'Historic Downtown Square', 'Rockwall Golf & Athletic Club'],
    occasions: ['DFW & Love Field airport transfers', 'Waterfront dinners at The Harbor', 'Corporate travel to Downtown Dallas', 'Weddings & anniversaries'],
  },
  {
    slug: 'heath',
    name: 'Heath',
    county: 'Rockwall County',
    dfwMinutes: 50,
    loveFieldMinutes: 45,
    intro:
      "Heath's lakeside estates and quiet elegance call for a car service that matches the neighborhood. Arslan Edwan Limousine serves Heath with discreet, professional chauffeurs — whether you're heading to a morning flight at DFW, an evening at the yacht club, or a business day in the city.",
    highlights: ['Rush Creek Yacht Club', 'Buffalo Creek Golf Club', 'Lake Ray Hubbard shoreline', 'Terry Park'],
    occasions: ['Early-morning airport departures', 'Yacht & country club events', 'Executive travel to Dallas', 'Special evenings out'],
  },
  {
    slug: 'fate',
    name: 'Fate',
    county: 'Rockwall County',
    dfwMinutes: 45,
    loveFieldMinutes: 42,
    intro:
      "One of the fastest-growing communities in North Texas, Fate is home to families and professionals who value their time. Arslan Edwan Limousine brings luxury transportation inquiries to Fate — airport rides, comfortable corporate travel, and unforgettable nights out.",
    highlights: ['Woodcreek community', 'Downtown Fate', 'I-30 corridor access', 'Lake Ray Hubbard nearby'],
    occasions: ['DFW & Love Field transfers', 'Date nights in Dallas', 'Prom & graduation celebrations', 'Group outings in our Sprinters'],
  },
  {
    slug: 'rowlett',
    name: 'Rowlett',
    county: 'Dallas County',
    dfwMinutes: 40,
    loveFieldMinutes: 35,
    intro:
      "Set on the shores of Lake Ray Hubbard, Rowlett blends lakeside living with easy access to Dallas. Arslan Edwan Limousine offers Rowlett residents seamless chauffeured service — from stress-free airport transfers to hourly charters for weddings, celebrations, and corporate events.",
    highlights: ['Sapphire Bay (Lake Ray Hubbard)', 'Downtown Rowlett', 'Waterview Golf Club', 'Paddle Point Park'],
    occasions: ['Airport transfers on your schedule', 'Lakeside wedding transportation', 'Concerts & events in Dallas', 'Corporate roadshows'],
  },
  {
    slug: 'wylie',
    name: 'Wylie',
    county: 'Collin County',
    dfwMinutes: 45,
    loveFieldMinutes: 40,
    intro:
      '"Wide Awake Wylie" has grown into one of Collin County\'s most vibrant communities — and Arslan Edwan Limousine keeps it moving in style. Enjoy polished chauffeured service for airport runs, historic downtown evenings, and every milestone worth celebrating.',
    highlights: ['Historic Ballard Avenue downtown', 'Lake Lavon & Lake Ray Hubbard', 'Olde City Park', 'Woodbridge Golf Club'],
    occasions: ['DFW & Love Field airport service', 'Downtown date nights', 'Quinceañeras, proms & weddings', 'Wine tours & group charters'],
  },
  {
    slug: 'parker',
    name: 'Parker',
    county: 'Collin County',
    dfwMinutes: 40,
    loveFieldMinutes: 35,
    intro:
      "Home of the legendary Southfork Ranch, Parker is a city of sprawling estates and quiet luxury. Arslan Edwan Limousine complements that lifestyle with discreet, immaculate chauffeured transportation — for executives, families, and special events across the Metroplex.",
    highlights: ['Southfork Ranch', 'Estate & equestrian properties', 'Corson Farms', 'Minutes from Plano & Allen'],
    occasions: ['Executive airport transfers', 'Events at Southfork Ranch', 'Fine dining in Plano & Dallas', 'Family celebrations'],
  },
  {
    slug: 'lucas',
    name: 'Lucas',
    county: 'Collin County',
    dfwMinutes: 42,
    loveFieldMinutes: 38,
    intro:
      "Lucas offers countryside serenity just minutes from the heart of Collin County — and its residents expect service that respects both their time and their privacy. Arslan Edwan Limousine delivers chauffeured rides from your doorstep to anywhere in DFW and beyond.",
    highlights: ['Country estates & acreage living', 'Lake Lavon shoreline', 'Brockdale Park', 'Minutes from Allen & McKinney'],
    occasions: ['Private airport transfers', 'Business travel to Dallas & Frisco', 'Weddings & anniversaries', 'Nights out in McKinney & Plano'],
  },
  {
    slug: 'allen',
    name: 'Allen',
    county: 'Collin County',
    dfwMinutes: 35,
    loveFieldMinutes: 32,
    intro:
      "From Watters Creek to the Allen Event Center, Allen is one of DFW's most dynamic cities. Arslan Edwan Limousine serves Allen with premium chauffeured transportation — reliable airport transfers, executive black car service, and luxury group travel in our Sprinter fleet.",
    highlights: ['Watters Creek at Montgomery Farm', 'Allen Event Center', 'The Village at Allen', 'Courses at Watters Creek'],
    occasions: ['DFW & Love Field transfers', 'Concerts & games at Allen Event Center', 'Corporate & convention travel', 'Shopping & dining excursions'],
  },
  {
    slug: 'prosper',
    name: 'Prosper',
    county: 'Collin County',
    dfwMinutes: 40,
    loveFieldMinutes: 38,
    intro:
      "Prosper's name says it all — an upscale, fast-rising community at the northern edge of the Metroplex. Arslan Edwan Limousine matches that standard with first-class chauffeured service: airport transfers, executive travel, and elegant transportation for life's biggest occasions.",
    highlights: ['Downtown Prosper', 'Frontier Park', 'Gates of Prosper', 'Minutes from PGA Frisco & The Star'],
    occasions: ['Airport transfers to DFW & Love Field', 'Golf outings at PGA Frisco', 'Executive travel to Legacy West', 'Weddings & galas'],
  },
,
  {
  "slug": "dallas",
  "name": "Dallas",
  "county": "Dallas County",
  "intro": "For downtown meetings, airport arrivals, and evenings at the Arts District, request chauffeured transportation with pickup and vehicle details tailored to your Dallas itinerary.",
  "highlights": [
    "Dallas Arts District",
    "Downtown Dallas",
    "American Airlines Center",
    "Uptown Dallas"
  ],
  "occasions": [
    "DFW or Love Field airport transfers",
    "Corporate meeting transportation",
    "Concert and sporting event rides",
    "Wedding and special occasion charters"
  ]
},
  {
  "slug": "fort-worth",
  "name": "Fort Worth",
  "county": "Tarrant County",
  "intro": "Travel planning in Fort Worth often spans Downtown, the Stockyards and the Cultural District. Request an itinerary-based quote for an executive sedan, SUV, Sprinter or group vehicle.",
  "highlights": [
    "Sundance Square",
    "Fort Worth Stockyards",
    "Dickies Arena",
    "Cultural District"
  ],
  "occasions": [
    "DFW airport transfers",
    "Stockyards events",
    "Dickies Arena pickups",
    "Corporate and wedding transportation"
  ]
},
  {
  "slug": "plano",
  "name": "Plano",
  "county": "Collin County",
  "intro": "Plano business districts and residential neighborhoods have varied pickup needs. Share flight information, meeting addresses and baggage counts to plan your chauffeured service.",
  "highlights": [
    "Legacy West",
    "The Shops at Legacy",
    "Downtown Plano",
    "Oak Point Park"
  ],
  "occasions": [
    "Corporate transportation",
    "Early airport departures",
    "Hourly executive service",
    "Family and group outings"
  ]
},
  {
  "slug": "frisco",
  "name": "Frisco",
  "county": "Collin County",
  "intro": "For events around The Star, PGA Frisco and other Frisco destinations, plan vehicle size, pickup timing and post-event meeting points in advance.",
  "highlights": [
    "The Star",
    "PGA Frisco",
    "Toyota Stadium",
    "Frisco Square"
  ],
  "occasions": [
    "Airport transfers",
    "Sporting event transport",
    "Business meetings and conferences",
    "Sprinter and group travel"
  ]
},
  {
  "slug": "irving",
  "name": "Irving",
  "county": "Dallas County",
  "intro": "Irving and Las Colinas offer connections to offices, hotels and DFW Airport. Confirm the precise hotel, office or airport terminal for a practical quote.",
  "highlights": [
    "Las Colinas",
    "Toyota Music Factory",
    "Irving Convention Center",
    "DFW Airport corridor"
  ],
  "occasions": [
    "Corporate shuttle requests",
    "Airport pickup and drop-off",
    "Conference transportation",
    "Evening event charters"
  ]
},
  {
  "slug": "arlington",
  "name": "Arlington",
  "county": "Tarrant County",
  "intro": "Arlington event transportation requires attention to traffic controls and designated meeting zones. Share event details and your planned return schedule when requesting a vehicle.",
  "highlights": [
    "AT&T Stadium",
    "Globe Life Field",
    "Texas Live!",
    "Entertainment District"
  ],
  "occasions": [
    "Sports and concert trips",
    "Event pickup planning",
    "Airport transfers",
    "Group transportation requests"
  ]
},
  {
  "slug": "grapevine",
  "name": "Grapevine",
  "county": "Tarrant County",
  "intro": "Whether you are arranging an airport transfer or a group visit to historic Grapevine, clear pickup details and luggage requirements help match the requested vehicle.",
  "highlights": [
    "Historic Main Street",
    "Grapevine Mills",
    "Grapevine Lake",
    "DFW Airport nearby"
  ],
  "occasions": [
    "DFW airport transfers",
    "Hotel transportation",
    "Group outings",
    "Special occasion charters"
  ]
},
  {
  "slug": "southlake",
  "name": "Southlake",
  "county": "Tarrant County",
  "intro": "For Southlake airport departures, family events and corporate appointments, request a written itinerary-based quotation and confirm the vehicle configuration in advance.",
  "highlights": [
    "Southlake Town Square",
    "Southlake Boulevard",
    "Grapevine Lake nearby",
    "DFW Airport corridor"
  ],
  "occasions": [
    "Family airport trips",
    "Executive black SUV requests",
    "Weddings and celebrations",
    "Hourly chauffeur inquiries"
  ]
},
  {
  "slug": "mckinney",
  "name": "McKinney",
  "county": "Collin County",
  "intro": "McKinney pickups may include residential neighborhoods, office visits and Historic Downtown. Allow for the full route to the airport or Dallas destinations when arranging transportation.",
  "highlights": [
    "Historic Downtown McKinney",
    "Collin County Courthouse Square",
    "Adriatica Village",
    "Towne Lake"
  ],
  "occasions": [
    "DFW and Love Field transfers",
    "Corporate transportation",
    "Special events",
    "Luxury sedan and SUV inquiries"
  ]
},
  {
  "slug": "richardson",
  "name": "Richardson",
  "county": "Dallas County",
  "intro": "Richardson's offices, neighborhoods and CityLine area are common starting points for meetings, airports and events. Provide accurate locations and your schedule for a tailored quote.",
  "highlights": [
    "CityLine",
    "Telecom Corridor",
    "UT Dallas area",
    "Breckinridge Park"
  ],
  "occasions": [
    "Executive transfers",
    "Business meeting transportation",
    "Airport departures",
    "Group transport inquiries"
  ]
}
];

export function getCityBySlug(slug: string): CityInfo | undefined {
  return CITIES.find((c) => c.slug === slug.toLowerCase());
}
