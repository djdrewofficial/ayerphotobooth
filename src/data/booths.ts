// The booth lineup. Every booth page, the lineup grid, the pricing table and
// the quote form's booth picker are built from this list.
//
// PRICING: `startingAt` is the public "Starting at $___" / "from $___" figure
// (the 2-hour package). Set it to a number to show a price, or leave it null
// to show "Custom quote". `packages` holds the 2 / 3 / 4 hour public retail
// rates shown on the pricing page. `priceNote` is the small line under the price.

export interface BoothPackage {
  hours: 2 | 3 | 4;
  price: number;
}

export interface Booth {
  slug: string;
  name: string;
  short: string;          // one-line pitch for cards
  tagline: string;        // hero headline accent
  intro: string;          // hero paragraph
  startingAt: number | null;
  packages?: BoothPackage[];
  priceNote: string;
  addOn?: boolean;        // true = an upgrade added to another booth
  image: string | null;   // /images/... (jpg; a .webp twin is used if present)
  imageAlt: string;
  label: string;          // big type shown when there is no photo yet
  gallery: { src: string; alt: string }[];
  features: [string, string][];
  idealFor: string[];
  faqs: { q: string; a: string }[];
  seoTitle: string;
  seoDescription: string;
}

const g = (base: string, n: number, alt: string) =>
  Array.from({ length: n }, (_, i) => ({
    src: `/images/gallery/${base}-${String(i + 1).padStart(2, '0')}.jpg`,
    alt: `${alt} (${i + 1} of ${n})`,
  }));

/** Extra hour beyond a booked package. Always framed as "from". */
export const EXTRA_HOUR_FROM = 175;

/** Deposit required to lock in a date. */
export const DEPOSIT_PERCENT = 30;

