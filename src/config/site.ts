/**
 * FlyRus: every word, link and contact detail on the site lives here.
 *
 * TO GO LIVE, replace the values marked PLACEHOLDER, then set the matching
 * `isPlaceholder` to false. The "Placeholder" tag on the page disappears by
 * itself. A social network with an empty `url` shows as an inactive icon.
 */

export type SectionId =
  | "home"
  | "destinations"
  | "northern-lights"
  | "services"
  | "tours"
  | "flights"
  | "forex"
  | "study"
  | "careers"
  | "gallery"
  | "contact";

/** A link to a homepage section today, or to an inner page later ("/tours"). */
export type Href = `#${SectionId}` | `/${string}`;

export interface NavLink {
  label: string;
  href: Href;
}

export interface ContactChannel {
  /** Button text */
  label: string;
  /** What visitors see written out */
  display: string;
  /** What the link uses */
  value: string;
  isPlaceholder: boolean;
}

export type SocialNetwork = "instagram" | "facebook" | "youtube" | "telegram";

export interface SocialLink {
  network: SocialNetwork;
  label: string;
  /** Leave empty until the profile exists */
  url: string;
}

export interface Offer {
  title: string;
  text: string;
}

interface AirportStop {
  /** Large letters on the boarding pass, such as an airport code */
  code: string;
  place: string;
}

export interface FlightRoute extends Offer {
  from: AirportStop;
  to: AirportStop;
}

