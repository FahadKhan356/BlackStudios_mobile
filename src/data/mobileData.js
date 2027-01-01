export const MOBILE_ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrBSg72lLnOl9WrhR4CAVdMoPGDwqdkx5dSTdT3-r3-nh3vczPbAM--n8fPW1kS8Gq5wDOePzwLY-_wxASNkhffsQe2XbND7lH7oIa2GnkVXMrUdWn93AYGdKKb9V2SE6yYI98VJsLBxOnDIN_nZSyEwKMWKkirOLb7gU3xcaTI2sFWAx4t_CwkLKcBqI5BkAoJFudNoFJNZaBLujVbDl-7ALOMApdZaJnH5QmQUQgd2jA',
  profileAvatar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBYvXw8ZF87bbIyOQMLFBvrOWGRbv5RnA5zgaJZ1L2WnRfWGOr_a9nWYDU0WS__Bw8nDRyxH6dLBCgdUGpdINUGBE7posVHD-NBOE5RimluRf9UdNACk0serz_MuyZ8ySHxdUdZSTku80GrMahV4qPlcdT6VJFe8mJ02X6RMLXS4wUhisJ-zzZpfGSL_t4VKwWbVAX1m3SOMI0sHUTI1-cvqPQ6m2ZPi8dr02rwgd2v',
  servicesBanner:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBn9SGdXfApDjKbVecOQlQa0zeSH7MBxqRxoHTyH33gkiE8NJhWxJZpfoLvyUDJr4YHYBpv643nfbgXNi1WWRotBvoKI2sO3PwVZP8VNE37hQJOlTzY_Jrn9ACsTJpo74oRjDyFXyS9X2IJTFFHdEaZw_SXX5qSCWQ9A8T7Cjw848UeX9osQFdFp4bdpdXYD8KVDO6bViQwK3ym6bfIgN0Yl0uoq69In0ljQM8D87yZ',
  mapPreview:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC9eUq15-grIuzn3kEg6rtuxTKOMcSaGOksyuNFR4vSpyqHJQEBAKjbnjDr3G2EOUKOXEoBgfVOLO4V9mW1SGL-6qbldoCKsz72rx8SUPCycaLZBwDAOxqUHr9LDdJeNfkrCKvy7i2SnSjeevBB_BVnpiqCRCuX2-PAJlOSjAfMCqe_sgcQVtTgiCSr6xl9jMl9aNals49wxwcI7JulKUGzI3YJb-bIzCinCHy5YLRk',
};

export const ONBOARDING_SLIDES = [
  {
    id: 'craft',
    kicker: 'ATELIER OBSIDIAN • SAN ANTONIO',
    title: 'Precision Craftsmanship in Every Line',
    subtitle:
      'Architectural fades, bespoke scissor sculpting, and multi-step straight-razor rituals executed by master barbers.',
    icon: 'content-cut',
    image: MOBILE_ASSETS.servicesBanner,
    highlights: ['Master Artisans', 'Hot Steam Rituals', 'Tailored Formulas'],
  },
  {
    id: 'booking',
    kicker: 'SEAMLESS RESERVATIONS',
    title: 'Lock Your Chair in Seconds',
    subtitle:
      'Real-time specialist availability, saved personal cut formulas, calendar sync, and flexible 2-hour cancellation.',
    icon: 'event-available',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAQnNuxFVhJu3NquKQPcIBBgUrcaT3XU4uP6N4Udtx9zOYnEhDIcRHEnPKLhWkUYARV0xGJnLtyFwgDaLbFk2EEsJ2NXWsKckb3AqI4UcKQ9Bjrbp306faiwUPukrY4gZcmhrf10Q75NALFY7_xVe80jj3E7J_Blb704oUThCfEanE3yRiFzYW8Q7r82E1Nuois2nrWizZb-fFbLIpDw6gS6hBDGh9A4PlfAMxhKha1',
    highlights: ['No Upfront Charge', 'Instant Reschedule', 'Live Chair Alerts'],
  },
  {
    id: 'lounge',
    kicker: 'TIER I VIP HOSPITALITY',
    title: 'Express Pass & Craft Lounge Access',
    subtitle:
      'Arrive 15 minutes early for complimentary single-origin espresso or single-malt whiskey service with your digital VIP pass.',
    icon: 'verified',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAplSQqEqTwNipgrK_vI34vUF8fsPA6da6bEziujCsjYwUkqtplighnhRmoEzjiA3uJbHZqEtoBnhJlejXhpHDpNQpAOWH5FHRfyi1nmlfAscLU2EtpdHYPSf-K1waGQkYwHu5rdaU-_sttYwhWy-uSLNjZeAQURBFvGTpschfgD82JhDXRgSiDncWvzwI3aRhilL6ZJm4Dvg1eR2VeLkas8X1T4Q28k1G3d-lX17Ur',
    highlights: ['QR Express Check-In', 'Loyalty Perks', 'Complimentary Bar'],
  },
];

