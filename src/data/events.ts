// Event landing pages (/events/<slug>/). Each recommends booths from booths.ts.

export interface EventPage {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  intro: string;
  image: string;
  imageAlt: string;
  points: [string, string][];
  recommended: string[]; // booth slugs
  seoTitle: string;
  seoDescription: string;
}

export const events: EventPage[] = [
  {
    slug: 'weddings',
    name: 'Weddings',
    eyebrow: 'Wedding photo booth rental · Miami',
    headline: 'The part of your wedding guests take home.',
    intro:
      'The flowers fade and the cake gets eaten. The photo strip ends up on the fridge. We design every print around your names, date and colors, and our attendant keeps the energy up from cocktail hour to the last song.',
    image: '/images/booth/couple-with-strip.jpg',
    imageAlt: 'Bride and groom smiling at their fresh photo booth strip',
    points: [
      ['Designed around your day', 'Custom prints with your names, date and monogram, plus a backdrop matched to your palette.'],
      ['A guest book you will read again', 'Add the scrapbook: guests drop in a print and write a note beside it.'],
      ['Every photo, after the party', 'A private online gallery of every shot from the night.'],
      ['Works with your timeline', 'We set up before guests arrive and coordinate with your planner and DJ.'],
    ],
    recommended: ['open-air-photo-booth', 'glam-booth', 'keychain-station'],
    seoTitle: 'Wedding Photo Booth Rental Miami | Ayer Photo Booth',
    seoDescription: 'Wedding photo booth rental in Miami, Fort Lauderdale and Palm Beach: custom print design, unlimited prints, scrapbook guest book, glam booth and keychain favors.',
  },
  {
    slug: 'quinceaneras',
    name: 'Quinceañeras & Sweet 16s',
    eyebrow: 'Quinceañera photo booth · Miami',
    headline: 'Fifteen, sixteen and fabulous.',
    intro:
      'The court, the cousins, the abuelas, the dance crew: everyone wants their moment. Our booths fit the whole group, print in seconds and send straight to phones so the night is all over social before the cake is cut.',
    image: '/images/booth/guests-group-glam.jpg',
    imageAlt: 'Group of friends in formal outfits posing together in the photo booth',
    points: [
      ['Room for the whole court', 'The open-air booth fits big groups, gowns and all.'],
      ['Made for social', 'Glam portraits and 360 videos that are ready to post instantly.'],
      ['Her name in lights', 'Custom print designs and overlays for the quince or sweet 16.'],
      ['Family-friendly attendants', 'Professional staff who keep things fun and moving for every generation.'],
    ],
    recommended: ['open-air-photo-booth', '360-video-booth', 'glam-booth'],
    seoTitle: 'Quinceañera & Sweet 16 Photo Booth Rental Miami | Ayer Photo Booth',
    seoDescription: 'Photo booth rental for quinceañeras and sweet 16s in Miami: open-air booth for big groups, 360 video booth, glam portraits and custom print designs.',
  },
  {
    slug: 'corporate-events',
    name: 'Corporate Events',
    eyebrow: 'Corporate & brand photo booths · Miami',
    headline: 'Your brand, in every guest’s camera roll.',
    intro:
      'Holiday parties, product launches, galas, trade shows and activations. Every photo carries your logo, every share puts your brand in front of a new audience, and we can talk through collecting opt-in contacts at the booth.',
    image: '/images/booth/booth-floral-wall.jpg',
    imageAlt: 'Guests posing at a photo booth set up against a white floral wall',
    points: [
      ['Fully branded', 'Logo overlays, custom prints and step-and-repeat backdrops.'],
      ['Shareable by design', 'Instant text, email and QR sharing that spreads your brand.'],
      ['Lead capture on request', 'Ask about opt-in fields at the booth to collect guest contacts.'],
      ['Reliable, professional crew', 'On time, dressed in black and easy to work with.'],
    ],
    recommended: ['open-air-photo-booth', '360-video-booth', 'roaming-booth'],
    seoTitle: 'Corporate Event Photo Booth Rental Miami | Ayer Photo Booth',
    seoDescription: 'Branded photo booths for corporate events, trade shows and brand activations in Miami: logo overlays, step-and-repeat backdrops, instant sharing and data capture.',
  },
  {
    slug: 'mitzvahs',
    name: 'Bar & Bat Mitzvahs',
    eyebrow: 'Mitzvah photo booth · Miami',
    headline: 'Mazel tov, now strike a pose.',
    intro:
      'Mitzvah parties move fast, and the booth should keep up. Unlimited prints, fun props and a 360 video booth that the kids will not leave alone, all with custom designs for the guest of honor.',
    image: '/images/booth/wedding-party-props.jpg',
    imageAlt: 'Party guests laughing with props in front of a sequin backdrop',
    points: [
      ['Built for big energy', 'Fast prints and an attendant who keeps the line moving.'],
      ['Custom designs', 'Prints and overlays with the guest of honor’s name and theme.'],
      ['Favors that last', 'Add framing, magnets or the Keychain Station.'],
      ['Keepsake album', 'The scrapbook guest book collects every face and message.'],
    ],
    recommended: ['open-air-photo-booth', '360-video-booth', 'keychain-station'],
    seoTitle: 'Bar & Bat Mitzvah Photo Booth Rental Miami | Ayer Photo Booth',
    seoDescription: 'Bar and bat mitzvah photo booth rental in Miami: unlimited prints, 360 video booth, custom designs, scrapbook guest book and keychain favors.',
  },
  {
    slug: 'birthdays',
    name: 'Birthdays & Private Parties',
    eyebrow: 'Party photo booth rental · Miami',
    headline: 'Every party needs a photo booth.',
    intro:
      '30th, 50th, graduation, retirement or just because. Book the booth, pick a backdrop, and let your guests do the rest. We handle delivery, setup, the attendant and the gallery.',
    image: '/images/booth/moment-03.jpg',
    imageAlt: 'Guests laughing at their freshly printed photo booth strip',
    points: [
      ['Easy from start to finish', 'We deliver, set up, run the booth and pack up.'],
      ['A backdrop for your theme', 'From sequins to florals to custom prints.'],
      ['Prints and digital', 'Unlimited prints plus instant text and QR sharing.'],
      ['Every photo afterward', 'A private online gallery to relive the night.'],
    ],
    recommended: ['open-air-photo-booth', 'glam-booth', 'roaming-booth'],
    seoTitle: 'Birthday Party Photo Booth Rental Miami | Ayer Photo Booth',
    seoDescription: 'Photo booth rental for birthdays and private parties in Miami: delivery, setup, attendant, themed backdrops, unlimited prints and an online gallery.',
  },
];

export const getEvent = (slug: string) => events.find((e) => e.slug === slug);
