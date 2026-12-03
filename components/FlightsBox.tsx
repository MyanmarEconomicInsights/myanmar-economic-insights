import Link from 'next/link';
import { getIndicatorSeries } from '@/lib/data';
import { getT } from '@/lib/i18n';
import { shortDate } from './util';

/** Home: small box under the kyat chart — international departures in the last 7 days
 *  (monitor_indicators key 'intl_flights_weekly', one row per airport per weekly check). */
const AIRPORTS = [
  { loc: 'Yangon', my: 'ရန်ကုန်' },
  { loc: 'Mandalay', my: 'မန္တလေး' },
  { loc: 'Naypyitaw', my: 'နေပြည်တော်' },
];

const fmtRange = (end: string) => {
  // the 7 days before the check date
  const d = new Date(end + 'T00:00:00Z');
  const to = new Date(d.getTime() - 86400000), from = new Date(d.getTime() - 7 * 86400000);
  const iso = (x: Date) => x.toISOString().slice(0, 10);
  return `${shortDate(iso(from))}–${shortDate(iso(to))}`;
};

export default async function FlightsBox() {
  const t = await getT();
  const my = t.lang === 'my';
  const rows = await Promise.all(AIRPORTS.map(async (a) => ({ ...a, last: (await getIndicatorSeries('intl_flights_weekly', a.loc, 1)).at(-1) })));
  const have = rows.filter((r) => r.last);
  if (!have.length) return null;
  const ygn = rows[0].last;
  const latest = have.map((r) => r.last!.observed_on).sort().at(-1)!;
  return (
    <section className="panel fl-box" style={{ borderTop: '4px solid var(--cat-business)' }} title={ygn?.note ?? undefined}>
      <p className="fl-t">✈ {my ? 'နိုင်ငံတကာ လေယာဉ်ခရီးစဉ်၊ ပြီးခဲ့သည့် ၇ ရက်' : 'International flights, last 7 days'}</p>
      <p className="fl-v">
        {rows.map((r, i) => (
          <span key={r.loc}>
            {i > 0 && ' · '}
            {my ? r.my : r.loc} <b>{r.last ? r.last.value.toLocaleString('en-US') : '–'}</b>
            {i === 0 && r.last && r.last.value >= 14 && <span className="fl-d"> (~{Math.round(r.last.value / 7)}{my ? ' တစ်ရက်' : '/day'})</span>}
          </span>
        ))}
      </p>
      <p className="fl-s">
        {my ? 'ထွက်ခွာ' : 'Departures'}, Flightradar24, {fmtRange(latest)} · <Link href="/data?q=international%20flights">{my ? 'အသေးစိတ် →' : 'By destination →'}</Link>
      </p>
    </section>
  );
}
