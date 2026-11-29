import Link from 'next/link';
import { CATEGORIES, CATEGORY_ORDER } from '@/lib/categories';
import type { Highlight } from '@/lib/data';
import type { CategoryKey } from '@/lib/types';
import { getT, tw, type Lang } from '@/lib/i18n';
import CategoryTag from './CategoryTag';
import { shortDate } from './util';

/** Full detail for the hover tooltip (and screen readers), so the card itself stays one short item per line. */
const detail = (h: Highlight, lang: Lang) => [
  `${tw(lang, h.label)}: ${h.value}`,
  h.change ? `${h.change.pct >= 0 ? 'up' : 'down'} ${Math.abs(h.change.pct).toFixed(0)}% since ${shortDate(h.change.since)}` : h.sub,
  `Source: ${h.source}${h.date ? `, ${shortDate(h.date)}` : ''}`,
].filter(Boolean).join(' · ');

/** Key indicators: one compact card per area, 3 bullets each (Zaw chose Option A, 23 Nov): number + label, then one small grey line (change, note, or source). Hover for the full source. */
export default async function AreaHighlights({ data }: { data: Record<CategoryKey, Highlight[]> }) {
  const t = await getT();
  return (
    <div className="areas">
      {CATEGORY_ORDER.map((k) => (
        <section key={k} className="area" style={{ borderTopColor: `var(--cat-${k})` }}>
          <Link href={`/c/${CATEGORIES[k].slug}`} className="area-head"><CategoryTag k={k} short /></Link>
          <ul>
            {data[k].slice(0, 3).map((h) => (
              <li key={h.label} title={detail(h, t.lang)} className={h.level ? `lvl-${h.level}` : undefined}>
                {h.level ? (
                  // Trade and Conflict rows use the same format as the figure cards (Zaw, 30 Nov): bullet, bold place, what happened, grey source and date.
                  <>
                    <b className="area-val">{h.label}</b> <span className="area-lbl">{h.value}</span>
                    <span className="area-sub">{[h.source, h.date && !/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/.test(h.source) && shortDate(h.date)].filter(Boolean).join(', ')}</span>
                  </>
                ) : (
                  <>
                    <b className="area-val">{h.value}</b> <span className="area-lbl">{tw(t.lang, h.label)}</span>
                    {h.change && Math.round(h.change.pct) !== 0 ? (
                      <span className={`area-sub ${h.change.bad ? 'bad' : 'good'}`}>
                        <span aria-hidden>{h.change.pct >= 0 ? '↑' : '↓'}</span> {Math.abs(h.change.pct).toFixed(0)}% {t.lang === 'my' ? `(${shortDate(h.change.since)} ${t.since})` : `since ${shortDate(h.change.since)}`}
                      </span>
                    ) : (
                      <span className="area-sub">{h.sub ?? `${h.source}${h.date ? `, ${shortDate(h.date)}` : ''}`}</span>
                    )}
                  </>
                )}
              </li>
            ))}
            {!data[k].length && <li className="area-lbl">{t.no_fig}</li>}
          </ul>
          <Link href={`/c/${CATEGORIES[k].slug}`} className="area-more">{t.sources_detail}</Link>
        </section>
      ))}
    </div>
  );
}
