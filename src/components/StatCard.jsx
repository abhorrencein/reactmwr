import { useState } from 'react';
import { useDataContext } from '../context/DataContext';
import { latest, prev, delta } from '../hooks/useWorldBank';
import Sparkline from './Sparkline';
import FreshnessChip from './FreshnessChip';

export default function StatCard({ config, sectorColor }) {
  const { getData } = useDataContext();
  const [showSrc, setShowSrc] = useState(false);

  const data = config.ind ? getData(config.ind) : [];
  const last = config.hardcode != null ? { y: config.year || '', v: config.hardcode } : latest(data);
  const previous = prev(data);
  const dlt = config.ind ? delta(last?.v, previous?.v) : { text: '', cls: 'flat' };

  const displayValue = last?.v != null ? last.v.toFixed(config.dec) : '—';
  const isLoading = config.ind && !last;

  return (
    <div className="sc" style={{ borderLeftColor: config.border }}>
      <div className="sc-top">
        <div className="sc-eye">{config.eye}</div>
        <FreshnessChip year={last?.y} />
      </div>
      <div className="sc-mid">
        <div className={`sc-num ${isLoading ? 'loading' : ''}`} style={{ color: config.border }}>
          {displayValue}<span className="u">{config.u}</span>
        </div>
        {dlt.text && <div className={`sc-delta ${dlt.cls}`}>{dlt.text}</div>}
      </div>
      <div className="sc-spark">
        <Sparkline data={data} color={sectorColor} />
      </div>
      <div className="sc-bot">
        <div className="sc-desc">{config.desc}</div>
        <button className="sc-srcbtn" onClick={() => setShowSrc(!showSrc)}>
          Source ↗
        </button>
      </div>
      {showSrc && (
        <div className="sc-popup">
          <button className="sc-srcbtn" onClick={() => setShowSrc(false)} style={{ float: 'right', border: 'none' }}>✕</button>
          {config.src ? (
            <div>
              <strong>{config.src}</strong><br />
              <a href={config.srcUrl} target="_blank" rel="noopener noreferrer">View dataset →</a>
            </div>
          ) : (
            <div>
              <strong>World Bank WDI</strong> · {config.ind}<br />
              Latest: {last?.y} · Value: {displayValue}{config.u}<br />
              <a href={`https://data.worldbank.org/indicator/${config.ind}?locations=IN`} target="_blank" rel="noopener noreferrer">
                View on World Bank →
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