export const MOBILE_BARBERS = [
  {
    id: 'mateo',
    name: 'Mateo Cruz',
    role: 'Master Barber',
    craftTitle: 'Master Craftsman',
    specialty: 'Fades & Lineups',
    rating: '4.9',
    reviewCount: 214,
    experience: '11 Years',
    cutsCompleted: '4.8k+',
    chair: 'Chair 01 • Main Atelier',
    instagram: '@mateo.blackline',
    bio: 'Founding Master Barber at BlackLine Studios. Renowned across San Antonio for surgical zero-gap skin drop fades, razor-sharp architectural lineups, and unhurried client consultations.',
    specialties: [
      'Skin Drop Fades',
      'Straight-Razor Lineups',
      'Beard Geometry',
      'Textured Crops',
    ],
    nextSlots: ['Today • 2:30 PM', 'Tue • 11:15 AM', 'Tue • 2:00 PM', 'Wed • 4:15 PM'],
    reviews: [
      {
        id: 'mr1',
        author: 'Marcus J.',
        rating: '5.0',
        date: '3 days ago',
        comment:
          'Hands down the cleanest drop fade in San Antonio. Mateo remembers my exact guard progression without me saying a word.',
      },
      {
        id: 'mr2',
        author: 'Carlos R.',
        rating: '4.9',
        date: '1 week ago',
        comment:
          'Razor lineup was surgical and the hot eucalyptus towel finish felt like a five-star spa.',
      },
    ],
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuARasExU56V39zxzc5CJdWlD8IIJBSS1-qkeYvg24W6G2MEDRvtx_9ksgFKqaauFWJ67bh4QtOqtcz7dQnJ0k18Ca8-6fPRmqiW_0T8EQQ9FWE5knJtoIdS7YINoCw_0QPALBqebEe7JVICrR49uYNzJWiYQ4ru4817EkZCyP8K63A6isGaBOJTXl1VHMQ0faLYcrs-DSTgY9bgef5H33HhKCZKcZkBZL2S-7y9Xxms',
    bookingAvatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuALYfF1MldzFzrfF2d9d9-g6JO11Xlh1b9hXMKCXo6MNjXG0rFF1OPBmGj2rSZu24iUc7x8Z_JariW1CaPqdcLJIZc8aBbshQI8JPWGRaOcRjTgzVnxo-mFcjSJJWdcIXY9JVJXAF8ZGgtNAucCQf_THOfr2CSDdb-rhMdQvspDJE2NV8gdmetU0tcE9wdMHoWGGZaCAHky3KLqzBAviAK4e92IAop-72__K1ZJ6rH7',
    apptAvatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDZ5tT-cB1mRmixQ8-Nzs3RvKnkFLqfwVt_1QGvyFQnn7i33rQ9LfR5XuJJSog8hQ8J5lwJIYKW2zgjGTwvKp3HITb04UUqkbziTwKpL36_AaOHSjCBsMVQmEzMsh-w34cLCHdDyZFXlMjW97KADAFIIeHrNeVMmcqTd36OWOpxAW2O8M6G63qZXt57H1Swn1W9XnhQnlSBMH5LfxcJSbrAMMjQN_Cc-sx6UGOw9gfg',
  },
  {
    id: 'julian',
    name: 'Julian Vance',
    role: 'Senior Stylist',
    craftTitle: 'Senior Stylist',
    specialty: 'Classic & Shears',
    rating: '5.0',
    reviewCount: 168,
    experience: '9 Years',
    cutsCompleted: '3.6k+',
    chair: 'Chair 02 • Atelier Suite',
    instagram: '@julian.blackline',
    bio: 'Trained in London and New York editorial salons, Julian specializes in all-scissor tailoring, natural crown weight balancing, and modern textured French crops built to grow out cleanly.',
    specialties: [
      'Scissor Tailoring',
      'French Textured Crop',
      'Executive Side Part',
      'Medium-Long Restyles',
    ],
    nextSlots: ['Today • 4:15 PM', 'Tue • 9:30 AM', 'Wed • 1:00 PM', 'Thu • 5:30 PM'],
    reviews: [
      {
        id: 'jr1',
        author: 'Devon T.',
        rating: '5.0',
        date: '4 days ago',
        comment:
          'Best scissor work I have ever had. Three weeks later and the grow-out still sits effortlessly.',
      },
      {
        id: 'jr2',
        author: 'Ethan M.',
        rating: '5.0',
        date: '2 weeks ago',
        comment:
          'Julian took 5 minutes just to study my hair growth direction before touching the shears. Pure craft.',
      },
    ],
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBqFahDdo-WZSUXrcygrnutV7e-hvCTWMbmmGnvonoOzdhqmWDs5w16CNkhZdkegoBw-epIJUGyPBSk_8XdcwdGguWZewF8wX0Yfy3W2rH7eotWdbtyYBJceugIAKQFF81dFW_LfnBnq-72wq4l2uGpvdvV6QXC1IXRhgRBVmPAhNpovSly41CkTgxnn_cLZhXs61kKyWvsDJZKKXLe2YQhATiL7mMHlL_lc0Z9S2v4',
    bookingAvatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCqpYlR6unKtTo0KmpkiSsHcpVFCCHqlZf2DR9tKi80oNcTsra52sU74TSOMxoue8oiJQAqSnPlWjY3Q5utUVHIYKPwzQ4W-LbO3naFUbClWz6iWyt-q_aqPB1nttMlxe0j3kczYCnLvWbMEv-KVDtSPVxbXZ8ESU5ilDRkk12eJRq8VCobK9IhA_jcDkCUlci28Ce4d2H8b789s-xsB2KTpM5GkpAEg9aaDDZsplZ8',
    apptAvatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCqpYlR6unKtTo0KmpkiSsHcpVFCCHqlZf2DR9tKi80oNcTsra52sU74TSOMxoue8oiJQAqSnPlWjY3Q5utUVHIYKPwzQ4W-LbO3naFUbClWz6iWyt-q_aqPB1nttMlxe0j3kczYCnLvWbMEv-KVDtSPVxbXZ8ESU5ilDRkk12eJRq8VCobK9IhA_jcDkCUlci28Ce4d2H8b789s-xsB2KTpM5GkpAEg9aaDDZsplZ8',
  },
  {
    id: 'dominic',
    name: 'Dominic Reyes',
    role: 'Beard Specialist',
    craftTitle: 'Beard & Razor Specialist',
    specialty: 'Hot Towel Shave',
    rating: '4.8',
    reviewCount: 142,
    experience: '8 Years',
    cutsCompleted: '3.1k+',
    chair: 'Chair 03 • Steam Lounge',
    instagram: '@dominic.blackline',
    bio: 'Master of the multi-step straight-razor ritual and heavy beard architecture. Dominic combines botanical hot-oil steam therapy with symmetrical cheek and jawline sculpting.',
    specialties: [
      'Hot Towel Razor Shaves',
      'Full Beard Architecture',
      'Grey Blending & Dye',
      'Botanical Oil Steam',
    ],
    nextSlots: ['Today • 3:30 PM', 'Tue • 1:00 PM', 'Wed • 11:15 AM', 'Fri • 6:15 PM'],
    reviews: [
      {
        id: 'dr1',
        author: 'Anthony D.',
        rating: '5.0',
        date: '5 days ago',
        comment:
          'Dominic transformed my beard symmetry. Zero razor irritation and the cedarwood steam compress was unreal.',
      },
      {
        id: 'dr2',
        author: 'Victor S.',
        rating: '4.8',
        date: '2 weeks ago',
        comment:
          'The Straight Razor Shave ritual is worth every single penny. Walked out feeling brand new.',
      },
    ],
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCiJWu8galhXLFFT6pHQPSN12q4egxX_SGPUSAdpI7V-yuljKCjsVZxlg86AdL9h5Yp5eaB_dVTiWJ1Zy0XKRlKgWMpvhXRAky-jd6kNmxTcu0lRLfExwRtLm5q43HtmLC5nkFrYNUhzVA0I7BK0IbTSK5chcpUxT42ZWqiaMnD8-kHMu6JYQXWF-qwrP9uQ8NN4Rv2YzRBjoaXIKb01e9Xet6vr1puVTMvKIqXuRIs',
    bookingAvatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCiJWu8galhXLFFT6pHQPSN12q4egxX_SGPUSAdpI7V-yuljKCjsVZxlg86AdL9h5Yp5eaB_dVTiWJ1Zy0XKRlKgWMpvhXRAky-jd6kNmxTcu0lRLfExwRtLm5q43HtmLC5nkFrYNUhzVA0I7BK0IbTSK5chcpUxT42ZWqiaMnD8-kHMu6JYQXWF-qwrP9uQ8NN4Rv2YzRBjoaXIKb01e9Xet6vr1puVTMvKIqXuRIs',
    apptAvatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCiJWu8galhXLFFT6pHQPSN12q4egxX_SGPUSAdpI7V-yuljKCjsVZxlg86AdL9h5Yp5eaB_dVTiWJ1Zy0XKRlKgWMpvhXRAky-jd6kNmxTcu0lRLfExwRtLm5q43HtmLC5nkFrYNUhzVA0I7BK0IbTSK5chcpUxT42ZWqiaMnD8-kHMu6JYQXWF-qwrP9uQ8NN4Rv2YzRBjoaXIKb01e9Xet6vr1puVTMvKIqXuRIs',
  },
];

