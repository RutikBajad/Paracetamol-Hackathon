import { useState } from 'react';
import { Area, AreaChart, CartesianGrid, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function AdmissionTrendChart({ datasets }) {
  const [range, setRange] = useState('7D');
  const data = datasets[range];

  return (
    <article className="spatial-panel flex flex-col justify-between gap-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-lg xl:col-span-7">
      <header className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">Patient Admissions Trend</h2>
          <p className="font-body text-body-sm text-on-surface-variant">Daily admissions vs. illustrative intake volume</p>
        </div>
        <div className="flex items-center gap-gutter-md">
          <div className="hidden items-center gap-gutter-md sm:flex">
            <span className="flex items-center gap-1.5 font-body text-body-sm text-on-surface-variant"><span className="h-2.5 w-2.5 rounded-full bg-primary" />Actual</span>
            <span className="flex items-center gap-1.5 font-body text-body-sm text-on-surface-variant"><span className="h-2.5 w-2.5 rounded-full bg-secondary" />Illustrative</span>
          </div>
          <div role="group" aria-label="Chart timeframe" className="inline-flex rounded border border-outline-variant bg-surface-container-low p-0.5">
            {Object.keys(datasets).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={range === item}
                onClick={() => setRange(item)}
                className={`rounded-sm px-2.5 py-1 font-label text-label-sm ${range === item ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant hover:text-on-surface'}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </header>
      <div className="h-56 w-full" role="img" aria-label={`Patient admissions trend for ${range}`}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
            <CartesianGrid stroke="#2C3B4F" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#9DACC4', fontSize: 11 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9DACC4', fontSize: 11 }} />
            <Tooltip
              contentStyle={{ background: '#141C2B', border: '1px solid #2C3B4F', borderRadius: 8, color: '#EAF1FF' }}
              labelStyle={{ color: '#EAF1FF' }}
            />
            <Area type="monotone" dataKey="actual" stroke="#16D9CB" strokeWidth={2.5} fill="#16D9CB" fillOpacity={0.18} />
            <Line type="monotone" dataKey="forecast" stroke="#806BFF" strokeWidth={2} strokeDasharray="5 5" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}
