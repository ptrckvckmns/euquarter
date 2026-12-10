import type { Chapter } from './types';

export const moving: Chapter = {
  slug: 'moving',
  kicker: 'Moving & settling in',
  title: 'Moving to Brussels without losing your mind',
  summary:
    'A realistic order of operations for the first six weeks, what moving and relocation companies actually do, and the admin that has hard deadlines.',
  reviewed: '2026-12-10',
  icon: 'hands',
  blocks: [
    {
      type: 'p',
      text: 'Most of the pain of moving to Brussels is not the move itself. It is the sequence: several things have deadlines, several things depend on each other, and doing them in the wrong order means paying twice. This chapter is the order that works.',
    },
    { type: 'h2', text: 'The first six weeks' },
    {
      type: 'steps',
      items: [
        'Secure housing before you ship anything. Storage in Brussels is expensive and short-term storage is worse. A month of storage costs less than re-shipping furniture.',
        'Register at the commune within eight working days of arriving at your address. This is a legal deadline, and it starts the clock on almost everything else.',
        'Open a Belgian bank account. You will need it for the rental deposit, for utilities and for your salary.',
        'Arrange health insurance through a mutualité or ziekenfonds, and make sure your employer has registered you for social security.',
        'Set up utilities: electricity and gas, water, internet. In Brussels these are usually in the tenant’s name, and the first bill takes weeks to arrive.',
        'Transfer or re-register your car if you brought one, and register it for the LEZ.',
        'Register children for school, and put crèche requests in as early as possible.',
        'Deal with the tax side: confirm your tax number and whether you must file.',
      ],
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'The eight-day rule is real',
      text: 'You must report your new address at the commune within eight working days of moving. Being late does not void your residency, but it complicates everything downstream and can attract a fine. Do it first, before the internet is installed.',
    },
    { type: 'h2', text: 'Moving companies' },
    {
      type: 'p',
      text: 'For a move within Europe, an international mover will typically quote either by volume (cubic metres) or as a fixed price after a video survey. Insist on the latter if you can. The commonest dispute is a quote that excluded stairs, a long carry, or customs handling, and then grew on delivery day.',
    },
    {
      type: 'dos',
      title: 'Do',
      items: [
        'Get at least three quotes, and ask each one explicitly whether the price includes stairs, parking permits and customs.',
        'Take out transit insurance at the declared value, not the minimum. Movers’ liability is capped far below the value of a household.',
        'Photograph everything before it is packed, especially anything fragile or valuable.',
        'Book the parking bay for the moving truck with your commune in advance. In the European Quarter this is not optional — you cannot block a street on the day.',
        'Keep an inventory list signed by the mover.',
      ],
    },
    {
      type: 'donts',
      title: "Don't",
      items: [
        'Do not pay the full amount up front. A deposit is normal; the balance on delivery is normal.',
        'Do not pack documents, jewellery or medication into the shipment.',
        'Do not assume the truck can park outside. Check the street, and check whether it is a pedestrian zone or a market street on that day.',
      ],
    },
    { type: 'h2', text: 'Relocation companies — what they add' },
    {
      type: 'p',
      text: 'A relocation company is different from a mover. A mover carries boxes; a relocation company handles the soft landing: housing search, school search, commune registration appointments, bank accounts, utility contracts, and sometimes language support and settling-in tours. They are usually paid by an employer as part of an expatriate package.',
    },
    {
      type: 'p',
      text: 'If you are paying yourself, the value is mostly in the appointments you cannot get on your own — commune slots in busy communes, school introductions, and a housing search that filters out the landlords who will not rent to someone without a Belgian contract. If your employer offers the service, take it.',
    },
    { type: 'h2', text: 'What to bring from home that you cannot easily buy here' },
    {
      type: 'list',
      items: [
        'Every official document relating to your identity, your family and your qualifications, plus certified translations if you have them.',
        'School reports and vaccination records for children.',
        'A European Health Insurance Card, or equivalent proof of cover, for the gap before registration completes.',
        'A printout of your employment contract and your lease — both get asked for repeatedly in the first month.',
      ],
    },
    {
      type: 'faq',
      items: [
        {
          q: 'How long does commune registration take?',
          a: 'The declaration must be made within eight working days of arrival. The card itself may take longer, and the police verification visit that follows is normal rather than sinister.',
        },
        {
          q: 'Should I use a relocation company?',
          a: 'If your employer pays, yes. If you are paying yourself, it is worth it mainly for housing search and appointment help in the first weeks.',
        },
        {
          q: 'Do I need to speak French or Dutch to move here?',
          a: 'For daily life, no. For administrative appointments, it helps a great deal — see the languages chapter.',
        },
      ],
    },
  ],
};
