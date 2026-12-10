import type { Chapter } from './types';

export const administration: Chapter = {
  slug: 'administration',
  kicker: 'Paperwork',
  title: 'The commune, the city hall and the documents you need',
  summary:
    'How registration at the commune works, what to bring, what the police visit is about, and the other appointments that catch newcomers out.',
  reviewed: '2026-12-10',
  icon: 'doc',
  blocks: [
    {
      type: 'p',
      text: 'In Belgium almost everything starts at the commune — the local authority. Brussels is not one city for administrative purposes: it is nineteen communes, each with its own town hall, its own waiting lists and its own way of doing things. The City of Brussels is one of them, not the whole.',
    },
    { type: 'h2', text: 'The nineteen communes' },
    {
      type: 'list',
      items: [
        'City of Brussels (Ville de Bruxelles / Stad Brussel) — includes the historic centre, the European Quarter’s northern edge and Laeken.',
        'Ixelles / Elsene — Leopold Park, Flagey, and much of the area around Place du Luxembourg.',
        'Etterbeek — behind the Parliament, popular with families.',
        'Saint-Josse-ten-Noode / Sint-Joost-ten-Node — the smallest and densest commune, north of the Commission.',
        'Schaerbeek, Evere, Woluwe-Saint-Lambert, Woluwe-Saint-Pierre, Auderghem, Watermael-Boitsfort, Uccle, Forest, Saint-Gilles, Anderlecht, Molenbeek-Saint-Jean, Koekelberg, Jette, Ganshoren, Berchem-Sainte-Agathe.',
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Everything follows your address',
      text: 'Your commune is decided by your street, not by where you work or which school you use. Registering in Ixelles and assuming you can deal with the City of Brussels because it is closer is the classic first-week mistake.',
    },
    { type: 'h2', text: 'Registering your address' },
    {
      type: 'p',
      text: 'You must declare your new address at your commune within eight working days of arriving. This applies to Belgians moving within the country, to EU citizens, and to non-EU residents. It is a legal obligation, not a formality, and it unlocks almost everything else: the tax number, the health fund registration, the residence card.',
    },
    {
      type: 'steps',
      items: [
        'Book an appointment. Most communes now require one, and slots in the busiest ones fill weeks ahead. Book the moment you have a signed lease.',
        'Bring your passport or national ID card, plus a copy.',
        'Bring proof of address: the signed lease or the deed, and often a recent utility bill or the landlord’s agreement.',
        'Bring your birth certificate if you have it, legalised or apostilled where required, and a certified translation if it is not in French, Dutch, German or English.',
        'Declare your address and receive the confirmation of registration.',
        'The police may visit to confirm you actually live there. This is routine and is not a problem — it is simply how the address is verified.',
        'Collect your electronic identity card, and watch for the PIN and PUK letters, which arrive separately by post.',
      ],
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'The police visit is normal',
      text: 'A neighbourhood police officer will call to check that someone really lives at the address. If nobody answers, they try again — and repeated no-answers can stall your registration for weeks. Answer the door, or leave a note with a phone number.',
    },
    { type: 'h2', text: 'EU citizens and non-EU residents' },
    {
      type: 'p',
      text: 'EU citizens have the right to stay for more than three months and register for a residence document at the commune. Non-EU nationals usually need a visa and a permit before arriving, and the permit process runs through the commune as well, with biometrics taken there.',
    },
    { type: 'h2', text: 'Other appointments worth knowing about' },
    {
      type: 'table',
      head: ['You need', 'Where', 'Roughly when'],
      rows: [
        ['Residence card', 'Your commune', 'At registration, after the police check'],
        ['Tax number', 'Comes with registration', 'Automatic, a few weeks later'],
        ['Health fund membership', 'A mutualité / ziekenfonds', 'First weeks — do not wait for an illness'],
        ['Driving licence exchange', 'Your commune', 'Within the first months, if your licence is from outside the EU/EEA'],
        ['Parking permit for residents', 'Your commune', 'Before you park on the street'],
      ],
    },
    { type: 'h2', text: 'Documents: the ones that cause delays' },
    {
      type: 'dos',
      title: 'Do',
      items: [
        'Order long-form birth and marriage certificates before you leave, with an apostille if your country uses one.',
        'Get certified translations made in Belgium where possible — Belgian authorities are more likely to accept them.',
        'Keep two paper copies and one scan of everything, stored away from your flat.',
        'Check the exact document list for your commune before the appointment. The lists genuinely differ.',
      ],
    },
    {
      type: 'donts',
      title: "Don't",
      items: [
        'Do not bring a photocopy where an original is required. They will send you away.',
        'Do not assume an English-language version will be accepted for documents that officially exist only in French or Dutch.',
        'Do not leave your registration until the last of the eight working days. Appointment queues make that deadline a trap.',
      ],
    },
    {
      type: 'faq',
      items: [
        {
          q: 'How many communes are there in Brussels?',
          a: 'Nineteen. Each has its own town hall and its own procedures, and your commune is determined by your address.',
        },
        {
          q: 'What happens if I miss the eight-day deadline?',
          a: 'You are still able to register, but lateness can mean a fine and it delays everything that depends on your registration, including your residence card and tax number.',
        },
        {
          q: 'Do I need to speak French or Dutch at the town hall?',
          a: 'Officially you may use either language. In practice the level of English support varies a lot between communes, so bring someone or a translation app for the first appointment.',
        },
      ],
    },
    {
      type: 'links',
      items: [
        { label: 'City of Brussels', href: 'https://www.brussel.be', note: 'Registration, appointments and city services' },
        { label: 'Belgium.be', href: 'https://www.belgium.be/en', note: 'The federal portal — residence, identity documents and moving to Belgium' },
        { label: 'Brussels Region', href: 'https://be.brussels', note: 'The regional authority, with links to every commune' },
      ],
    },
  ],
};
