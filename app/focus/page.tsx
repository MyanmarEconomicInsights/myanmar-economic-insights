import Link from 'next/link';
import { FOCUS } from '@/lib/focus';
import { FOCUS_MY_TEXT, getT } from '@/lib/i18n';

export const metadata = { title: 'In Focus', description: 'Special reports on scam centres, rare earths and critical minerals, drugs and the illicit economy, and major economic reports on Myanmar.' };

export default async function Page() {
  const t = await getT();
  const my = t.lang === 'my';
  return (
    <div className="panel">
      <h1 style={{ marginTop: 0 }}>{t.in_focus}</h1>
      <p className="dek">{t.focus_dek}</p>
      <ul className="list">
        {FOCUS.map((f) => {
          const tr = my ? FOCUS_MY_TEXT[f.key] : undefined;
          return (
            <li key={f.key}><Link href={`/focus/${f.key}`}>{tr?.name ?? f.name}</Link><div className="dek" style={{ margin: '4px 0 0' }}>{tr?.short ?? f.short}</div></li>
          );
        })}
      </ul>
    </div>
  );
}