export const HOME_SIGNATURE_SERVICES = [
  {
    id: 'h3',
    name: 'Fade Cut',
    description: 'Skin taper, low, mid or high fade with custom neck taper',
    price: 45,
    duration: 45,
    vip: false,
  },
  {
    id: 'h1',
    name: 'Classic Haircut',
    description: 'Scissor-crafted tailored cut, wash and tonic styling finish',
    price: 40,
    duration: 40,
    vip: false,
  },
  {
    id: 'b1',
    name: 'Beard Trim & Sculpt',
    description: 'Straight razor edge, warm towel application & conditioning oil',
    price: 30,
    duration: 30,
    vip: false,
  },
  {
    id: 'c1',
    name: 'The Executive Cut & Shave',
    description: 'Signature haircut, full hot lather shave, scalp detox',
    price: 75,
    duration: 60,
    vip: true,
  },
];

export const STUDIO_CUTS_GALLERY = [
  {
    id: 'cut-1',
    title: 'Skin Drop Fade',
    subtitle: 'By Mateo • @marcus_b',
    category: 'fades',
    barberId: 'mateo',
    serviceId: 'h3',
    formula: 'Zero-gap skin drop fade, #1.5 blend into textured scissor top, crisp razor hairline.',
    duration: '45 min',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAQnNuxFVhJu3NquKQPcIBBgUrcaT3XU4uP6N4Udtx9zOYnEhDIcRHEnPKLhWkUYARV0xGJnLtyFwgDaLbFk2EEsJ2NXWsKckb3AqI4UcKQ9Bjrbp306faiwUPukrY4gZcmhrf10Q75NALFY7_xVe80jj3E7J_Blb704oUThCfEanE3yRiFzYW8Q7r82E1Nuois2nrWizZb-fFbLIpDw6gS6hBDGh9A4PlfAMxhKha1',
  },
  {
    id: 'cut-2',
    title: 'Beard Sculpt & Shape',
    subtitle: 'By Dominic • @ant_dav',
    category: 'beard',
    barberId: 'dominic',
    serviceId: 'b2',
    formula: 'Graduated jawline weight taper, razor-etched cheek line, cedarwood hot-oil steam.',
    duration: '30 min',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAplSQqEqTwNipgrK_vI34vUF8fsPA6da6bEziujCsjYwUkqtplighnhRmoEzjiA3uJbHZqEtoBnhJlejXhpHDpNQpAOWH5FHRfyi1nmlfAscLU2EtpdHYPSf-K1waGQkYwHu5rdaU-_sttYwhWy-uSLNjZeAQURBFvGTpschfgD82JhDXRgSiDncWvzwI3aRhilL6ZJm4Dvg1eR2VeLkas8X1T4Q28k1G3d-lX17Ur',
  },
  {
    id: 'cut-3',
    title: 'Textured French Crop',
    subtitle: 'By Julian • @devon_tx',
    category: 'crops',
    barberId: 'julian',
    serviceId: 'h2',
    formula: 'Point-cut crown texture, blunt micro-fringe, #0.5 mid taper with matte clay finish.',
    duration: '50 min',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB-6qmLY3MmjPKE8P8vK7eXZx3CIVpv0brX7H7Z2DuHB4_GDyBhifdkPlIeHG5VJX5md14MIGDQPOroczL1JCsbPYmbWczRl9gL3ebIcTpMeMS9oWU2bnOMkFQagVNOV_M85nW49EPLEryNRlo9qtpY8DGt9DspFTRrwdBBFXSyJuou2UDMbmqdO-XZS2tOAPnuiLxQHJE6axtYpnY-jE4PXIe-UavV3AOwMykSnPQY',
  },
  {
    id: 'cut-4',
    title: 'Precision Neck Taper',
    subtitle: 'By Mateo • @carlos_r',
    category: 'fades',
    barberId: 'mateo',
    serviceId: 'h3',
    formula: 'Low temple & nape blowout taper, natural scissor length on sides, straight-razor finish.',
    duration: '45 min',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAGO2dKVvTMS-vZv4lf8Ph9hw5L_YjSe9cINr-BG0GX44H8RkOrMN3QED0UFfAN3clMsY94TEVwuLFfqPaPt31pjX5ZmW0Zm-mS84uCzorRiMLIFBWTOMJ5LQaXFf47k7qh-EzPz7l_b99pdtIE7PoveHDFqkL4InwlFyeJOK6uGHmW6PAqV_k5TXe49SwEv4eiKjguSTUA_DAkdBgXkmI9-LfJWMdtZvnrcTYeVUD0',
  },
];

