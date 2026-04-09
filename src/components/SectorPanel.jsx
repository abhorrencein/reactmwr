import StatCard from './StatCard';
import SectorChart from './SectorChart';

export default function SectorPanel({ sector }) {
  return (
    <section className="panel" id={`p-${sector.id}`} data-sector={sector.name} data-color={sector.cssVar}>
      {/* Header */}
      <div className="ph">
        <div className="ph-pip" style={{ background: sector.color }} />
        <div className="ph-name" style={{ color: sector.color }}>{sector.name}</div>
        <div className="ph-line" />
        <div className="ph-src">Live · World Bank WDI + UNDP HDR</div>
      </div>

      {/* Body: 4 stat cards + 2 charts */}
      <div className="pb g4">
        {sector.stats.map((stat, i) => (
          <StatCard key={`${sector.id}-${i}`} config={stat} sectorColor={sector.color} />
        ))}
        {sector.charts.map((chart, i) => (
          <div className="chart-wrap" key={`ch-${sector.id}-${i}`}>
            <div className="cw-top">
              <div>
                <div className="cw-tl">{chart.title}</div>
                <div className="cw-su">{chart.sub}</div>
              </div>
            </div>
            <div className="cw-cv">
              <SectorChart config={chart} />
            </div>
          </div>
        ))}
      </div>

      {/* Story card or coming soon */}
      {sector.story ? (
        <div className="ss">
          <a className="scard" href={sector.story.href}>
            <div className="scard-pip" style={{ background: sector.color }} />
            <div>
              <h4>{sector.story.title}</h4>
              <p>{sector.story.desc}</p>
            </div>
            <span className="scard-arr">→</span>
          </a>
        </div>
      ) : (
        <div className="coming">Stories coming soon</div>
      )}
    </section>
  );
}
