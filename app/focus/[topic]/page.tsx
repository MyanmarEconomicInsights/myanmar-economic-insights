import Link from 'next/link';
import { notFound } from 'next/navigation';
import InFocusRail from '@/components/InFocusRail';
import { periodLabel } from '@/components/PostMeta';
import { FOCUS, byDate, fmtDate, getFocusCoverage, getFocusItems } from '@/lib/focus';
import { FOCUS_MY_TEXT, getT } from '@/lib/i18n';

export const revalidate = 300;

type Props = { params: Promise<{ topic: string }> };

export async function generateMetadata({ params }: Props) {
  const { topic } = await params;
  const t = FOCUS.find((x) => x.key === topic);
  return t ? { title: `In Focus: ${t.name}`, description: t.short } : {};
}

export default async function FocusPage({ params }: Props) {
  const { topic } = await params;
  const t = FOCUS.find((x) => x.key === topic);
  if (!t) notFound();
  const [items, coverage, d] = await Promise.all([getFocusItems(t.key), getFocusCoverage(t), getT()]);
  const tr = d.lang === 'my' ? FOCUS_MY_TEXT[t.key] : undefined;
  const figures = items.filter((i) => i.kind === 'figure');
  const reports = items.filter((i) => i.kind === 'report').sort(byDate);
  return (
    <div className="grid">
      <div>
        <div className="panel">
          <p className="section-title"><Link href="/focus" style={{ color: 'inherit' }}>{d.in_focus}</Link></p>
          <h1 style={{ marginTop: 0 }}>{tr?.name ?? t.name}</h1>
          <p className="dek" style={{ marginBottom: 0 }}>{tr?.intro ?? t.intro}</p>
        </div>
        {figures.length > 0 && (
          <section className="panel">
            <p className="section-title">{d.key_numbers}</p>
            <div className="focus-figs">
              {figures.map((f) => (
                <div key={f.title} className="desk" style={{ borderTopColor: 'var(--cat-conflict)' }}>
                  <div className="val">{f.value}</div>
                  <p className="lbl">{f.title}</p>
                  <div className="src">{f.url ? <a href={f.url}>{f.org}</a> : f.org}{f.published_on ? `, ${fmtDate(f.published_on)}` : ''}</div>
                </div>
              ))}
            </div>
          </section>
        )}
        <section className="panel">
          <p className="section-title">{d.latest_reports}</p>
          {reports.length ? (
            <ul className="list">
              {reports.map((r) => (
                <li key={r.title}>
                  <div className="kicker">{r.org}{r.published_on ? ` · ${fmtDate(r.published_on)}` : ''}</div>
                  {r.url ? <a href={r.url}>{r.title}</a> : <b>{r.title}</b>}
                  {r.summary && <div className="dek" style={{ margin: '4px 0 0' }}>{r.summary}</div>}
                </li>
              ))}
            </ul>
          ) : <p className="kicker">{d.reports_soon_full}</p>}
        </section>
        <section className="panel">
          <p className="section-title">{d.from_coverage}</p>
          {coverage.length ? (
            <ul className="list">
              {coverage.map((e, i) => (
                <li key={i}>
                  <div className="kicker">{periodLabel(e.post)}</div>
                  <Link href={`/p/${e.post.slug}`}>{e.value ? `${e.value}: ` : ''}{e.label}</Link>
                </li>
              ))}
            </ul>
          ) : <p className="kicker">{d.nothing_short}</p>}
        </section>
      </div>
      <aside><InFocusRail /></aside>
    </div>
  );
}
