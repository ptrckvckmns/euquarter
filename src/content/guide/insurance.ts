import type { Chapter } from './types';

export const insurance: Chapter = {
  slug: 'insurance',
  kicker: 'Insurance',
  title: 'Which insurance you actually need',
  summary:
    'Health cover, home contents, family liability and legal aid — what is compulsory in Belgium, what is genuinely worth having, and the one policy newcomers most often forget.',
  reviewed: '2026-12-10',
  icon: 'shield',
  blocks: [
    {
      type: 'p',
      text: 'Belgium does not have a single “you must buy this” insurance list. It has one compulsory policy for households, one for drivers, and a health system that expects you to join a fund. Everything else is optional but a few optional ones are close to essential in practice.',
    },
    {
      type: 'table',
      head: ['Policy', 'Compulsory?', 'Who needs it'],
      rows: [
        ['Family liability (familiale / burgerlijke aansprakelijkheid)', 'Effectively yes', 'Every household. Covers damage you or your children cause to others — a broken window, a flooded neighbour, a cyclist you knock over.'],
        ['Motor third-party liability', 'Yes, by law', 'Anyone with a registered vehicle. Separate from the “omnium” full cover.'],
        ['Health insurance via a mutualité / ziekenfonds', 'Yes, in practice', 'Everyone. It is how the reimbursement of medical costs works in Belgium.'],
        ['Home contents (incendie / brandverzekering)', 'Not by law, but by contract', 'Most leases require fire cover. Covers contents and, often, water damage and theft.'],
        ['Legal aid (assistance juridique)', 'No', 'Tenants, in particular. Cheap, and it covers exactly the disputes rentals generate.'],
        ['Travel and cancellation', 'No', 'Anyone travelling outside the EU, or booking holidays far ahead.'],
      ],
    },
    { type: 'h2', text: 'Health cover' },
    {
      type: 'p',
      text: 'Belgian health insurance runs through a mutualité (in French) or ziekenfonds (in Dutch) — private non-profit funds that reimburse most of your medical costs through the national health system. You join one, you pay a quarterly membership, and you get a large part of doctor and hospital bills back. There are several funds and they differ in extra services rather than in the core cover, which is set nationally.',
    },
    {
      type: 'p',
      text: 'If you work in Belgium, your employer registers you and the contributions come out of your salary automatically. If you are self-employed, you join a fund that also handles your social contributions. If you arrive without a job, you may need to prove you have cover — a European Health Insurance Card covers temporary stays, not settlement.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'The hospital gap',
      text: 'Reimbursement covers most of a hospital stay but not all of it: single rooms, some implants and above-standard fees fall outside. A cheap hospitalisation supplement policy closes that gap, and it is the policy most worth comparing on price.',
    },
    { type: 'h2', text: 'Household liability: the one people forget' },
    {
      type: 'p',
      text: 'Family liability insurance is technically optional, but in practice everyone has it and landlords increasingly ask for proof. It covers damage caused by you, your household and your children to third parties — including your landlord’s property. Without it, a small accident becomes a personal bill, and in a building with shared pipes that happens more often than you would think.',
    },
    { type: 'h2', text: 'Home contents and fire' },
    {
      type: 'p',
      text: 'Fire insurance is not imposed by law, but almost every lease requires the tenant to hold it and to prove it annually. A standard policy usually bundles fire, water damage, theft and glass. Read the exclusions: theft cover often requires visible signs of forced entry, and water damage frequently excludes slow leaks that were visible for weeks.',
    },
    {
      type: 'dos',
      title: 'Do',
      items: [
        'Ask for the policy documents in English if your French or Dutch is not there yet — the major insurers provide them.',
        'Declare the real value of your contents. Under-insuring to save a few euros is how claims get proportionally reduced.',
        'Photograph your flat and your possessions once, and store the photos outside the flat.',
        'Tell your insurer when you move. Cover is address-specific.',
      ],
    },
    {
      type: 'faq',
      items: [
        {
          q: 'Is fire insurance legally required in Belgium?',
          a: 'No, not by law. But most leases require the tenant to hold it, and landlords routinely ask for an annual certificate, so in practice it is required by contract.',
        },
        {
          q: 'Can I keep my home insurance from my previous country?',
          a: 'Generally no. Policies are tied to the property’s location, so a Belgian address needs a Belgian policy.',
        },
        {
          q: 'What is the “omnium”?',
          a: 'Full or partial comprehensive motor cover, on top of the compulsory third-party liability. It is optional and priced on the vehicle, not on the driver’s nationality.',
        },
      ],
    },
    { type: 'h2', text: 'Where to compare and read up' },
    {
      type: 'links',
      items: [
        { label: 'FSMA', href: 'https://www.fsma.be/en', note: 'The financial regulator — check that an insurer is authorised before you sign' },
        { label: 'Assuralia', href: 'https://www.assuralia.be', note: 'The Belgian insurers’ federation, with consumer information' },
        { label: 'RIZIV / INAMI', href: 'https://www.inami.fgov.be/en', note: 'The national health and disability insurance institute — what is reimbursed' },
      ],
    },
  ],
};
