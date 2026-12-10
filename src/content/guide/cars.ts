import type { Chapter } from './types';

export const cars: Chapter = {
  slug: 'cars-and-bikes',
  kicker: 'Car, bike & shared mobility',
  title: 'Cars, bikes and everything shared',
  summary:
    'The low emission zone, car sharing versus renting, bike schemes, and why driving into the centre is the wrong default in this city.',
  reviewed: '2026-12-10',
  icon: 'activity',
  blocks: [
    {
      type: 'p',
      text: 'Brussels is one of the easier European capitals to live in without a car, and one of the more annoying ones to live in with the wrong car. Before you buy or bring a vehicle, understand the low emission zone — it is the rule that decides whether your car is even allowed in.',
    },
    { type: 'h2', text: 'The low emission zone (LEZ)' },
    {
      type: 'p',
      text: 'The whole Brussels-Capital Region is a low emission zone, enforced by cameras. Older petrol and especially diesel vehicles are progressively restricted, and the schedule tightens over time. Driving a non-compliant vehicle inside the zone carries a substantial fine, and buying a day pass does not make an older car legal indefinitely.',
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'Foreign plates must register',
      text: 'Any vehicle registered abroad must be registered on the LEZ website before entering Brussels — except Dutch vehicles, whose data is retrieved automatically. Registration is free and takes minutes online. Without it, the fine applies even if the car itself is clean. In practice foreign plates have been enforced lightly, but that is a matter of capacity, not of the rule.',
    },
    {
      type: 'list',
      items: [
        'Check your vehicle against the LEZ criteria before you drive in, not after.',
        'Registration is free and can be done online; keep the confirmation in the car.',
        'Exemptions exist for certain categories and are granted in advance, not afterwards.',
        'Antwerp and Ghent run their own low emission zones with their own rules.',
      ],
    },
    { type: 'h2', text: 'Bringing a car from abroad' },
    {
      type: 'p',
      text: 'If you move to Belgium and bring a car, it normally has to be registered here within a set period and fitted with Belgian plates. That involves a technical inspection, a customs step for a non-EU import, and vehicle registration tax. It is a paperwork sequence rather than a single appointment, and it is worth starting before the car arrives.',
    },
    { type: 'h2', text: 'Car sharing versus renting' },
    {
      type: 'p',
      text: 'For most people in the European Quarter, car sharing beats ownership. Two models dominate: free-floating services where you pick up and leave a car anywhere inside a zone, and station-based services where you return it to a fixed spot. Both are billed by the minute or hour and include fuel and insurance up to an excess.',
    },
    {
      type: 'table',
      head: ['Option', 'Best for', 'Watch out for'],
      rows: [
        ['Free-floating car share', 'Short one-way trips inside the city', 'Zone limits, and the occasional hunt for a car at peak times'],
        ['Station-based car share', 'Planned trips and returns', 'Must be returned to a station, which can be far from home'],
        ['Classic rental', 'Weekends away, moving furniture, holidays', 'Deposit blocks on your card; check the excess carefully'],
        ['Peer-to-peer rental', 'Cheaper longer hires', 'Vehicle condition is less standardised — photograph everything'],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'The excess is the real cost',
      text: 'A cheap daily rate with a €1,500 excess is not cheap if anything happens. Either take the reduced-excess option or check whether your own car or travel insurance already covers rental excess.',
    },
    { type: 'h2', text: 'Bikes' },
    {
      type: 'p',
      text: 'Brussels has a docked shared-bike network and several dockless services, plus a fast-growing set of cycle lanes. For a commute of a few kilometres it is usually the quickest option, and the city is small enough that an e-bike flattens most hills.',
    },
    {
      type: 'list',
      items: [
        'A good lock matters more than a good bike. Use two locks on anything expensive.',
        'Register your frame number; it is the only way a recovered bike finds you.',
        'Bikes travel free on the metro and trams outside peak hours, and on some lines only — check first.',
        'Folding bikes are treated more like luggage and travel more freely.',
      ],
    },
    { type: 'h2', text: 'Parking and the paperwork of ownership' },
    {
      type: 'dos',
      title: 'Do',
      items: [
        'Check whether your street is a paid parking zone before you count on parking. Much of the quarter is.',
        'Ask your commune about a residents’ parking permit — it is far cheaper than paying by the hour.',
        'Budget for the annual technical inspection and the road tax; both are routine and both are easy to forget.',
        'Keep the vehicle registration document and insurance certificate in the car.',
      ],
    },
    {
      type: 'faq',
      items: [
        {
          q: 'Do I need to register my foreign car for the Brussels LEZ?',
          a: 'Yes, unless it is Dutch-registered. Registration is free and done online at lez.brussels before you drive into the region.',
        },
        {
          q: 'Do I need a car living in the European Quarter?',
          a: 'Most residents do not. The metro, trams and buses cover the quarter well, and car sharing covers the occasional trip. A car mainly earns its keep for commuting outside the city or for weekends away.',
        },
        {
          q: 'Can I take my bike on the metro?',
          a: 'Only outside peak hours and only on some services. A folding bike avoids the question entirely.',
        },
      ],
    },
    {
      type: 'links',
      items: [
        { label: 'LEZ Brussels', href: 'https://lez.brussels/lez/en/', note: 'Official low emission zone rules, foreign vehicle registration and exemptions' },
        { label: 'Mobility in Brussels', href: 'https://mobilite-mobiliteit.brussels', note: 'The regional mobility authority — parking, permits and plans' },
        { label: 'Cambio', href: 'https://www.cambio.be', note: 'Station-based car sharing across Belgium' },
        { label: 'Villo', href: 'https://www.villo.be', note: 'The Brussels docked shared-bike scheme' },
      ],
    },
  ],
};
