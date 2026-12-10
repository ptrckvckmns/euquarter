import type { Chapter } from './types';

export const schools: Chapter = {
  slug: 'schools',
  kicker: 'Schools & family',
  title: 'Schools in Brussels, from crèche to the European Baccalaureate',
  summary:
    'The Belgian school system, the four European Schools in Brussels and how enrolment categories work, plus what to do about crèches and waiting lists.',
  reviewed: '2026-12-10',
  icon: 'users',
  blocks: [
    {
      type: 'p',
      text: 'Brussels has an unusually dense school market, and choosing badly is one of the most expensive mistakes a family can make here — not because of fees, but because switching school mid-year is disruptive in a way that renting a different flat is not. It helps to know that there are four parallel systems running in the same city.',
    },
    { type: 'h2', text: 'The four systems' },
    {
      type: 'table',
      head: ['System', 'Language', 'Notes'],
      rows: [
        ['Community education', 'Dutch or French', 'Organised by the Flemish and French Communities respectively. Free, with a nominal fee for supplies and activities.'],
        ['Official subsidised (provincial and municipal)', 'Dutch or French', 'Local authority schools, also essentially free.'],
        ['Free subsidised (confessional and other)', 'Dutch or French', 'Mostly Catholic, though they accept all pupils. The largest single network in French-speaking Belgium.'],
        ['International and European', 'Multilingual', 'Fee-paying, following a foreign curriculum. The European Schools are a distinct category inside this.'],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Free is genuinely free',
      text: 'The Belgian “free” networks (the first three rows) do not charge tuition, including to foreign residents. You pay for meals, some supplies and school trips. This surprises families who arrive expecting international-school fees everywhere.',
    },
    { type: 'h2', text: 'The European Schools' },
    {
      type: 'p',
      text: 'There are four European Schools in Brussels, teaching the curriculum of the intergovernmental Schola Europaea system and awarding the European Baccalaureate. There is a fifth in Belgium, in Mol. Each Brussels school covers a different part of the city, and which one your child is assigned to depends on where you live and which language section has room.',
    },
    {
      type: 'list',
      items: [
        'European School Brussels I — Uccle, with a second site at Berkendael.',
        'European School Brussels II — Woluwe, with an additional site in Evere.',
        'European School Brussels III — Ixelles, close to the European Quarter.',
        'European School Brussels IV — Laeken.',
      ],
    },
    {
      type: 'p',
      text: 'Instruction is in one of several language sections — English, French, German, Dutch and others, depending on the school and year — and pupils take a second language from primary level. The European Baccalaureate is recognised for university admission across the EU and widely outside it.',
    },
    { type: 'h2', text: 'Enrolment categories, and why they matter' },
    {
      type: 'p',
      text: 'Places are allocated by category, and this is the single most important thing to understand about the European Schools. Category I covers children of staff of the EU institutions and of certain other bodies; they have priority and pay reduced fees. Later categories cover children of staff of other organisations and fee-paying pupils with no institutional link. A school can be open to later categories in one year and closed in another, purely because of how many Category I children arrived.',
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'Do not assume a place',
      text: 'Being an EU official does not guarantee a particular school or a particular language section. Apply as early as you are allowed to, and have a second choice ready. Families who arrive in September and start asking in June routinely end up on a waiting list.',
    },
    { type: 'h2', text: 'Crèches and pre-school' },
    {
      type: 'p',
      text: 'Subsidised crèches (milieus / crèches) in Brussels are heavily oversubscribed, and waiting lists are measured in months, not weeks. Put your name down as soon as you know you are moving, ideally before the child is born. Private crèches have shorter lists and much higher fees. The commune where you live can often tell you which crèches have places, and some employers — including the institutions — have their own places.',
    },
    { type: 'h2', text: 'Practical advice from people who did it' },
    {
      type: 'dos',
      title: 'Do',
      items: [
        'Apply to more than one school, and to more than one language section.',
        'Visit in person. Brussels schools vary enormously in atmosphere, and prospectuses do not show it.',
        'Ask about the language support offered to children arriving with little French or Dutch. It varies a great deal between schools.',
        'Ask about the school’s “immersion” or language-adaptation programme if your child is arriving mid-primary.',
        'Keep copies of every school report from your previous country. They are used for placement.',
      ],
    },
    {
      type: 'donts',
      title: "Don't",
      items: [
        'Do not assume the closest school has space, or that the commune will allocate one.',
        'Do not ignore the Dutch-language system because your working language is English or French. Dutch-language schools in Brussels are often excellent and have shorter waiting lists.',
        'Do not wait for your address to be registered before enquiring. Enquiry and enrolment are separate steps.',
      ],
    },
    {
      type: 'faq',
      items: [
        {
          q: 'How many European Schools are in Brussels?',
          a: 'Four: Brussels I in Uccle, Brussels II in Woluwe with a site in Evere, Brussels III in Ixelles, and Brussels IV in Laeken. Belgium also has one in Mol.',
        },
        {
          q: 'Are Belgian public schools free for foreigners?',
          a: 'Yes. The Dutch- and French-language community, municipal and subsidised networks do not charge tuition, regardless of nationality. You still pay for meals, supplies and trips.',
        },
        {
          q: 'What is the European Baccalaureate?',
          a: 'The school-leaving qualification of the European Schools, taught and examined in several languages and recognised for university admission across the EU and beyond.',
        },
      ],
    },
    {
      type: 'links',
      items: [
        { label: 'Schola Europaea', href: 'https://www.eursc.eu/en/European-Schools/locations', note: 'The official European Schools site, with locations and enrolment rules' },
        { label: 'European School Brussels I', href: 'https://www.eeb1.com', note: 'Uccle and Berkendael' },
        { label: 'European School Brussels II', href: 'https://www.eeb2.eu', note: 'Woluwe and Evere' },
        { label: 'European School Brussels III', href: 'https://www.eeb3.eu', note: 'Ixelles' },
        { label: 'European School Brussels IV', href: 'https://www.eeb4.be', note: 'Laeken' },
        { label: 'Onderwijs Vlaanderen', href: 'https://onderwijs.vlaanderen.be', note: 'The Flemish education authority — Dutch-language schools and enrolment' },
        { label: 'Fédération Wallonie-Bruxelles', href: 'https://www.fw-b.be', note: 'The French Community education authority' },
      ],
    },
  ],
};
