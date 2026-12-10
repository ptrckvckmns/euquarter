import type { Chapter } from './types';

export const housing: Chapter = {
  slug: 'housing',
  kicker: 'Housing & real estate',
  title: 'Renting and buying a place in Brussels',
  summary:
    'How the Brussels rental market actually works: what a landlord may and may not ask, what the deposit rules are, why the contract must be registered, and the mistakes that cost people their deposit.',
  reviewed: '2026-12-10',
  icon: 'home',
  blocks: [
    {
      type: 'p',
      text: 'Brussels has three rental markets stacked on top of each other. The European Quarter and the streets around it are expensive and fast-moving, dominated by landlords who know their tenants are on short postings. The communes just outside it are cheaper and slower. And the private market for houses is a separate world again. Almost everything that goes wrong for newcomers goes wrong because they treated the first market like the second.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'The single most common mistake',
      text: 'Paying a deposit before you have seen the property, or before the contract is signed. No legitimate landlord in Brussels needs money before a signed contract. If someone does, walk away.',
    },
    { type: 'h2', text: "Before you sign: what to check" },
    {
      type: 'dos',
      title: 'Do',
      items: [
        'Ask for the energy performance certificate (EPB/PEB). It is legally required for every advert and it tells you what the heating will cost you in January.',
        'Check the registered surface and the number of bedrooms against the contract. Rent is sometimes calculated on a surface that includes the cellar.',
        'Ask explicitly what the monthly charges (charges locatives) cover — heating, water, lift, cleaning of the hallway — and ask for last year’s annual statement.',
        'Visit at a different time of day. The European Quarter is quiet on a Sunday and loud on a Thursday evening.',
        'Check the mailbox situation. In some buildings the post is still delivered to a caretaker.',
        'Photograph everything on the day you get the keys, with a date visible.',
      ],
    },
    {
      type: 'donts',
      title: "Don't",
      items: [
        'Do not accept a contract in a language you cannot read. You are allowed to ask for a translation, and the French and Dutch versions are the legally binding ones.',
        'Do not sign a contract that makes you pay the registration fee. Registering the lease is the landlord’s obligation, and it cannot be pushed onto the tenant by contract clause.',
        'Do not pay the deposit in cash, and do not pay it into the landlord’s personal account. It should go into a blocked joint account (compte bloqué / geblokkeerde rekening) in both names.',
        'Do not assume a verbal promise about repainting or repairs is binding. If it is not in the contract, it does not exist.',
      ],
    },
    { type: 'h2', text: 'The deposit' },
    {
      type: 'p',
      text: 'For a residential lease the deposit is capped by law at two months’ rent in the Brussels Region (three months for some furnished and commercial arrangements). It is meant to sit in a blocked account that neither party can touch alone, and it is released by agreement or by a court. Ask your bank for a “compte bloqué” or “huurwaarborgrekening” — every Belgian bank offers one and it is inexpensive.',
    },
    {
      type: 'p',
      text: 'There is also a cheaper route: some public bodies and CPAS offices will act as guarantor for a modest fee. It takes longer to arrange and is mostly aimed at lower incomes, but it is worth asking about if the two-month deposit is the thing standing between you and a flat.',
    },
    { type: 'h2', text: 'Registration of the lease' },
    {
      type: 'p',
      text: 'A residential lease in Brussels must be registered, and the obligation sits with the landlord. Registration protects you: an unregistered lease is much harder to enforce, and it is the document that proves your address and your rent to the commune, the tax office and the utilities. In Brussels there has been a long-running argument between the regional and federal authorities about who registers what, which in practice has meant that leases are sometimes registered twice.',
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'Ask for the registration proof',
      text: 'A few weeks after signing, ask your landlord for the registration certificate. If it never arrives, that is a warning sign about how the tenancy will be handled for the rest of the term.',
    },
    { type: 'h2', text: 'Short leases and furnished flats' },
    {
      type: 'p',
      text: 'Many newcomers arrive on a nine-month or one-year furnished lease and renew it. These are legitimate and common, but the rules differ from a standard nine-year lease: notice periods are shorter on both sides, and the rent can be revised more often. Read the notice clause carefully — it is the single clause that determines how expensive it is to leave early.',
    },
    { type: 'h2', text: 'Buying: the parts that surprise people' },
    {
      type: 'p',
      text: 'Buying in Belgium involves registration duties (droits d’enregistrement) on top of the price, plus notary fees, and the rates differ between the three regions. For an existing property in Brussels the duty is in the region of twelve and a half percent, with reduced rates for certain first-home purchases under conditions. On top of that, budget for the notary, the mortgage deed and the bank valuation.',
    },
    {
      type: 'list',
      items: [
        'The notary is not “yours” or “theirs” in the adversarial sense — in Belgium one notary usually handles the whole file, and both sides can ask questions of them.',
        'A structural survey (expertise) is not obligatory but is cheap relative to the purchase price, especially for older Brussels houses with cellars and rear extensions.',
        'The “compromis” (preliminary agreement) is binding and usually comes with a penalty if you walk away. Do not sign one before your financing is actually approved in writing.',
        'Check the urban planning status (asking for the “urbanistic information”) for extensions, protected facades and pending permits. Brussels has a lot of protected heritage, and it restricts what you may change.',
      ],
    },
    { type: 'h2', text: 'Where to look' },
    {
      type: 'links',
      items: [
        { label: 'Immovlan', href: 'https://immovlan.be', note: 'Large listing portal, good coverage of the communes around the quarter' },
        { label: 'Immoweb', href: 'https://www.immoweb.be', note: 'The biggest Belgian property portal' },
        { label: 'Wonen in Brussel', href: 'https://woneninbrussel.be', note: 'The Brussels Region’s own housing information service — rights, rules and advice' },
        { label: 'Notaris.be', href: 'https://www.notaris.be', note: 'The federation of Belgian notaries, with plain-language guides on buying' },
      ],
    },
    {
      type: 'faq',
      items: [
        {
          q: 'Can a landlord ask for more than two months’ deposit?',
          a: 'For a residential lease in the Brussels Region the deposit is capped at two months’ rent. If you are being asked for more, that is a reason to ask questions rather than to pay.',
        },
        {
          q: 'Who pays the registration of the lease?',
          a: 'The landlord. It is their legal obligation and a contract clause shifting it to the tenant is not valid.',
        },
        {
          q: 'Do I need a Belgian bank account to rent?',
          a: 'In practice, yes. The blocked deposit account is opened at a Belgian bank by both parties, so you need one before or shortly after signing.',
        },
      ],
    },
  ],
};
