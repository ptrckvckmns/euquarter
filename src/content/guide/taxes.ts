import type { Chapter } from './types';

export const taxes: Chapter = {
  slug: 'taxes',
  kicker: 'Tax & money',
  title: 'Taxes, for employees and for EU staff',
  summary:
    'How Belgian income tax is calculated, what an employee actually takes home, and why an EU official’s salary is not taxed by Belgium at all — plus the parts of their finances that still are.',
  reviewed: '2026-12-10',
  icon: 'graph',
  blocks: [
    {
      type: 'p',
      text: 'There is no single answer to “how much tax do I pay in Brussels”, because the European Quarter contains two entirely different tax regimes living side by side. Salaried employees of Belgian and foreign companies pay Belgian income tax. Officials and other staff of the EU institutions do not — their salary is exempt from national tax under the Protocol on Privileges and Immunities. That single fact causes most of the confusion, and a fair amount of resentment.',
    },
    { type: 'h2', text: 'If you work for a Belgian employer' },
    {
      type: 'p',
      text: 'Income tax is withheld monthly from your salary (the “précompte professionnel” / “bedrijfsvoorheffing”), so most people never fill in a full calculation themselves. On top of income tax you pay social security contributions of roughly 13 percent of gross salary, which fund pensions, health insurance and unemployment. The figure you negotiate is gross; what lands in your account is typically around 60 to 65 percent of it, depending on your situation.',
    },
    {
      type: 'table',
      head: ['Bracket (income year 2026)', 'Rate'],
      rows: [
        ['Up to €16,720', '25%'],
        ['€16,720 – €29,510', '40%'],
        ['€29,510 – €51,070', '45%'],
        ['Above €51,070', '50%'],
      ],
    },
    {
      type: 'p',
      text: 'Those are the federal rates. On top of the federal tax you pay a municipal surcharge — the “centimes additionnels” — which varies by commune and typically adds around seven percent to the federal amount. The tax-free allowance (the “belastingvrije som”) is indexed every year and sits around €11,550 for income year 2026; it is not a deduction from income but a slice taxed at zero.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Rates change, thresholds get indexed',
      text: 'The brackets above are for income year 2026 (assessment year 2027) and are indexed annually. Treat any figure on this page as a starting point for your own calculation, not as your final bill.',
    },
    { type: 'h2', text: 'If you work for an EU institution' },
    {
      type: 'p',
      text: 'Officials and other servants of the EU institutions pay no Belgian income tax on their EU salary. The reasoning is not a perk invented in Brussels: if each member state taxed its own nationals’ EU salaries, officials would be treated differently depending on nationality, so the treaties put the salary outside national tax and the Union taxes it itself.',
    },
    {
      type: 'list',
      items: [
        'The EU salary is subject to a EU-level tax, deducted at source by the institution, plus a solidarity levy.',
        'The exemption covers the salary paid by the institution. It does not automatically cover everything else you earn.',
        'Rental income from property you own in Belgium, Belgian savings and investment income, and a working spouse’s Belgian salary all remain within the Belgian system.',
        'You may still have an obligation to file a Belgian tax return — if only to declare income that is not exempt. Assuming “I am exempt so I never file” is a common and expensive error.',
      ],
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'The exemption is narrower than the rumour',
      text: '“EU officials pay no tax” is only true of the salary. If you own property here, have Belgian savings or have a partner working locally, part of your household is inside the Belgian system and the declaration still matters.',
    },
    { type: 'h2', text: 'Expat tax regime' },
    {
      type: 'p',
      text: 'Belgium has a special tax status for certain incoming executives and specialists (“expat status”, formerly the “regime for foreign executives”). It can substantially reduce Belgian tax on the salary for a limited number of years, but it is granted to the employer’s application, is capped, and the conditions have changed several times. It is not something you claim on a form — your employer has to have arranged it before you arrive.',
    },
    { type: 'h2', text: 'Practical things that catch people out' },
    {
      type: 'dos',
      title: 'Do',
      items: [
        'Keep every payslip. They are the evidence base for your declaration and for any mortgage application.',
        'Register for a Belgian tax number through your commune; it arrives with your registration.',
        'File even in a year where you think you owe nothing. Late or missing declarations attract penalties that dwarf the tax.',
        'If your situation is cross-border — a partner in another country, property abroad — use an accountant for the first year at least.',
      ],
    },
    {
      type: 'donts',
      title: "Don't",
      items: [
        'Do not assume your employer has handled your personal declaration. They withhold tax; they do not file for you.',
        'Do not ignore a letter from the tax administration because it is in French or Dutch. It has deadlines attached.',
        'Do not transfer a large sum into Belgium without being able to explain where it came from.',
      ],
    },
    {
      type: 'faq',
      items: [
        {
          q: 'Do EU officials pay Belgian tax?',
          a: 'Not on their EU salary. That salary is exempt from national tax under the Protocol on Privileges and Immunities and is taxed at EU level instead. Other income — property, savings, a spouse’s Belgian salary — is generally still within the Belgian system.',
        },
        {
          q: 'How much is taken off a Belgian salary?',
          a: 'Roughly 13 percent in social contributions, then progressive income tax from 25 to 50 percent plus a municipal surcharge. A gross salary commonly nets around 60 to 65 percent.',
        },
        {
          q: 'Do I have to file a tax return?',
          a: 'Usually yes, at least once, and often annually. The obligation depends on your income and household situation, not only on your employer.',
        },
      ],
    },
    {
      type: 'links',
      items: [
        { label: 'FPS Finance', href: 'https://fin.belgium.be/en', note: 'The Belgian tax administration — official rates, deadlines and forms' },
        { label: 'TaxWeb / MyMinfin', href: 'https://www.myminfin.be', note: 'File and track your declaration online' },
        { label: 'Staff of an international organisation', href: 'https://fin.belgium.be/en/private-individuals/international/living-working-belgium-abroad/staff-international-organisation', note: 'The tax office’s own page on EU and international staff' },
      ],
    },
  ],
};
