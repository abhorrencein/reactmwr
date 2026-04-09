import { useDataContext } from '../context/DataContext';
import { latest, prev, delta } from '../hooks/useWorldBank';
import { MACRO_INDICATORS } from '../data/sectors';

export default function Nav({ activeSector, activeSectorColor }) {
  const { getData, loading } = useDataContext();

  return (
    <nav className="nav">
      <a href="/" className="nav-logo">MWR Intelligence</a>
      <div className="nav-macro">
        {MACRO_INDICATORS.map(m => {
          const d = getData(m.ind);
          const l = latest(d);
          const p = prev(d);
          const dlt = delta(l?.v, p?.v);
          return (
            <div className="nm" key={m.ind}>
              {m.label}{' '}
              <b>{l ? l.v.toFixed(m.dec) + m.u : '—'}</b>
              {dlt.text && <span className={`arr ${dlt.cls}`}>{dlt.text.split(' ')[0]}</span>}
            </div>
          );
        })}
      </div>
      <div className="nav-right">
        <div className="nav-sector" style={{ color: activeSectorColor || 'var(--t3)' }}>
          {activeSector || ''}
        </div>
        <div className="nav-src">{loading ? 'Loading…' : '26 live indicators · 3 sources'}</div>
      </div>
    </nav>
  );
}