export const LOOKBOOK_ITEMS = [
  ...STUDIO_CUTS_GALLERY,
  {
    id: 'cut-5',
    title: 'Executive Side Contour',
    subtitle: 'By Julian • @ethan_m',
    category: 'classic',
    barberId: 'julian',
    serviceId: 'h1',
    formula: 'All-scissor classic taper, natural side part, lightweight pomade sheen & cold towel.',
    duration: '40 min',
    image: MOBILE_ASSETS.servicesBanner,
  },
  {
    id: 'cut-6',
    title: 'Full Ritual Cut & Steam Shave',
    subtitle: 'By Dominic • @victor_s',
    category: 'beard',
    barberId: 'dominic',
    serviceId: 'c1',
    formula: 'Multi-step hot lather shave, essential sandalwood pre-shave oil, invigorating cold compress.',
    duration: '75 min',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCiJWu8galhXLFFT6pHQPSN12q4egxX_SGPUSAdpI7V-yuljKCjsVZxlg86AdL9h5Yp5eaB_dVTiWJ1Zy0XKRlKgWMpvhXRAky-jd6kNmxTcu0lRLfExwRtLm5q43HtmLC5nkFrYNUhzVA0I7BK0IbTSK5chcpUxT42ZWqiaMnD8-kHMu6JYQXWF-qwrP9uQ8NN4Rv2YzRBjoaXIKb01e9Xet6vr1puVTMvKIqXuRIs',
  },
];