export const site = {
  name: "FlyRus",
  /** PLACEHOLDER: set NEXT_PUBLIC_SITE_URL in the hosting settings to the real domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  tagline: "Explore Russia. Experience More.",
  priceNote: "Price on enquiry",
  placeholderTag: "Placeholder",

  seo: {
    title: "FlyRus | Russia tours, flights, forex and MBBS admissions",
    description:
      "FlyRus helps you travel to Russia: tour packages, Northern Lights trips in Murmansk, domestic and international flights, currency exchange, bank transfers and MBBS admissions guidance.",
  },

  contact: {
    whatsapp: {
      label: "Message us on WhatsApp",
      display: "+00 00000 00000", // PLACEHOLDER
      value: "000000000000", // PLACEHOLDER: country code and number, digits only
      isPlaceholder: true,
    } satisfies ContactChannel as ContactChannel,
    email: {
      label: "Send us an email",
      display: "hello@example.com", // PLACEHOLDER
      value: "hello@example.com", // PLACEHOLDER
      isPlaceholder: true,
    } satisfies ContactChannel as ContactChannel,
    /** Text that is already typed when WhatsApp or email opens */
    prefilledMessage:
      "Hello FlyRus, I would like to know more about travelling to Russia.",
    emailSubject: "Enquiry from the FlyRus website",
  },

  social: [
    { network: "instagram", label: "Instagram", url: "" }, // PLACEHOLDER
    { network: "facebook", label: "Facebook", url: "" }, // PLACEHOLDER
    { network: "youtube", label: "YouTube", url: "" }, // PLACEHOLDER
    { network: "telegram", label: "Telegram", url: "" }, // PLACEHOLDER
  ] satisfies SocialLink[] as SocialLink[],

  nav: [
    { label: "Home", href: "#home" },
    { label: "Tours & Packages", href: "#tours" },
    { label: "Flight Booking", href: "#flights" },
    { label: "Forex", href: "#forex" },
    { label: "Study in Russia", href: "#study" },
    { label: "Careers", href: "#careers" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavLink[] as NavLink[],

  labels: {
    skipToContent: "Skip to content",
    homeLink: "FlyRus, back to the top",
    mainNav: "Main",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    pauseVideo: "Pause background video",
    playVideo: "Play background video",
    playVideoShort: "Play video",
    previousCard: "Previous card",
    nextCard: "Next card",
    footerNav: "Footer",
    socialPending: "link coming soon",
  },

  hero: {
    title: "Your Gateway to Russia",
    text: "From unforgettable journeys to educational opportunities, international travel and financial services, FlyRus makes your Russia journey simpler.",
    primary: { label: "Explore Our Services", href: "#services" },
    secondary: { label: "Plan Your Trip", href: "#contact" },
  },

  destinations: {
    title: "Start with three cities",
    text: "The capital, the old imperial seat and the Arctic north. Visit one, or link all three in a single trip.",
    linkLabel: "Plan a trip to",
    cities: {
      moscow: {
        name: "Moscow",
        text: "Red Square, the Kremlin and evenings along the Moskva River.",
      },
      petersburg: {
        name: "Saint Petersburg",
        text: "The Hermitage, the canals and drawbridges that open at night.",
      },
      murmansk: {
        name: "Murmansk",
        text: "The largest city above the Arctic Circle, and a base for seeing the aurora.",
      },
    },
  },

  northernLights: {
    title: "Northern Lights in Murmansk",
    text: "Murmansk lies above the Arctic Circle. Between September and early April the nights are dark enough to look for the aurora, in the hills outside the city or on the Barents Sea coast at Teriberka.",
    note: "The aurora depends on clear skies and solar activity, so no trip can promise it.",
    action: { label: "Ask about dates", href: "#contact" },
  },

  services: {
    tours: {
      title: "Tours & Packages",
      text: "Every package is planned around your dates, your group and the cities you want to see.",
      action: { label: "Plan this package", href: "#contact" },
      packages: {
        russia: {
          title: "Russia Tours",
          text: "Moscow, Saint Petersburg, Murmansk and beyond, with the stops you choose.",
        },
        graduation: {
          title: "Graduation Packages",
          text: "Group trips for students who want to celebrate finishing together.",
        },
        northernLights: {
          title: "Northern Lights",
          text: "Winter trips to Murmansk, timed for the dark months.",
        },
      } satisfies Record<string, Offer>,
    },

    flights: {
      title: "Flight Booking",
      text: "Tell us where you are starting from and when you want to travel. We will come back with flight options.",
      passTitle: "Boarding pass",
      details: [
        { label: "Passenger", value: "You" },
        { label: "Date", value: "You choose" },
      ],
      routes: [
        {
          title: "International",
          text: "Flights to Russia and home again, including connections.",
          from: { code: "HOME", place: "Your city" },
          to: { code: "MOW", place: "Moscow" },
        },
        {
          title: "Domestic",
          text: "Flights between Russian cities, such as Moscow to Murmansk.",
          from: { code: "MOW", place: "Moscow" },
          to: { code: "MMK", place: "Murmansk" },
        },
      ] satisfies FlightRoute[] as FlightRoute[],
      stubLabel: "Fare",
      action: { label: "Request a fare", href: "#contact" },
    },

    forex: {
      title: "Forex",
      text: "Sort out your money before you travel, or send it where it needs to go.",
      options: [
        {
          title: "Currency exchange",
          text: "Exchange money for your trip. We confirm the rate with you before you commit.",
        },
        {
          title: "Bank transfers",
          text: "Help with sending money to and from Russia, for travel, fees or family.",
        },
      ] satisfies Offer[] as Offer[],
      note: "Rates change daily and are given on enquiry. Identity checks and local rules apply.",
      action: { label: "Ask for today's rate", href: "#contact" },
    },

    study: {
      title: "Study MBBS in Russia",
      text: "Admissions guidance for students who want to study medicine in Russia, from the first question to the flight out.",
      steps: [
        {
          title: "Talk it through",
          text: "Share your marks, budget and preferred city.",
        },
        {
          title: "Prepare your application",
          text: "We explain which documents are needed and when.",
        },
        {
          title: "Plan the move",
          text: "Arrange flights and currency with the same team.",
        },
      ] satisfies Offer[] as Offer[],
      action: { label: "Ask about admissions", href: "#contact" },
    },

    careers: {
      title: "Work opportunities in Russia",
      text: "Thinking about working in Russia? We can explain how the process works and what to prepare.",
      note: "Our careers support is guidance only. FlyRus does not guarantee a job or a placement.",
      action: { label: "Ask for guidance", href: "#contact" },
    },
  },

  gallery: {
    title: "Russia, up close",
    text: "Real places, from Red Square to the ice of Lake Baikal.",
    photoCredit: "Photo:",
    captions: {
      redSquare: "Red Square, Moscow",
      hermitage: "Inside the Hermitage",
      winterPalace: "Winter Palace, Saint Petersburg",
      palaceBridge: "Palace Bridge over the Neva",
      baikal: "Lake Baikal, Siberia",
      stBasils: "St. Basil's Cathedral",
      siberia: "Winter railway near Krasnoyarsk",
      transSiberian: "Trans-Siberian Railway by Lake Baikal",
      moscowEvening: "Winter evening in Moscow",
      moscowSnow: "Snow day in Moscow",
    },
  },

  contactSection: {
    title: "Plan your trip with us",
    text: "Tell us where you want to go and when. We will reply with options and a price.",
    team: {
      title: "One team for the whole journey",
      text: "Book a tour, a flight or a currency exchange on its own, or let us handle them together.",
    },
  },

  footer: {
    linksTitle: "Explore",
    contactTitle: "Contact",
    socialTitle: "Follow",
    creditsTitle: "Photo and video credits",
    creditsNote:
      "All photos and clips are cropped and colour graded. Works under CC BY-SA stay under the same licence.",
    copyright: "© FlyRus. All rights reserved.",
  },
} as const;

/** Ready-made links, so components never build URLs themselves. */
export const contactLinks = {
  whatsapp: `https://wa.me/${site.contact.whatsapp.value}?text=${encodeURIComponent(site.contact.prefilledMessage)}`,
  email: `mailto:${site.contact.email.value}?subject=${encodeURIComponent(site.contact.emailSubject)}&body=${encodeURIComponent(site.contact.prefilledMessage)}`,
} as const;
