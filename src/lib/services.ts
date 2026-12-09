export interface ServiceInfo {
  slug: string;
  title: string;
  seoDescription: string;
  intro: string;
  bulletPoints: string[];
  tips: string[];
}

export const SERVICE_PAGES: ServiceInfo[] = [
  {
    "slug": "dfw-airport",
    "title": "DFW Airport Chauffeur Transportation",
    "seoDescription": "Airport pickup or departure at Dallas Fort Worth International Airport with terminal details confirmed in advance.",
    "intro": "DFW has multiple terminals. A useful quote includes your exact date, airline, flight number, arrival or departure terminal if known, passenger count and total bags.",
    "bulletPoints": [
      "Share your flight number and any connecting-flight details",
      "Tell us whether you prefer terminal pickup or an agreed meeting point",
      "Allow extra planning time for larger parties and mobility needs"
    ],
    "tips": [
      "Confirm your terminal and meeting instructions in writing",
      "Ask how flight delays, waiting and parking fees are handled",
      "Choose a vehicle based on travelers and luggage, not seat count alone"
    ]
  },
  {
    "slug": "love-field",
    "title": "Dallas Love Field Car Service",
    "seoDescription": "Prearranged chauffeur requests for Dallas Love Field (DAL).",
    "intro": "Dallas Love Field airport trips benefit from precise pickup instructions and a clear flight itinerary. The correct meeting location and waiting arrangements should be confirmed before your travel date.",
    "bulletPoints": [
      "Include airline, flight number and arrival or departure time",
      "Provide the full destination address in Dallas or beyond",
      "Mention checked baggage and any special seating requirements"
    ],
    "tips": [
      "Confirm where your chauffeur will meet you",
      "Ask about late flight changes and waiting policies",
      "Arrange child seats in advance if needed"
    ]
  },
  {
    "slug": "corporate",
    "title": "Corporate Chauffeur Transportation",
    "seoDescription": "Plan executive meetings, client visits and multi-stop corporate transfers around Dallas–Fort Worth.",
    "intro": "Corporate transportation works best with a written pickup schedule, passenger contacts and a coordinator who can approve changes. Tell us if you need several transfers or an hourly itinerary.",
    "bulletPoints": [
      "List each meeting address and planned start time",
      "Share the number of travelers and expected luggage",
      "Request a single vehicle or group options as appropriate"
    ],
    "tips": [
      "Build in realistic time for peak-hour traffic",
      "Confirm tolls, parking and overtime terms",
      "Keep dispatch informed of itinerary changes"
    ]
  },
  {
    "slug": "black-car",
    "title": "Executive Black Car Service",
    "seoDescription": "Request an executive sedan or premium black SUV for business and personal travel.",
    "intro": "Choose an executive black car based on how many people travel, luggage size, and the kind of itinerary you need. Vehicle models and amenities must be confirmed rather than assumed.",
    "bulletPoints": [
      "Select sedan or SUV vehicle preference",
      "Provide pickup and destination details",
      "Explain any meet-and-greet or waiting requests"
    ],
    "tips": [
      "Ask for a written vehicle description",
      "Confirm the final quote and cancellation terms",
      "Let us know about large baggage or multiple passengers"
    ]
  },
  {
    "slug": "hourly",
    "title": "Hourly Chauffeur Service",
    "seoDescription": "Reserve chauffeur time for flexible schedules and journeys with multiple stops.",
    "intro": "An hourly charter can suit business meetings, dining or a custom city itinerary. Because minimums and included miles vary, request a detailed quote for the full service window.",
    "bulletPoints": [
      "Enter the expected number of hours",
      "List stops in the order you expect to visit them",
      "Provide a return destination and likely finish time"
    ],
    "tips": [
      "Ask about the hourly minimum",
      "Confirm overtime, mileage and waiting terms",
      "Plan for parking and traffic near venues"
    ]
  },
  {
    "slug": "wedding",
    "title": "Wedding Limousine and SUV Requests",
    "seoDescription": "Coordinate wedding-party and guest transportation with a clear event timetable.",
    "intro": "Wedding transportation needs more than a pickup address. Give the number of passengers at each transfer, ceremony and reception venues, photography timing and any return trips.",
    "bulletPoints": [
      "Provide each event address and starting time",
      "Identify a day-of contact for the chauffeur",
      "Request suitable vehicles for the couple or guest groups"
    ],
    "tips": [
      "Confirm passenger counts per leg",
      "Add timing buffers between ceremony and reception",
      "Ask about decorations and special requests in advance"
    ]
  },
  {
    "slug": "concerts",
    "title": "Concert and Sporting Event Transportation",
    "seoDescription": "Plan event rides for Dallas and Fort Worth venues with realistic pickup arrangements.",
    "intro": "Concerts and games may involve restricted roads, traffic and designated post-event pickup points. Your request should include the venue, event time and a clear return plan.",
    "bulletPoints": [
      "State the event venue and start time",
      "Provide your preferred arrival and return windows",
      "Tell us if your party wants multiple pickup points"
    ],
    "tips": [
      "Confirm venue-specific rideshare or chauffeur rules",
      "Agree on post-event communication in advance",
      "Allow extra time for traffic after major events"
    ]
  },
  {
    "slug": "vip",
    "title": "VIP and Special Occasion Transportation",
    "seoDescription": "Explore premium vehicle requests for celebrations, private appearances and special outings.",
    "intro": "Luxury and specialty models may be requested for eligible itineraries, but availability, capacity and permitted use depend on the vehicle and operator.",
    "bulletPoints": [
      "Describe your occasion and route",
      "Request a preferred make or model",
      "Share event access restrictions and any special timing"
    ],
    "tips": [
      "Confirm the exact model and permitted use",
      "Ask about vehicle appearance and image references",
      "Review written charges before accepting an offer"
    ]
  },
  {
    "slug": "private-aviation",
    "title": "Private Aviation and FBO Transfers",
    "seoDescription": "Arrange ground transportation for private aviation terminals across DFW.",
    "intro": "FBO transfers require the actual terminal or facility address, not just an airport code. Airport access and curbside meeting instructions depend on the specific facility.",
    "bulletPoints": [
      "Provide the FBO name and street address",
      "Share expected arrival or departure timing",
      "Identify a ground-side passenger contact"
    ],
    "tips": [
      "Confirm any access permissions and meeting zone",
      "Mention luggage or equipment needs",
      "Keep dispatch informed of schedule changes"
    ]
  },
  {
    "slug": "group-transport",
    "title": "Group Transportation and Event Shuttles",
    "seoDescription": "Request Sprinter vans and larger group transport for conferences, events and airport arrivals.",
    "intro": "Group journeys need advance planning around seating layout, baggage, timed stops and venue vehicle access. Ask for a tailored proposal for the full itinerary.",
    "bulletPoints": [
      "Provide the total number of passengers",
      "List all locations and any return legs",
      "Explain baggage, mobility and child-seat needs"
    ],
    "tips": [
      "Confirm vehicle capacity and configuration",
      "Plan a group contact or coordinator",
      "Request written terms for multiple vehicles"
    ]
  },
  {
    "slug": "sprinter-motorcoach",
    "title": "Sprinter Van and 55-Passenger Motorcoach Requests",
    "seoDescription": "Explore chauffeured Sprinter and motorcoach options for larger traveling parties.",
    "intro": "A Sprinter or motorcoach inquiry should include headcount, baggage, desired seating layout and every planned pickup and drop-off. The precise vehicle and capacity are subject to confirmation.",
    "bulletPoints": [
      "Tell us your passenger count and large-bag count",
      "Share exact stops and time windows",
      "Mention any accessibility or equipment requirements"
    ],
    "tips": [
      "Confirm the provider's available configuration",
      "Check luggage capacity separately from seats",
      "Arrange venue access and waiting requirements ahead of time"
    ]
  }
];

export function getServiceBySlug(slug: string): ServiceInfo | undefined {
  return SERVICE_PAGES.find(service => service.slug === slug.toLowerCase());
}