export const ALL_MOBILE_SERVICES = [
  // Haircuts (5)
  {
    id: 'h1',
    category: 'haircuts',
    name: 'Classic Haircut',
    description:
      'Traditional scissor and clipper precision cut, neck shave, and bespoke styling finish.',
    price: 40,
    duration: 40,
    tag: 'Hot Towel Finish',
    badge: null,
    recommendedBarberIds: ['julian', 'mateo'],
    recommendedAddOns: ['b1', 'b5'],
    steps: [
      'Bespoke style & growth-pattern consultation',
      'Scissor-over-comb & tapered clipper work',
      'Warm lather straight-razor neck clean-up',
      'Aromatic hot towel press & matte styling finish',
    ],
  },
  {
    id: 'h2',
    category: 'haircuts',
    name: 'Custom Haircut',
    description:
      'Personalized consultation, texture sculpting, graduation, and tailored architectural finishing.',
    price: 50,
    duration: 50,
    tag: 'Consultation',
    badge: 'Signature',
    recommendedBarberIds: ['julian', 'mateo'],
    recommendedAddOns: ['b2', 'b3'],
    steps: [
      'Extended architectural consultation & head-shape mapping',
      'Precision shear graduation and crown texturizing',
      'Invigorating shampoo & botanical scalp massage',
      'Blow-dry finish with bespoke clay or tonic',
    ],
  },
  {
    id: 'h3',
    category: 'haircuts',
    name: 'Fade Cut',
    description:
      'Low, mid, or high skin taper/fade executed with surgical clipper graduation and razor lineup.',
    price: 45,
    duration: 45,
    tag: 'Razor Edge',
    badge: null,
    recommendedBarberIds: ['mateo', 'julian'],
    recommendedAddOns: ['b1', 'b2', 'b5'],
    steps: [
      'Zero-gap skin or shadow fade graduation',
      'Seamless crown & parietal ridge blending',
      'Surgical straight-razor forehead & temple lineup',
      'Cooling eucalyptus mist & styling product finish',
    ],
  },
  {
    id: 'h4',
    category: 'haircuts',
    name: 'Buzz Cut',
    description:
      'Uniform clipper guard cut, clean hairline edge trim, and an invigorating warm towel rinse.',
    price: 25,
    duration: 25,
    tag: null,
    badge: null,
    recommendedBarberIds: ['mateo', 'dominic'],
    recommendedAddOns: ['b1', 'b5'],
    steps: [
      'Single or dual-guard precision clipper pass',
      'Clean taper around ears and nape',
      'Straight-razor edge refinement',
      'Warm towel rinse & soothing balm',
    ],
  },
  {
    id: 'h5',
    category: 'haircuts',
    name: "Children's Haircut",
    description:
      'Ages 12 & under. Patient, stylish scissors and clipper cut with a calm, gentle finish.',
    price: 30,
    duration: 30,
    tag: 'Under 12',
    badge: null,
    recommendedBarberIds: ['julian', 'mateo'],
    recommendedAddOns: [],
    steps: [
      'Parent & child style consultation',
      'Gentle clipper & scissor shaping',
      'Clean hairline trim & light styling',
    ],
  },
  // Beard & Grooming (6)
  {
    id: 'b1',
    category: 'beard',
    name: 'Beard Trim',
    description:
      'Clipper and shear shaping with cheek lines and natural neck clean-up.',
    price: 25,
    duration: 25,
    tag: null,
    badge: null,
    recommendedBarberIds: ['dominic', 'mateo'],
    recommendedAddOns: ['b3', 'b5'],
    steps: [
      'Symmetrical bulk reduction & length leveling',
      'Crisp cheek & jawline detailing',
      'Cedarwood beard oil & boar-bristle finish',
    ],
  },
  {
    id: 'b2',
    category: 'beard',
    name: 'Beard Maintenance',
    description:
      'Detailed contouring, weight and length reduction, followed by a crisp straight razor edging.',
    price: 35,
    duration: 30,
    tag: 'Straight Razor',
    badge: null,
    recommendedBarberIds: ['dominic', 'mateo'],
    recommendedAddOns: ['b3', 'b5'],
    steps: [
      'Architectural beard silhouette sculpting',
      'Warm essential-oil towel soften',
      'Straight-razor cheek & neck etching',
      'Conditioning balm & cold towel pore seal',
    ],
  },
  {
    id: 'b3',
    category: 'beard',
    name: 'Beard Conditioning',
    description:
      'Deep penetrating hot oil treatment paired with an aromatic steam towel for optimal follicle softness.',
    price: 30,
    duration: 25,
    tag: 'Hot Steam',
    badge: null,
    recommendedBarberIds: ['dominic'],
    recommendedAddOns: ['b2'],
    steps: [
      'Warm jojoba & sandalwood elixir massage',
      'Double eucalyptus aromatic steam compress',
      'Deep comb detangling & hydrating balm lock',
    ],
  },
  {
    id: 'b4',
    category: 'beard',
    name: 'Beard Dyeing',
    description:
      'Precision custom color matching for seamless grey blending or complete rich tonal restoration.',
    price: 40,
    duration: 35,
    tag: null,
    badge: null,
    recommendedBarberIds: ['dominic', 'mateo'],
    recommendedAddOns: ['b2'],
    steps: [
      'Skin-tone & natural shade matching',
      'Ammonia-free demi-permanent beard tint',
      'Warm rinse & protective conditioning finish',
    ],
  },
  {
    id: 'b5',
    category: 'beard',
    name: 'Eyebrow Trimming',
    description:
      'Precision micro-trimmer control and straight razor shaping for an effortless, natural arch.',
    price: 15,
    duration: 15,
    tag: null,
    badge: null,
    recommendedBarberIds: ['mateo', 'dominic'],
    recommendedAddOns: [],
    steps: [
      'Length control with precision micro-guard',
      'Natural center & upper-ridge razor clean-up',
      'Soothing aloe & witch hazel finish',
    ],
  },
  {
    id: 'b6',
    category: 'beard',
    name: 'Straight Razor Shave',
    description:
      'Traditional multi-step hot lathering, essential pre-shave oils, steam compress, and bracing cold towel close.',
    price: 45,
    duration: 45,
    tag: 'Multi-Step Steam',
    badge: 'Classic Ritual',
    recommendedBarberIds: ['dominic', 'mateo'],
    recommendedAddOns: ['b5'],
    steps: [
      'Pre-shave botanical oil & hot eucalyptus compress',
      'Rich badger-brush sandalwood lathering',
      'Two-pass straight-razor close shave',
      'Alum block tone & chilled lavender towel seal',
    ],
  },
  // Combos & Packages (2)
  {
    id: 'c1',
    category: 'combos',
    name: 'The BlackLine Master Suite',
    description:
      'Full Custom Haircut + Signature Straight Razor Hot Towel Shave + Scalp Massage.',
    price: 85,
    duration: 75,
    tag: 'Complimentary Beverage',
    badge: 'Save $10',
    recommendedBarberIds: ['mateo', 'julian', 'dominic'],
    recommendedAddOns: ['b5'],
    steps: [
      'Complimentary Craft Lounge espresso or single-malt welcome',
      'Full bespoke Custom Haircut & precision taper',
      'Multi-step hot-lather straight-razor shave or beard sculpt',
      'Detoxifying scalp massage & chilled towel finish',
    ],
  },
  {
    id: 'c2',
    category: 'combos',
    name: 'Cut & Beard Contour',
    description:
      'Classic Scissor/Clipper Haircut paired with full Beard Maintenance & razor finish.',
    price: 65,
    duration: 60,
    tag: null,
    badge: null,
    recommendedBarberIds: ['mateo', 'dominic'],
    recommendedAddOns: ['b3', 'b5'],
    steps: [
      'Precision Classic or Fade Haircut',
      'Full Beard Maintenance & razor cheek etching',
      'Warm towel refresh & signature styling finish',
    ],
  },
];

