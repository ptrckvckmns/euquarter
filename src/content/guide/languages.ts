import type { Chapter } from './types';

export const languages: Chapter = {
  slug: 'languages',
  kicker: 'Languages',
  title: 'French, Dutch, English — and which one to learn',
  summary:
    'Brussels is officially bilingual, practically multilingual, and quietly English. Here is what that means for work, school, paperwork and daily life, plus where to learn.',
  reviewed: '2026-12-10',
  icon: 'globe',
  blocks: [
    {
      type: 'p',
      text: 'Brussels is a bilingual city in law and a trilingual city in practice. French and Dutch both have official status, English is the working language of a large part of the population, and in the European Quarter you will hear all three plus several more on any given Tuesday. That is liberating for a newcomer and mildly confusing when you need a plumber.',
    },
    { type: 'h2', text: 'What is actually official' },
    {
      type: 'p',
      text: 'French and Dutch are the two official languages of the Brussels-Capital Region. Public services must serve you in either, street names appear in both, and official documents exist in both. This is not decoration: you have a right to be served in Dutch, and the commune must provide it.',
    },
    {
      type: 'p',
      text: 'English has no official status. It is nonetheless the lingua franca of the institutions, of much of the private sector, and of the international community that clusters around Schuman and Luxembourg.',
    },
    {
      type: 'table',
      head: ['Language', 'Status', 'Where you need it'],
      rows: [
        ['French', 'Official', 'Everyday life, shops, tradespeople, most local administration, most local media'],
        ['Dutch', 'Official', 'Administration on request, and the Flemish-facing world: some schools, some services, northern commutes'],
        ['English', 'None, but dominant among internationals', 'Work in the institutions and many companies, schools, the international social scene'],
        ['German', 'Official at federal level only', 'Rarely needed in Brussels'],
      ],
    },
    { type: 'h2', text: 'Which one should you learn?' },
    {
      type: 'p',
      text: 'If you live in Brussels and are staying more than a year, learn French. It is the majority language of the city, it is what the shopkeeper, the electrician and the receptionist default to, and it unlocks local life in a way English never quite does. Dutch is the better long-term investment only if your life is pointed north — a job in Flanders, a Dutch-language school, or a Flemish partner.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Learning the local language changes your experience',
      text: 'People who never learn French tend to live in an international bubble that works perfectly well but is narrower than it needs to be. Even basic French, at the level of a market conversation, changes how the city treats you.',
    },
    { type: 'h2', text: 'Language courses' },
    {
      type: 'list',
      items: [
        'Français Langue Étrangère (FLE) at the promotion sociale centres, including the EPFC — cheap, evening-based, and designed for adults.',
        'Dutch courses through the CVO network, which also runs Dutch-language courses for non-native speakers.',
        'Language courses at the Maison de la Francité and at the Huis van het Nederlands — both are the official information points for their language.',
        'Alliance Française and the Goethe-Institut for a more formal, internationally recognised route.',
        'Language exchanges in bars around the quarter — cheap, social, and a good way to meet people. The Belgian trick is to arrive with a specific goal rather than to “practise”.',
      ],
    },
    { type: 'h2', text: 'Languages at work' },
    {
      type: 'p',
      text: 'In the EU institutions, the working languages are French, English and German, with English increasingly dominant in practice. For competition exams, the language requirements are specific and worth reading carefully — eligibility can hinge on which language you sat the test in.',
    },
    {
      type: 'p',
      text: 'In the Belgian private sector, French or Dutch plus English is the standard expectation. A third language is often what turns an application into an interview.',
    },
    { type: 'h2', text: 'Languages at school' },
    {
      type: 'p',
      text: 'Belgian schools teach a second national language from primary school, and the European Schools teach a second language from the earliest years too. For a child arriving with no French or Dutch, ask specifically about language-support programmes — provision varies enormously between schools, and it is the difference between a hard year and a manageable one.',
    },
    {
      type: 'faq',
      items: [
        {
          q: 'Do I need French to live in Brussels?',
          a: 'Not to survive — you can function in English for years. But learning at least basic French is what turns living here into something other than living in an international bubble.',
        },
        {
          q: 'Is Brussels officially bilingual?',
          a: 'Yes. French and Dutch are both official languages of the Brussels-Capital Region, and public services must serve you in either.',
        },
        {
          q: 'Which language should I learn first, French or Dutch?',
          a: 'French, for most people living in Brussels. Dutch is the better investment if your life points towards Flanders or a Dutch-language school.',
        },
      ],
    },
    {
      type: 'links',
      items: [
        { label: 'Maison de la Francité', href: 'https://www.francite.be', note: 'Information point for French in Brussels' },
        { label: 'Huis van het Nederlands Brussel', href: 'https://www.huisnederlandsbrussel.be', note: 'Official information point for Dutch courses in Brussels' },
        { label: 'EPFC', href: 'https://www.epfc.eu', note: 'Adult education centre with French courses for non-native speakers' },
      ],
    },
  ],
};