export const booths: Booth[] = [
  {
    slug: 'open-air-photo-booth',
    name: 'Open-Air Booth',
    short: 'Our signature booth: a sleek open-air setup with studio flash, instant prints and room for the whole crew.',
    tagline: 'A photo booth without the booth.',
    intro:
      "The one that started it all. No curtains, no cramped box, just a sleek open-air camera, studio lighting and a backdrop styled to your event. Fit the whole crew in the frame, grab a prop, and walk away with a print ten seconds later.",
    startingAt: 625,
    packages: [
      { hours: 2, price: 625 },
      { hours: 3, price: 800 },
      { hours: 4, price: 970 },
    ],
    priceNote: '2-hour package · unlimited prints',
    image: '/images/booth/open-air-booth-couple.jpg',
    imageAlt: 'Couple kissing in front of the Ayer open-air photo booth with its white umbrella flash',
    label: 'Open-Air',
    gallery: g('lux-photo-booth', 10, 'Guests in the Ayer open-air photo booth at a South Florida event'),
    features: [
      ['Pro camera + studio flash', 'A real DSLR-quality camera and studio flash, so everyone looks great, not webcam-grainy.'],
      ['Unlimited sessions & prints', 'Classic 2×6 strips or 4×6 prints, printed on site in about ten seconds. As many as your guests want.'],
      ['Custom print design', 'Your names, date, monogram or logo designed into every print to match your event.'],
      ['Backdrop & props', 'A backdrop styled to your colors and a table of fun, clean props.'],
      ['Instant sharing', 'Guests text, email or scan a QR code to get their photos on their phone on the spot.'],
      ['Private online gallery', 'Every photo from the night in one gallery you can download and share afterward.'],
    ],
    idealFor: ['Weddings', 'Quinceañeras', 'Birthdays', 'Corporate parties', 'Mitzvahs', 'Graduations'],
    faqs: [
      { q: 'How many people fit in the open-air booth?', a: 'Plenty. Because there is no enclosure, groups of 10 or more fit in the frame. That is the whole point.' },
      { q: 'How fast are the prints?', a: 'About ten seconds after the last photo is taken. Guests can also get a digital copy by text, email or QR code.' },
      { q: 'How much space do you need?', a: 'About 10′ × 10′ is ideal, with a standard outlet nearby. We can adjust to fit most venues.' },
      { q: 'How much does the Open-Air Booth cost?', a: 'Public packages start at $625 for 2 hours, $800 for 3 hours and $970 for 4 hours. Extra hours start at $175. A 30% deposit books your date.' },
    ],
    seoTitle: 'Open-Air Photo Booth Rental Miami | Ayer Photo Booth',
    seoDescription: 'Rent the Ayer open-air photo booth in Miami from $625 (2 hours). Pro camera and studio flash, unlimited instant prints, custom design, props, backdrop and an on-site attendant.',
  },
  {
    slug: 'glam-booth',
    name: 'Glam Booth',
    short: 'Editorial black-and-white portraits with high-fashion lighting and a skin-smoothing finish.',
    tagline: 'Strike a pose. In black and white.',
    intro:
      "The magazine-cover booth. Studio key lighting, a clean editorial backdrop and a soft beauty finish turn every guest into a black-and-white portrait they'll actually post.",
    startingAt: 980,
    packages: [
      { hours: 2, price: 980 },
      { hours: 3, price: 1375 },
      { hours: 4, price: 1670 },
    ],
    priceNote: '2-hour package · editorial portraits',
    image: '/images/gallery/glam-photo-booth-bw-07.jpg',
    imageAlt: 'Black-and-white glam booth portrait of a couple in sunglasses',
    label: 'Glam',
    gallery: g('glam-photo-booth-bw', 10, 'Black-and-white glam booth portrait from an Ayer event'),
    features: [
      ['High-fashion lighting', 'Studio lighting and a clean backdrop for an editorial look.'],
      ['Beauty finish', 'A subtle skin-smoothing pass that flatters everyone without looking filtered.'],
      ['Timeless black & white', 'Classic portraits that sit beautifully next to your photographer’s gallery.'],
      ['Instant phone delivery', 'Text, AirDrop or QR: the photo is in their camera roll in seconds.'],
      ['Custom overlay', 'Your monogram, hashtag or logo on every photo.'],
      ['Attended', 'A real person runs the booth, coaches poses and keeps the line moving.'],
    ],
    idealFor: ['Weddings', 'Galas', 'Brand events', 'Sweet 16s & quinces', 'Engagement parties'],
    faqs: [
      { q: 'How is the Glam Booth different from a regular photo booth?', a: 'A regular booth is about fun group prints. The Glam Booth is about one stunning, editorial black-and-white portrait. Many hosts book both.' },
      { q: 'Can it print?', a: 'Yes. Prints can be added, or you can keep it digital-only for instant phone delivery.' },
      { q: 'How much does the Glam Booth cost?', a: 'Public packages start at $980 for 2 hours, $1,375 for 3 hours and $1,670 for 4 hours. Extra hours start at $175. A 30% deposit books your date.' },
    ],
    seoTitle: 'Glam Photo Booth Miami | Black & White Glam Booth | Ayer Photo Booth',
    seoDescription: 'Editorial black-and-white glam booth for Miami weddings and events from $980 (2 hours): high-fashion lighting, beauty finish, instant phone delivery and an on-site attendant.',
  },
  {
    slug: '360-video-booth',
    name: '360 Video Booth',
    short: 'Step on the platform for slow-motion 360° video everyone shares before the night is over.',
    tagline: 'The whole party, in slow motion.',
    intro:
      'Guests step onto the platform, the camera arm sweeps around them, and seconds later they have a slow-motion, music-synced 360° video ready to post. It is the line everyone wants to be in.',
    startingAt: 570,
    packages: [
      { hours: 2, price: 570 },
      { hours: 3, price: 800 },
      { hours: 4, price: 970 },
    ],
    priceNote: '2-hour package · stanchions & lighting',
    image: null,
    imageAlt: '',
    label: '360°',
    gallery: [],
    features: [
      ['Slow-motion 360° video', 'A rotating camera arm captures cinematic, music-synced clips.'],
      ['Unlimited video sessions', 'As many spins as your guests want.'],
      ['Branded overlays', 'Your names, logo or hashtag on every clip.'],
      ['Instant sharing', 'Videos delivered by text or QR code, ready for stories and reels.'],
      ['Red-carpet setup', 'Stanchions and studio lighting for a VIP entrance.'],
      ['Attended', 'An attendant runs the platform and keeps everyone safe.'],
    ],
    idealFor: ['Weddings', 'Quinceañeras', 'Corporate events', 'Brand activations', 'Sweet 16s'],
    faqs: [
      { q: 'How many people fit on the 360 platform?', a: 'Typically 1 to 4 people at a time, depending on the platform size we bring for your event.' },
      { q: 'How much space does it need?', a: 'Plan on roughly 12′ × 12′ so the camera arm can swing freely.' },
      { q: 'How much does the 360 Video Booth cost?', a: 'Public packages start at $570 for 2 hours, $800 for 3 hours and $970 for 4 hours. Extra hours start at $175. A 30% deposit books your date.' },
    ],
    seoTitle: '360 Video Booth Rental Miami | Ayer Photo Booth',
    seoDescription: 'Rent a 360 video booth in Miami from $570 (2 hours): slow-motion, music-synced 360° videos with branded overlays, instant sharing, stanchions and an on-site attendant.',
  },
  {
    slug: 'mirror-booth',
    name: 'Mirror Booth',
    short: 'A full-length interactive mirror that talks, animates and lets guests sign their photo.',
    tagline: 'Mirror, mirror, on the dance floor.',
    intro:
      'A full-length, touch-screen mirror that greets guests, animates prompts, counts them down and lets them sign their photo before it prints. Part photo booth, part showpiece.',
    startingAt: 750,
    packages: [
      { hours: 2, price: 750 },
      { hours: 3, price: 1030 },
      { hours: 4, price: 1145 },
    ],
    priceNote: '2-hour package · full-length interactive mirror',
    image: null,
    imageAlt: '',
    label: 'Mirror',
    gallery: [],
    features: [
      ['Full-length photos', 'Head-to-toe shots that show off the outfits.'],
      ['Interactive animations', 'Voice and on-screen prompts guide every pose.'],
      ['Sign your photo', 'Guests draw or sign right on the mirror before printing.'],
      ['Instant prints', 'Custom-designed prints in seconds.'],
      ['Digital sharing', 'Text, email and QR sharing on the spot.'],
      ['Attended', 'A friendly attendant runs everything.'],
    ],
    idealFor: ['Weddings', 'Galas', 'Quinceañeras', 'Corporate events'],
    faqs: [
      { q: 'Does the Mirror Booth print?', a: 'Yes, with custom print designs, plus digital sharing by text, email or QR code.' },
      { q: 'How much does the Mirror Booth cost?', a: 'Public packages start at $750 for 2 hours, $1,030 for 3 hours and $1,145 for 4 hours. Extra hours start at $175. A 30% deposit books your date.' },
    ],
    seoTitle: 'Mirror Photo Booth Rental Miami | Ayer Photo Booth',
    seoDescription: 'Rent an interactive mirror photo booth in Miami from $750 (2 hours): full-length photos, animated prompts, sign-your-photo, instant prints and digital sharing.',
  },
  {
    slug: 'roaming-booth',
    name: 'Roaming Booth',
    short: 'A handheld booth that comes to your guests at cocktail hour, at the tables and on the dance floor.',
    tagline: 'The booth that comes to you.',
    intro:
      'Not every great photo happens in one corner. Our attendant brings a handheld booth to the tables, the bar and the dance floor, so nobody misses out and you get candid moments a stationary booth never sees.',
    startingAt: null,
    priceNote: 'Ask for a custom quote',
    image: null,
    imageAlt: '',
    label: 'Roaming',
    gallery: [],
    features: [
      ['Goes where the party is', 'Tables, lounges, the dance floor: no line required.'],
      ['Instant digital delivery', 'Photos sent by text or QR code on the spot.'],
      ['Branded overlays', 'Your design on every photo.'],
      ['Zero footprint', 'No setup area needed, perfect for tight venues.'],
    ],
    idealFor: ['Cocktail hours', 'Corporate mixers', 'Large venues', 'Outdoor events'],
    faqs: [
      { q: 'Can the Roaming Booth be added to another booth?', a: 'Yes. Many hosts pair a roaming attendant with the Open-Air Booth so the party is covered everywhere.' },
      { q: 'How much does the Roaming Booth cost?', a: 'Roaming is quoted for your event. Tell us your date, hours and guest count and we will send exact numbers.' },
    ],
    seoTitle: 'Roaming Photo Booth Miami | Ayer Photo Booth',
    seoDescription: 'A roaming, handheld photo booth for Miami events: candid photos at the tables and on the dance floor, delivered instantly by text or QR code. Request a custom quote.',
  },
  {
    slug: 'keychain-station',
    name: 'Keychain Station',
    short: 'Guests turn their booth photo into a custom leather keychain, assembled live. The favor they keep.',
    tagline: 'The favor that goes on their keys.',
    intro:
      'Guests take their photo, walk over to the Keychain Station, pick a strap color, and watch our attendant set their picture into a leather-style keychain with gold hardware. A favor that ends up on their keys, not in a drawer.',
    startingAt: null,
    priceNote: 'Upgrade added to any photo booth',
    addOn: true,
    image: '/images/booth/keychains.jpg',
    imageAlt: 'Custom leather keychains with gold hardware and photo inserts hanging on a display',
    label: 'Keychains',
    gallery: [],
    features: [
      ['Dedicated attendant', 'A second attendant runs the station all night.'],
      ['Leather-style straps', 'Gold hardware, with strap colors guests choose on the spot.'],
      ['Custom photo insert', 'Two photos, or one photo plus your monogram or logo.'],
      ['Assembled live', 'Built in front of your guests: part favor, part entertainment.'],
    ],
    idealFor: ['Weddings', 'Quinceañeras', 'Mitzvahs', 'Corporate gifting'],
    faqs: [
      { q: 'How many keychains should we order?', a: 'We recommend matching your guest count so nobody misses out.' },
      { q: 'Is the Keychain Station available on its own?', a: 'It is an upgrade that runs alongside one of our photo booths.' },
      { q: 'Is it always available?', a: 'Components can sell out, so reserve early to lock in your date.' },
      { q: 'How much does the Keychain Station cost?', a: 'The Keychain Station is quoted with your booth package. Ask for pricing when you request a quote.' },
    ],
    seoTitle: 'Photo Keychain Station for Events Miami | Ayer Photo Booth',
    seoDescription: 'Add a live photo keychain station to your Miami photo booth: custom leather keychains with gold hardware, assembled on site. The favor guests keep. Ask for a quote.',
  },
];

