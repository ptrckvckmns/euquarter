import type { Chapter } from './types';

export const transport: Chapter = {
  slug: 'public-transport',
  kicker: 'Getting around',
  title: 'De Lijn, TEC, MIVB, NMBS — and how to pay for all of them',
  summary:
    'Belgium has four separate public transport operators and one shared ticket zone. Once you understand which company runs what, getting around Brussels becomes simple.',
  reviewed: '2026-12-10',
  icon: 'activity',
  blocks: [
    {
      type: 'p',
      text: 'The single most confusing thing about Belgian public transport is that there is no single Belgian public transport company. There are four, split by region and by mode. They operate separate networks, sell separate tickets, and yet share one fare zone in the middle of Brussels — which is why a ticket you bought from one of them can legally be used on the others.',
    },
    { type: 'h2', text: 'Who does what' },
    {
      type: 'table',
      head: ['Operator', 'Region', 'What it runs'],
      rows: [
        ['MIVB / STIB', 'Brussels-Capital', 'The metro, the trams and the city buses. The "MIVB" is the Dutch name, "STIB" the French one — same company, same vehicles.'],
        ['De Lijn', 'Flanders', 'Bus and tram networks across Flanders, including the buses that cross into Brussels from the north.'],
        ['TEC', 'Wallonia', 'Buses across Wallonia, including services reaching Brussels from the south.'],
        ['NMBS / SNCB', 'Nationwide', 'The national railway. Around thirty stations inside Brussels alone, so the train is a commuter option, not only a way to leave the city.'],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Two names, one company',
      text: 'Almost every Brussels institution has a Dutch and a French name, and public transport is the place this trips up newcomers most. MIVB and STIB are the same operator; NMBS and SNCB are the same railway. Signs alternate between the two languages, sometimes on the same panel.',
    },
    { type: 'h2', text: 'The Brupass zone — the thing to learn first' },
    {
      type: 'p',
      text: 'Brussels has a combined fare zone. A Brupass ticket is valid on MIVB/STIB, De Lijn, TEC and NMBS/SNCB services within Brussels, so you do not have to work out which company owns the vehicle you are boarding. A wider version, Brupass XL, extends the zone to the ring of communes around Brussels — useful if you live just outside the region and commute in.',
    },
    {
      type: 'list',
      items: [
        'Brupass and Brupass XL are loaded onto a MOBIB card, the contactless travel card used across Belgium.',
        'They come as single journeys, ten-journey tickets and monthly or annual season tickets.',
        'Because the ticket is zone-based rather than operator-based, changing from the metro to a TEC bus costs you nothing extra inside the zone.',
      ],
    },
    { type: 'h2', text: 'Practical habits' },
    {
      type: 'dos',
      title: 'Do',
      items: [
        'Get a MOBIB card early. It is the base for almost every discounted formula, and it also works on the train.',
        'Buy ten-journey tickets rather than singles — the per-ride price drops noticeably.',
        'Check whether your employer participates in a commuter scheme. Many Brussels employers cover public transport for commuting, and for EU institutions the reimbursement rules are generous.',
        'Use the MIVB/STIB app for live metro and tram times; it is more accurate than any third-party map for the city.',
        'Validate before you board a bus or tram. Inspection is frequent and an unvalidated ticket is treated the same as no ticket.',
      ],
    },
    {
      type: 'donts',
      title: "Don't",
      items: [
        'Do not assume a ticket bought from De Lijn works inside Brussels unless it is a Brupass product — the regional tickets are not interchangeable.',
        'Do not buy a season ticket before you know your commute. A monthly pass is only cheaper than ten-journey tickets if you travel most days.',
        'Do not rely on the metro for everything. Brussels has three metro lines; large parts of the quarter, including the streets around Schuman and Jourdan, are served by tram and bus.',
      ],
    },
    { type: 'h2', text: 'Reduced fares worth asking about' },
    {
      type: 'p',
      text: 'Brussels has heavily reduced season tickets for young people and for people over 65, and the reductions are applied at the point of sale rather than automatically. If you fall into either group, ask at the counter or check the operator’s site before paying full price — the difference is not marginal.',
    },
    { type: 'h2', text: 'Bicycles and shared mobility' },
    {
      type: 'p',
      text: 'Brussels has a dense network of cycle paths that has improved dramatically in the last decade, plus a docked shared-bike scheme and several dockless operators. Bikes are allowed on the metro and trams only outside peak hours, and only on some of them, so check before you plan a trip that way. Folding bikes travel more freely.',
    },
    {
      type: 'faq',
      items: [
        {
          q: 'Can I use one ticket on the metro, the tram and the train in Brussels?',
          a: 'Yes, within the Brupass zone. A Brupass ticket is valid on MIVB/STIB, De Lijn, TEC and NMBS/SNCB inside Brussels, which is what makes it worth learning.',
        },
        {
          q: 'What is the difference between MIVB and STIB?',
          a: 'Nothing. They are the Dutch and French names of the same Brussels transport operator.',
        },
        {
          q: 'Do I need a MOBIB card?',
          a: 'Not for a single paper ticket, but for ten-journey tickets, season tickets and Brupass products, yes. It is the standard card across all four operators.',
        },
      ],
    },
    {
      type: 'links',
      items: [
        { label: 'MIVB / STIB', href: 'https://www.stib-mivb.be', note: 'Brussels metro, tram and bus — current fares and the MOBIB card' },
        { label: 'NMBS / SNCB', href: 'https://www.belgiantrain.be/en', note: 'National rail, including combined train-plus-city season tickets' },
        { label: 'De Lijn', href: 'https://www.delijn.be', note: 'Flemish bus and tram network' },
        { label: 'TEC', href: 'https://www.letec.be', note: 'Walloon bus network' },
        { label: 'Brupass explained', href: 'https://www.stib-mivb.be/buy/what-ticket-to-choose-and-how-to-buy-it', note: 'The official overview of the combined Brussels tickets' },
      ],
    },
  ],
};
