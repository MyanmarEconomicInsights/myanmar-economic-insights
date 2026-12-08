import Link from 'next/link';
import { getIndicatorSeries } from '@/lib/data';
import { getT } from '@/lib/i18n';
import { shortDate } from './util';

/** Home: small box under the prices panel — ships due at Yangon port (VesselFinder's free "expected ships" list,
 *  monitor_indicators key 'ships_due' + 'ships_due_by_type', location 'Yangon' / 'Yangon → <type>'),
 *  plus the Port Authority's monthly container-ship count (key 'yangon_port_container_ships'). */
const TYPES = [
  { loc: 'Yangon → Container', en: 'container', my: 'ကွန်တိန်နာ' },
  { loc: 'Yangon → General cargo', en: 'cargo', my: 'ကုန်တင်' },
  { loc: 'Yangon → Tanker', en: 'tanker', my: 'ဆီတင်' },
  { loc: 'Yangon → Bulk', en: 'bulk', my: 'အစုလိုက်ကုန်' },
];

export default async function ShipsBox() {
  const t = await getT();
  const my = t.lang === 'my';
  const [due, monthly, ...types] = await Promise.all([
    getIndicatorSeries('ships_due', 'Yangon', 1),
    getIndicatorSeries('yangon_port_container_ships', 'Yangon', 2),
    ...TYPES.map((x) => getIndicatorSeries('ships_due_by_type', x.loc, 1)),
  ]);
  const last = due.at(-1);
  const m = monthly.at(-1);
  if (!last && !m) return null;
  const eta = last?.note?.match(/ETA ([^;]+)/)?.[1];
  const parts = TYPES.map((x, i) => ({ ...x, r: types[i].at(-1) }))
    .filter((x) => x.r && last && x.r.observed_on === last.observed_on && x.r.value > 0);
  const month = m ? new Date(m.observed_on + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }) : '';
  return (
    <section className="panel fl-box" style={{ borderTop: '4px solid var(--cat-trade)' }} title={last?.note ?? undefined}>
      <p className="fl-t">⚓ {my ? 'ရန်ကုန်ဆိပ်ကမ်း ဝင်မည့်သင်္ဘော' : 'Ships due at Yangon port'}</p>
      {last && (
        <p className="fl-v">
          <b>{last.value.toLocaleString('en-US')}</b>{eta ? ` (${eta})` : ''}
          {parts.length > 0 && ': ' + parts.map((x) => `${x.r!.value} ${my ? x.my : x.en}`).join(' · ')}
        </p>
      )}
      {m && (
        <p className="fl-v">
          {my ? 'ကွန်တိန်နာသင်္ဘော တစ်လ' : 'Container ships a month'}: <b>{m.value}</b> {my ? '' : 'in'} {month}{monthly.length > 1 ? ` (${monthly[0].value} ${my ? 'ယခင်လ' : 'month before'})` : ''}
        </p>
      )}
      <p className="fl-s">
        {last ? `VesselFinder, ${shortDate(last.observed_on)}` : ''}{last && m ? ' · ' : ''}{m ? (my ? 'ဆိပ်ကမ်းအာဏာပိုင် (စစ်ကောင်စီ ဒေတာ)' : 'Port Authority (military data)') : ''} · <Link href="/data?q=ships">{my ? 'အသေးစိတ် →' : 'Details →'}</Link>
      </p>
    </section>
  );
}