export const INITIAL_MOBILE_APPOINTMENTS = {
  upcoming: [
    {
      id: 'up-1',
      refCode: '#BLS-8492',
      timingBadge: 'Tomorrow',
      timingIcon: 'schedule',
      isPrimaryTiming: true,
      status: 'Confirmed',
      barberRole: 'Master Barber',
      barberName: 'Mateo Cruz',
      barberId: 'mateo',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDZ5tT-cB1mRmixQ8-Nzs3RvKnkFLqfwVt_1QGvyFQnn7i33rQ9LfR5XuJJSog8hQ8J5lwJIYKW2zgjGTwvKp3HITb04UUqkbziTwKpL36_AaOHSjCBsMVQmEzMsh-w34cLCHdDyZFXlMjW97KADAFIIeHrNeVMmcqTd36OWOpxAW2O8M6G63qZXt57H1Swn1W9XnhQnlSBMH5LfxcJSbrAMMjQN_Cc-sx6UGOw9gfg',
      serviceTitle: 'Fade Cut & Beard Sculpt',
      dateTimeText: 'Tomorrow, Oct 15 • 2:00 PM',
      durationText: '60 min appointment window',
      locationTitle: '1214 Babcock Rd, Studio 4B',
      locationSub: 'San Antonio, TX • 2.4 miles',
      price: '$75.00',
      primaryCard: true,
    },
    {
      id: 'up-2',
      refCode: '#BLS-8531',
      timingBadge: 'In 24 Days',
      timingIcon: 'calendar-today',
      isPrimaryTiming: false,
      status: 'Confirmed',
      barberRole: 'Senior Stylist',
      barberName: 'Julian Vance',
      barberId: 'julian',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCqpYlR6unKtTo0KmpkiSsHcpVFCCHqlZf2DR9tKi80oNcTsra52sU74TSOMxoue8oiJQAqSnPlWjY3Q5utUVHIYKPwzQ4W-LbO3naFUbClWz6iWyt-q_aqPB1nttMlxe0j3kczYCnLvWbMEv-KVDtSPVxbXZ8ESU5ilDRkk12eJRq8VCobK9IhA_jcDkCUlci28Ce4d2H8b789s-xsB2KTpM5GkpAEg9aaDDZsplZ8',
      serviceTitle: 'Classic Haircut & Hot Towel Shave',
      dateTimeText: 'Fri, Nov 8, 2024 • 11:30 AM',
      durationText: '60 min full grooming sequence',
      locationTitle: '1214 Babcock Rd, Studio 4B',
      locationSub: 'San Antonio, TX',
      price: '$80.00',
      primaryCard: false,
    },
  ],
  past: [
    {
      id: 'past-1',
      dateText: 'Sep 28, 2024 • Completed',
      status: 'Fulfilled',
      serviceTitle: 'Fade Cut & Beard Sculpt',
      barberName: 'Mateo Cruz',
      barberId: 'mateo',
      price: '$75.00',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuB-ONXfE9BCEgG-0vRHBUrenUcwoijvhYnYOpMhJGTDQ2xpRqJcJXHCu5cRDwSCM9bZRuOKO1t0PCoMwQgrDBRQCRtcHFjvgh0ic4KTs5lskZ8O4Bq-KLLJxmT9CZEDxvo89gbUigqtqfQJmPVg6tMBB6_wBdpfkeeq39MfDrAbkE8h_AQhXy7vPf9ZeUzwQLWOGMnK7vV9ABWKMwfwc6j_JqgNNexRRbkmvWrbRXOp',
    },
    {
      id: 'past-2',
      dateText: 'Aug 14, 2024 • Completed',
      status: 'Fulfilled',
      serviceTitle: 'Signature Razor Lineup',
      barberName: 'Marcus King',
      barberId: 'mateo',
      price: '$45.00',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBa71WRt-dgS3r_vRaYjjDgzjfSAqDSWPQEVHv_OmLEeTSbNOt3aZo0MKw0zIWwMziUQBJO5H8-v1Y821u8_lunveQaaKdOuTu1wYo6olrh_axkJiBxs5Z4xSdErcj6CNH19E2WqX2xLNaZCK6kqPBfK1JjxbfQ2tR65gZ17f2MIaZFJztD6TjmlewoQyRXbJ58r5ARL8DFV-skAFhaaUv_UCcQwaN3StZahsrDCiVo',
    },
  ],
  cancelled: [
    {
      id: 'can-1',
      dateText: 'Cancelled on Jul 22, 2024',
      status: 'Cancelled',
      serviceTitle: 'Full Precision Restyle',
      barberName: 'Mateo Cruz',
      feeNote: 'Fee Waived',
      policyNote: 'Canceled 8 hours in advance in compliance with studio terms.',
    },
  ],
};

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    group: 'today',
    category: 'bookings',
    icon: 'verified',
    title: 'Chair Confirmed with Mateo Cruz',
    body: 'Tomorrow at 2:00 PM • Complimentary espresso bar opens 15m prior to your reservation.',
    timeAgo: '18m ago',
    read: false,
    actionLabel: 'Open Pass',
    actionType: 'qr-pass',
  },
  {
    id: 'n2',
    group: 'today',
    category: 'vip',
    icon: 'bolt',
    title: 'VIP Priority Slot Unlocked',
    body: 'Mateo Cruz has an open 2:30 PM slot today at 1214 Babcock Rd, Studio 4B.',
    timeAgo: '2h ago',
    read: false,
    actionLabel: 'Claim Slot',
    actionType: 'book-mateo',
  },
  {
    id: 'n3',
    group: 'earlier',
    category: 'vip',
    icon: 'stars',
    title: '+75 Obsidian Points Credited',
    body: 'You earned 75 VIP loyalty points from your Fade Cut & Beard Sculpt visit. 160 pts to Tier II.',
    timeAgo: '2d ago',
    read: true,
    actionLabel: 'View Rewards',
    actionType: 'loyalty',
  },
  {
    id: 'n4',
    group: 'earlier',
    category: 'bookings',
    icon: 'edit-note',
    title: 'Barber Formula Saved',
    body: 'Mateo updated your personal grooming blueprint (#1.5 low drop skin fade + eucalyptus towel).',
    timeAgo: '5d ago',
    read: true,
    actionLabel: 'Review Formula',
    actionType: 'formula',
  },
];

