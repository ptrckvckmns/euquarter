import type { Block } from '@/content/guide/types';

/*
 * One renderer for every block type in the guide. Keeping this in one file
 * means the content stays plain data and the pages stay generic.
 */

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m4 10.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cross() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-ink-soft" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" strokeLinecap="round" />
    </svg>
  );
}

/** Strip the scheme so the domain is visible without shouting. */
function displayUrl(href: string) {
  return href.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export function GuideBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return <p className="prose-guide-p">{block.text}</p>;

    case 'h2':
      return (
        <h2 className="mt-11 mb-4 font-display text-2xl leading-snug text-ink">
          <span className="mr-3 inline-block h-[2px] w-6 translate-y-[-0.35em] rounded-full bg-green-bright align-middle" aria-hidden="true" />
          {block.text}
        </h2>
      );

    case 'list':
      return (
        <ul className="my-5 space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink-soft">
              <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-green-bright" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case 'dos':
    case 'donts': {
      const isDo = block.type === 'dos';
      return (
        <div
          className={`my-7 rounded-xl border p-5 sm:p-6 ${
            isDo ? 'border-green-bright/40 bg-green-bright/[0.055]' : 'border-line bg-paper-dim/40'
          }`}
        >
          <p className={`text-[0.7rem] font-semibold uppercase tracking-[0.14em] ${isDo ? 'text-green' : 'text-ink-soft'}`}>
            {block.title ?? (isDo ? 'Do' : "Don't")}
          </p>
          <ul className="mt-3 space-y-2.5">
            {block.items.map((item) => (
              <li key={item} className="flex gap-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
                {isDo ? <Check /> : <Cross />}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    case 'steps':
      return (
        <ol className="my-6 space-y-4">
          {block.items.map((item, index) => (
            <li key={item} className="flex gap-4">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-green text-xs font-bold text-white">
                {index + 1}
              </span>
              <span className="pt-0.5 text-[0.95rem] leading-relaxed text-ink-soft">{item}</span>
            </li>
          ))}
        </ol>
      );

    case 'table':
      return (
        <div className="my-7 -mx-1 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-green-bright/50">
                {block.head.map((cell) => (
                  <th key={cell} scope="col" className="px-2 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-green">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join('|')} className="border-b border-line align-top">
                  {row.map((cell, index) => (
                    <td
                      key={`${cell}-${index}`}
                      className={`px-2 py-3 leading-relaxed ${index === 0 ? 'font-medium text-ink' : 'text-ink-soft'}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'links':
      return (
        <ul className="my-6 divide-y divide-line rounded-xl border border-line bg-white">
          {block.items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 px-5 py-3.5 no-underline transition-colors hover:bg-green-bright/[0.06]"
              >
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink group-hover:text-green">{item.label}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-ink-soft">
                    {item.note ? `${item.note} — ` : ''}
                    <span className="text-ink-soft/60">{displayUrl(item.href)}</span>
                  </span>
                </span>
                <svg viewBox="0 0 24 24" className="mt-1 h-4 w-4 shrink-0 text-ink-soft/50 transition-colors group-hover:text-green" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      );

    case 'callout':
      return (
        <aside
          className={`my-7 rounded-xl border-l-[3px] p-5 ${
            block.tone === 'warn'
              ? 'border-l-ink bg-paper-dim/50'
              : 'border-l-green-bright bg-green-bright/[0.05]'
          }`}
        >
          <p className={`text-[0.7rem] font-semibold uppercase tracking-[0.13em] ${block.tone === 'warn' ? 'text-ink' : 'text-green'}`}>
            {block.title}
          </p>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{block.text}</p>
        </aside>
      );

    case 'faq':
      return (
        <div className="my-7 divide-y divide-line border-y border-line">
          {block.items.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="flex cursor-pointer items-start justify-between gap-4 text-[0.95rem] font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <svg viewBox="0 0 24 24" className="mt-1 h-4 w-4 shrink-0 text-green transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="mt-2.5 pr-8 text-[0.95rem] leading-relaxed text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
      );

    default:
      return null;
  }
}
