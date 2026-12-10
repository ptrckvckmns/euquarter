import type { Chapter } from './types';

export const money: Chapter = {
  slug: 'money-and-daily-life',
  kicker: 'Money & daily life',
  title: 'Banks, bills, doctors and the practicalities nobody explains',
  summary:
    'Opening a Belgian account, what the utilities contracts mean, how the doctor system works, and the small daily habits that differ from home.',
  reviewed: '2026-12-10',
  icon: 'card',
  blocks: [
    {
      type: 'p',
      text: 'Belgium is a country where the administration is thorough and the daily life is informal. The friction is almost never in the shops or the restaurants — it is in the accounts, the contracts and the appointments. Get those four things right in the first month and the rest settles.',
    },
    { type: 'h2', text: 'Opening a bank account' },
    {
      type: 'p',
      text: 'You can open a Belgian account as a non-resident, but most banks ask for proof of address or an employment contract. Bring your passport, your lease or registration, and your contract. Accounts are usually current accounts with a debit card; credit cards are less central here than in some countries, and many payments run on Bancontact, the domestic debit scheme.',
    },
    {
      type: 'list',
      items: [
        'Bancontact is accepted almost everywhere; some small shops take nothing else.',
        'Mobile payment is widespread — Payconiq is the common Belgian app.',
        'Bank transfers are the norm for rent, utilities and tradespeople.',
        'Ask explicitly about the monthly account fee. Some “free” accounts are free only under conditions.',
      ],
    },
    { type: 'h2', text: 'Utilities' },
    {
      type: 'p',
      text: 'In a rented flat, electricity and gas are usually in the tenant’s name, and you choose your supplier rather than inheriting one. The distribution network is fixed by where you live; only the supplier is a choice. Compare before you sign — the difference between the cheapest and the default supplier is real money over a winter.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Take a meter reading on day one',
      text: 'Photograph the electricity and gas meters on the day you get the keys, with the date visible, and send the readings to the supplier. Without that, you can be billed for the previous tenant’s consumption.',
    },
    {
      type: 'p',
      text: 'Water is billed by the regional operator and is tied to the address rather than chosen. Internet and mobile are a competitive market with annual contract terms; check whether the contract auto-renews, because most do.',
    },
    { type: 'h2', text: 'Doctors and the health system' },
    {
      type: 'p',
      text: 'Belgian healthcare works on a reimbursement model. You pay the doctor, then your health fund returns most of it. General practitioners usually work by appointment now, and many have lists that are closed to new patients — so register with one before you need one, exactly as you would with a dentist.',
    },
    {
      type: 'list',
      items: [
        'A “médecin traitant” / “huisarts” (GP) is your entry point. Register with one early.',
        'Specialists usually require a referral letter for the best reimbursement rate.',
        'Hospital emergency departments are for emergencies. For evenings and weekends there are GP duty services.',
        'Pharmacies are numerous and rotate for night duty; the rota is posted on the door.',
      ],
    },
    { type: 'h2', text: 'Small daily differences' },
    {
      type: 'dos',
      title: 'Do',
      items: [
        'Greet shopkeepers when you enter a small shop. It is expected, and its absence reads as rude.',
        'Carry some cash for small purchases and markets.',
        'Expect shops to close on Sundays, with exceptions around the stations and the centre.',
        'Ask for the “ticket de caisse” if you might need to return something.',
        'Learn the recycling rules for your commune — the collection days and the bag colours differ per municipality, and getting it wrong means your bag is left on the pavement.',
      ],
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'Recycling is not uniform',
      text: 'Blue bags, yellow bags, green bags, and separate glass and paper collection — the rules and the collection days are set per commune. Ask your commune or your landlord on day one, and put the collection calendar on the fridge. A wrongly sorted bag is simply not collected.',
    },
    {
      type: 'faq',
      items: [
        {
          q: 'Can I open a Belgian bank account before I arrive?',
          a: 'Some banks allow it online with a passport and a contract, but most want proof of a Belgian address. In practice, most people open one in the first week after registering.',
        },
        {
          q: 'Do I need to register with a doctor?',
          a: 'Not legally, but practically yes. Many GP practices have closed lists, so it is much easier to join one while healthy than to find one in an emergency.',
        },
        {
          q: 'What is Bancontact?',
          a: 'The Belgian domestic debit card scheme. It is accepted almost everywhere, including many places that do not take credit cards.',
        },
      ],
    },
  ],
};
