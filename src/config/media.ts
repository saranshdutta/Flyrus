/**
 * Every photo and clip on the site, with its alt text and licence.
 * MEDIA_CREDITS.md lists the same files. `mustCredit` marks licences that
 * require a visible credit; those are shown next to the picture and in the footer.
 */

export interface MediaCredit {
  author: string;
  source: string;
  license: string;
  licenseUrl: string;
  mustCredit: boolean;
}

export interface MediaFile {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit: MediaCredit;
}

export const photos = {
  moscow: {
    src: "/media/moscow-st-basils-night.jpg",
    width: 2041,
    height: 2200,
    alt: "St. Basil's Cathedral and the Minin and Pozharsky monument lit up at night, Moscow",
    credit: {
      author: "Diego Delso",
      source: "https://commons.wikimedia.org/wiki/File:Catedral_de_San_Basilio,_Mosc%C3%BA,_Rusia,_2016-10-03,_DD_05-06_HDR.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      mustCredit: true,
    },
  },
  petersburg: {
    src: "/media/saint-petersburg-winter-palace.jpg",
    width: 1800,
    height: 2138,
    alt: "Front of the Winter Palace, home of the Hermitage, under a clear sky in Saint Petersburg",
    credit: {
      author: "Michael Kanivetsky",
      source: "https://www.pexels.com/photo/elegant-view-of-winter-palace-in-saint-petersburg-34936880/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  murmansk: {
    src: "/media/murmansk-icebreaker-lenin.jpg",
    width: 1650,
    height: 2200,
    alt: "The icebreaker Lenin moored in freezing fog at Murmansk harbour",
    credit: {
      author: "Maria Zhelikhovskaya",
      source: "https://www.pexels.com/photo/massive-ship-vessel-docked-on-a-pier-8760367/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  auroraWide: {
    src: "/media/aurora-murmansk-wide.jpg",
    width: 2736,
    height: 1824,
    alt: "Green Northern Lights above a dark bay in the Murmansk region, reflected in the water",
    credit: {
      author: "Mike Klokov",
      source: "https://www.pexels.com/photo/aurora-in-darkness-12439591/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  auroraHouse: {
    src: "/media/aurora-teriberka-house.jpg",
    width: 1760,
    height: 2200,
    alt: "Northern Lights over a snow-covered abandoned weather station in Teriberka, Murmansk region",
    credit: {
      author: "Ted.ns",
      source: "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%BE%D0%BB%D1%8F%D1%80%D0%BD%D0%BE%D0%B5_%D1%81%D0%B8%D1%8F%D0%BD%D0%B8%D0%B5_%D0%BD%D0%B0%D0%B4_%D0%B7%D0%B0%D0%B1%D1%80%D0%BE%D1%88%D0%B5%D0%BD%D0%BD%D1%8B%D0%BC_%D0%B7%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5%D0%BC_%D0%BC%D0%B5%D1%82%D0%B5%D0%BE%D1%81%D1%82%D0%B0%D0%BD%D1%86%D0%B8%D0%B5%D0%B9.jpg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      mustCredit: true,
    },
  },
  resurrectionGate: {
    src: "/media/tours-resurrection-gate.jpg",
    width: 2400,
    height: 1584,
    alt: "People walking towards the Resurrection Gate and the State Historical Museum at dusk, the way into Red Square, Moscow",
    credit: {
      author: "Lubov Tandit",
      source: "https://www.pexels.com/photo/people-walking-on-concrete-road-with-mid-rise-buildings-under-clouded-sky-92412/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  graduates: {
    src: "/media/graduation-friends.jpg",
    width: 1800,
    height: 1200,
    alt: "Three laughing graduates in caps and gowns holding their diplomas",
    credit: {
      author: "George Pak",
      source: "https://www.pexels.com/photo/portrait-of-smiling-students-with-diplomas-7972741/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  airport: {
    src: "/media/flights-moscow-airport-wide.jpg",
    width: 2560,
    height: 1433,
    alt: "A traveller and a child watching a parked aircraft at sunrise through a Moscow airport window",
    credit: {
      author: "Evgeny Shukhman (Евгений Шухман)",
      source: "https://www.pexels.com/photo/mother-and-daughter-watching-planes-at-an-airport-8786851/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  roubles: {
    src: "/media/forex-russian-roubles.jpg",
    width: 2000,
    height: 1333,
    alt: "Russian rouble banknotes and coins spread across a table",
    credit: {
      author: "Dmitry Sidorov",
      source: "https://www.pexels.com/photo/russian-ruble-banknotes-and-coins-7015765/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  studentOne: {
    src: "/media/study-window-1.jpg",
    width: 990,
    height: 1383,
    alt: "Medical student in a white coat with a backpack, looking down at notes",
    credit: {
      author: "Gustavo Fring",
      source: "https://www.pexels.com/photo/group-of-medical-students-at-the-hallway-3985162/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  studentTwo: {
    src: "/media/study-window-2.jpg",
    width: 870,
    height: 1218,
    alt: "Smiling medical student in a white coat holding an open book",
    credit: {
      author: "Gustavo Fring",
      source: "https://www.pexels.com/photo/group-of-medical-students-at-the-hallway-3985162/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  studentThree: {
    src: "/media/study-window-3.jpg",
    width: 990,
    height: 1383,
    alt: "Medical student in a white coat smiling while reading",
    credit: {
      author: "Gustavo Fring",
      source: "https://www.pexels.com/photo/group-of-medical-students-at-the-hallway-3985162/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  moscowCity: {
    src: "/media/careers-moscow-city.jpg",
    width: 2400,
    height: 1600,
    alt: "Towers of the Moscow City business district lit up at night",
    credit: {
      author: "Vladimir Nikolaevich (Владимир Николаевич)",
      source: "https://www.pexels.com/photo/photo-of-a-city-with-buildings-during-the-night-9409981/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  stBasils: {
    src: "/media/gallery-st-basils.jpg",
    width: 1392,
    height: 1800,
    alt: "Coloured domes of St. Basil's Cathedral glowing at night",
    credit: {
      author: "Oleg Podlesnykh",
      source: "https://www.pexels.com/photo/kremlin-building-on-town-square-in-moscow-russia-11615181/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  winterPalaceNight: {
    src: "/media/gallery-winter-palace-night.jpg",
    width: 2200,
    height: 1375,
    alt: "The lit Winter Palace reflected in the still water of the Neva at dusk",
    credit: {
      author: "Max Avans",
      source: "https://www.pexels.com/photo/water-reflection-of-winter-palace-5146458/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  loggias: {
    src: "/media/gallery-hermitage-loggias.jpg",
    width: 1351,
    height: 1800,
    alt: "Painted arches of the Raphael Loggias inside the Hermitage",
    credit: {
      author: "Ilia Bronskiy",
      source: "https://www.pexels.com/photo/opulent-interior-of-the-hermitage-museum-russia-28434902/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  palaceBridge: {
    src: "/media/gallery-palace-bridge.jpg",
    width: 2200,
    height: 1467,
    alt: "Palace Bridge raised over the Neva at dusk with the Peter and Paul Cathedral spire between its halves",
    credit: {
      author: "Pixabay user, via Pexels",
      source: "https://www.pexels.com/photo/black-and-gray-bridge-462218/",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      mustCredit: false,
    },
  },
  transSiberian: {
    src: "/media/gallery-trans-siberian.jpg",
    width: 1679,
    height: 1374,
    alt: "Trans-Siberian train curving into a tunnel near Lake Baikal, seen from a carriage window",
    credit: {
      author: "InvictaHOG",
      source: "https://commons.wikimedia.org/wiki/File:Trans-Siberian_tunnel.jpg",
      license: "Public domain",
      licenseUrl: "https://commons.wikimedia.org/wiki/Template:PD-self",
      mustCredit: false,
    },
  },
  moscowWinterStreet: {
    src: "/media/gallery-moscow-winter-street.jpg",
    width: 2000,
    height: 1126,
    alt: "Yellow taxi and snow-covered cars on a wide Moscow street in winter",
    credit: {
      author: "Sergey A.",
      source: "https://commons.wikimedia.org/wiki/File:20260129_Winter_in_Moscow_01_(17450).jpg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      mustCredit: true,
    },
  },
  siberiaTrain: {
    src: "/media/gallery-siberia-train.jpg",
    width: 1220,
    height: 1800,
    alt: "Red train winding through a snowy forest near Krasnoyarsk, Siberia",
    credit: {
      author: "Sergey Tretyakov (Сергей Третьяков)",
      source: "https://www.pexels.com/photo/train-in-forest-in-winter-10460783/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
} as const satisfies Record<string, MediaFile>;

export const clips = {
  moscowKremlin: {
    src: "/media/clip-moscow-kremlin.mp4",
    poster: "/media/clip-moscow-kremlin.jpg",
    width: 720,
    height: 900,
    alt: "The Moscow Kremlin above the Moskva River",
    credit: {
      author: "Ivan St",
      source: "https://www.pexels.com/video/scenic-moscow-kremlin-view-over-moscow-river-34419646/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  petersburgNeva: {
    src: "/media/clip-saint-petersburg-neva.mp4",
    poster: "/media/clip-saint-petersburg-neva.jpg",
    width: 720,
    height: 900,
    alt: "Aerial view of the Neva and its bridges in Saint Petersburg at sunset",
    credit: {
      author: "Evgenia Kirpichnikova",
      source: "https://www.pexels.com/video/wide-river-within-a-big-city-5861178/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  murmanskLake: {
    src: "/media/clip-murmansk-lake.mp4",
    poster: "/media/clip-murmansk-lake.jpg",
    width: 1280,
    height: 720,
    alt: "A frozen lake, apartment blocks and a white church in Murmansk",
    credit: {
      author: "Artem Svetlov",
      source: "https://commons.wikimedia.org/wiki/File:Murmansk_trolleybus_2022-05_video.webm",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      mustCredit: false,
    },
  },
  redSquareWinter: {
    src: "/media/clip-red-square-winter.mp4",
    poster: "/media/clip-red-square-winter.jpg",
    width: 720,
    height: 960,
    alt: "Visitors crossing a snowy Red Square towards St. Basil's Cathedral",
    credit: {
      author: "Adit Syahfiar",
      source: "https://www.pexels.com/video/winter-crowd-at-st-basil-s-cathedral-39399518/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  baikalIce: {
    src: "/media/clip-lake-baikal-ice.mp4",
    poster: "/media/clip-lake-baikal-ice.jpg",
    width: 960,
    height: 540,
    alt: "Flight over cracked blue ice on frozen Lake Baikal",
    credit: {
      author: "Nadezhda Moryak",
      source: "https://www.pexels.com/video/drone-footage-of-a-frozen-lake-7128528/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
  moscowWinterEvening: {
    src: "/media/clip-moscow-winter-evening.mp4",
    poster: "/media/clip-moscow-winter-evening.jpg",
    width: 960,
    height: 540,
    alt: "People walking under winter lights in central Moscow in the evening",
    credit: {
      author: "Evgenij Mikhailov",
      source: "https://www.pexels.com/video/street-with-christmas-lights-and-ornaments-10529474/",
      license: "Pexels licence",
      licenseUrl: "https://www.pexels.com/license/",
      mustCredit: false,
    },
  },
} as const satisfies Record<string, MediaFile & { poster: string }>;

export type Photo = (typeof photos)[keyof typeof photos];
export type Clip = (typeof clips)[keyof typeof clips];

/** The FlyRus hero video: blur is baked in, so it needs no CSS filter. */
export const heroVideo = {
  webm: "/media/hero.webm",
  mp4: "/media/hero.mp4",
  poster: "/media/hero-poster.jpg",
} as const;
