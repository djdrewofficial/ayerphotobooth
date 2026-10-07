// Shared by the quote form (src/pages/get-a-quote.astro) and its handler
// (functions/api/quote.js) so the allowed values can never drift apart.

export const EVENT_TYPES = [
  'Wedding',
  'Quinceañera',
  'Sweet 16',
  'Bar / Bat Mitzvah',
  'Corporate Event',
  'Brand Activation',
  'Birthday Party',
  'Gala / Fundraiser',
  'Graduation',
  'Holiday Party',
  'Other',
];

export const HOURS = ['2 hours', '3 hours', '4 hours', '5+ hours'];

export const SMS_CONSENT =
  "I agree to receive text messages from Ayer Photo Booth (Xpress Entertainment) about my inquiry and booking. Message and data rates may apply. Message frequency varies. Reply STOP to opt out, HELP for help. Optional: you can still request a quote without checking this box.";