export const LOYALTY_REWARDS = [
  {
    id: 'rew-1',
    title: 'Hot Eucalyptus Steam Upgrade',
    subtitle: 'Complimentary aromatic towel & hot oil add-on',
    points: 200,
    icon: 'spa',
    tag: 'POPULAR',
  },
  {
    id: 'rew-2',
    title: 'Complimentary Eyebrow & Lineup',
    subtitle: 'Precision razor brow sculpt & temple edge',
    points: 350,
    icon: 'content-cut',
    tag: 'QUICK PERK',
  },
  {
    id: 'rew-3',
    title: 'Free Beard Trim & Sculpt',
    subtitle: 'Full clipper/shear sculpt + cedarwood oil finish',
    points: 500,
    icon: 'face',
    tag: 'VIP FAVORITE',
  },
  {
    id: 'rew-4',
    title: 'BlackLine Master Suite ($85 Value)',
    subtitle: 'Custom Haircut + Straight Razor Shave + Scalp Detox',
    points: 1000,
    icon: 'workspace-premium',
    tag: 'TIER II GOAL',
  },
];

export const LOUNGE_MENU = [
  {
    id: 'l1',
    name: 'Double-Shot Espresso',
    detail: 'San Antonio single-origin roast, pulled to order',
    icon: 'local-cafe',
    complimentary: true,
  },
  {
    id: 'l2',
    name: 'Nitro Cold Brew on Tap',
    detail: 'Velvety chilled reserve served over hand-cut ice',
    icon: 'coffee',
    complimentary: true,
  },
  {
    id: 'l3',
    name: 'Single-Malt Neat Pour',
    detail: '12-year Speyside or Kentucky small-batch bourbon (21+)',
    icon: 'local-bar',
    complimentary: true,
  },
  {
    id: 'l4',
    name: 'Sparkling Mineral Water',
    detail: 'Topo Chico chilled with fresh lime twist',
    icon: 'water-drop',
    complimentary: true,
  },
];

export const STUDIO_HOURS = [
  { day: 'Monday', hours: '9:00 AM – 7:00 PM', isToday: false },
  { day: 'Tuesday', hours: '9:00 AM – 7:00 PM', isToday: true },
  { day: 'Wednesday', hours: '9:00 AM – 7:00 PM', isToday: false },
  { day: 'Thursday', hours: '9:00 AM – 8:00 PM', isToday: false },
  { day: 'Friday', hours: '9:00 AM – 8:00 PM', isToday: false },
  { day: 'Saturday', hours: '8:30 AM – 7:00 PM', isToday: false },
  { day: 'Sunday', hours: '10:00 AM – 4:00 PM', isToday: false },
];
