import type { Chapter } from './types';

export const links: Chapter = {
  slug: 'links-and-news',
  kicker: 'Links & news',
  title: 'The links worth bookmarking',
  summary:
    'Official portals, the Brussels news outlets worth reading, and the practical services that save you a phone call.',
  reviewed: '2026-12-10',
  icon: 'book',
  blocks: [
    {
      type: 'p',
      text: 'Brussels information is scattered across federal, regional, community and municipal websites, each in its own language and each convinced it is the main one. This is the short list that actually gets used.',
    },
    { type: 'h2', text: 'Official portals' },
    {
      type: 'links',
      items: [
        { label: 'Belgium.be', href: 'https://www.belgium.be/en', note: 'The federal portal — residence, taxes, identity documents, moving to Belgium' },
        { label: 'Brussels Region', href: 'https://be.brussels', note: 'The regional authority and the gateway to all nineteen communes' },
        { label: 'City of Brussels', href: 'https://www.brussel.be', note: 'Registration, appointments and city services' },
        { label: 'FPS Finance', href: 'https://fin.belgium.be/en', note: 'Tax rates, deadlines and declarations' },
        { label: 'MyMinfin', href: 'https://www.myminfin.be', note: 'File and track your tax return online' },
        { label: 'Social security', href: 'https://www.socialsecurity.be', note: 'Your social security record and contributions' },
        { label: 'RIZIV / INAMI', href: 'https://www.inami.fgov.be/en', note: 'What the health system reimburses' },
        { label: 'LEZ Brussels', href: 'https://lez.brussels/lez/en/', note: 'Low emission zone rules and foreign vehicle registration' },
      ],
    },
    { type: 'h2', text: 'Transport' },
    {
      type: 'links',
      items: [
        { label: 'MIVB / STIB', href: 'https://www.stib-mivb.be', note: 'Brussels metro, tram and bus' },
        { label: 'NMBS / SNCB', href: 'https://www.belgiantrain.be/en', note: 'National rail' },
        { label: 'De Lijn', href: 'https://www.delijn.be', note: 'Flemish buses and trams' },
        { label: 'TEC', href: 'https://www.letec.be', note: 'Walloon buses' },
      ],
    },
    { type: 'h2', text: 'News worth reading' },
    {
      type: 'p',
      text: 'Brussels is covered by a handful of outlets that treat the city as a city rather than as a backdrop for European politics. These are the ones residents actually read.',
    },
    {
      type: 'links',
      items: [
        { label: 'The Brussels Times', href: 'https://www.brusselstimes.com', note: 'English-language daily coverage of Belgium and the EU' },
        { label: 'BRUZZ', href: 'https://www.bruzz.be', note: 'Brussels city news in Dutch, with a strong culture and neighbourhood section' },
        { label: 'La Libre Belgique', href: 'https://www.lalibre.be', note: 'One of the established French-language dailies' },
        { label: 'Le Soir', href: 'https://www.lesoir.be', note: 'The other major French-language daily' },
        { label: 'De Standaard', href: 'https://www.standaard.be', note: 'Flemish quality daily' },
        { label: 'Politico Europe', href: 'https://www.politico.eu', note: 'If your interest is the institutions rather than the neighbourhood' },
      ],
    },
    { type: 'h2', text: 'Culture and what is on' },
    {
      type: 'links',
      items: [
        { label: 'Visit Brussels', href: 'https://www.visit.brussels/en', note: 'The official city tourism and events site' },
        { label: 'Bozar', href: 'https://www.bozar.be', note: 'The main fine arts centre, next to the palace' },
        { label: 'La Monnaie / De Munt', href: 'https://www.lamonnaie.be', note: 'The national opera house' },
        { label: 'Flagey', href: 'https://www.flagey.be', note: 'Concerts, cinema and the Sunday market nearby' },
      ],
    },
    { type: 'h2', text: 'Practical services' },
    {
      type: 'links',
      items: [
        { label: 'Notaris.be', href: 'https://www.notaris.be', note: 'Plain-language guides on buying, renting and inheritance' },
        { label: 'Wonen in Brussel', href: 'https://woneninbrussel.be', note: 'Housing rights and rules in the Brussels Region' },
        { label: 'Schola Europaea', href: 'https://www.eursc.eu', note: 'The European Schools, with locations and enrolment' },
        { label: 'Huis van het Nederlands Brussel', href: 'https://www.huisnederlandsbrussel.be', note: 'Dutch courses and language information' },
        { label: 'Maison de la Francité', href: 'https://www.francite.be', note: 'French courses and language information' },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'A note on links',
      text: 'These are the official or established sources. We check them when we review this chapter, but sites move and rules change — if a link is dead or a page contradicts what we wrote, tell us and we will fix it.',
    },
  ],
};