export const getBooth = (slug: string) => booths.find((b) => b.slug === slug);

export const priceLabel = (b: Pick<Booth, 'startingAt'>) =>
  b.startingAt == null ? 'Custom quote' : `$${b.startingAt.toLocaleString('en-US')}`;

export const money = (n: number) => `$${n.toLocaleString('en-US')}`;

/** Lowest public "from" price among non-add-on booths with a startingAt. */
export const lowestStartingAt = () => {
  const priced = booths.filter((b) => !b.addOn && b.startingAt != null).map((b) => b.startingAt as number);
  return priced.length ? Math.min(...priced) : null;
};

// Included with every booth (the old site's "What's included" list, updated).
export const included: [string, string][] = [
  ['Delivery, setup & breakdown', 'We arrive about an hour early, set up in under 30 minutes and pack up after the last pose.'],
  ['A friendly, professional attendant', 'Dressed in black, running the booth, coaching poses and keeping the line moving.'],
  ['Custom print & overlay design', 'Your names, date, monogram or logo, designed to match your event.'],
  ['Backdrop & quality props', 'Styled to your colors, with a props table guests actually want to use.'],
  ['Unlimited sessions', 'As many photos (or spins) as your guests can handle during your booked hours.'],
  ['Instant sharing', 'Text, email and QR sharing right at the booth.'],
  ['Private online gallery', 'Every photo from the night, ready to download and share after your event.'],
];

export const addOns: [string, string][] = [
  ['Scrapbook guest book', 'Guests drop a print into an album and write a note beside it.'],
  ['Step & repeat backdrop', 'A custom printed backdrop with your names, logo or sponsors.'],
  ['Red carpet & stanchions', 'A VIP entrance for the booth.'],
  ['Premium backdrops', 'Floral walls, sequin, champagne and more.'],
  ['On-site framing & magnets', 'Turn prints into keepsakes guests take home.'],
  ['Keychain Station', 'Live-assembled photo keychains: the favor they keep. Ask for a quote.'],
  ['Extra hours', `From $${EXTRA_HOUR_FROM}. Keep the booth running as long as the party goes.`],
];
