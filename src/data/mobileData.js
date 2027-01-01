/**
 * BlackLine Studios Mobile — Static Brand Visual Assets & Onboarding Copy ONLY.
 * All dynamic business data (studios, services, barbers, lookbook, loyaltyRewards,
 * appointments, notifications, user profiles) is fetched live from Cloud Firestore.
 */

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
