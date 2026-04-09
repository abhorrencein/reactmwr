import { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Filler, Legend, Tooltip } from 'chart.js';
import annotationPlugin from 'chartjs-plugin-annotation';
import { useDataContext } from '../context/DataContext';
import { INEQUALITY_TIMELINE } from '../data/hardcoded';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Legend, Tooltip, annotationPlugin);

export default function SectorChart({ config }) {
  const { getData } = useDataContext();

  const chartData = useMemo(() => {
    if (config.hardcode) {
      return {
        labels: INEQUALITY_TIMELINE.years,
        datasets: [
          makeDataset('Top 10%', INEQUALITY_TIMELINE.top10, '#D4823E'),
          makeDataset('Bottom 50%', INEQUALITY_TIMELINE.bot50, '#2058A8'),
        ],
      };
    }

    let labels = null;
    const datasets = [];
    config.inds.forEach((ind, i) => {
      const d = getData(ind);
      if (!d?.length) return;
      if (!labels) labels = d.map(x => x.y);
      datasets.push(makeDataset(config.labels[i], d.map(x => x.v), config.colors[i]));
    });

    return { labels: labels || [], datasets };
  }, [config, getData]);

  const annotations = useMemo(() => {
    if (!config.annotations || !chartData.labels?.length) return {};
    const ann = {};
    Object.entries(config.annotations).forEach(([yr, txt], i) => {
      const idx = chartData.labels.indexOf(String(yr));
      if (idx === -1) return;
      ann['line' + i] = {
        type: 'line', xMin: idx, xMax: idx,
        borderColor: 'rgba(255,255,255,.12)', borderWidth: 1, borderDash: [4, 4],
        label: {
          display: true, content: txt, position: 'start',
          backgroundColor: 'rgba(26,26,36,.9)', color: '#B0AEA9',
          font: { family: "'DM Mono', monospace", size: 9 },
          padding: { x: 6, y: 3 }, borderRadius: 3,
        },
      };
    });
    return ann;
  }, [config.annotations, chartData.labels]);

  const unit = config.unit ?? '%';

  if (!chartData.labels?.length) {
    return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', opacity: 0.3, fontFamily: "'DM Mono', monospace", fontSize: '.6rem' }}>Loading data…</div>;
  }

  return (
    <Line
      data={chartData}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'bottom',
            labels: { padding: 16, usePointStyle: true, pointStyleWidth: 12, font: { family: "'DM Mono', monospace", size: 9 } },
          },
          tooltip: {
            backgroundColor: '#1A1A24',
            titleFont: { family: "'DM Mono', monospace", size: 10 },
            bodyFont: { family: "'Manrope', sans-serif", size: 12 },
            borderColor: 'rgba(255,255,255,.08)', borderWidth: 1,
            padding: 12, cornerRadius: 3,
          },
          annotation: { annotations },
        },
        scales: {
          y: {
            grid: { color: 'rgba(255,255,255,.04)' },
            ticks: { font: { family: "'DM Mono', monospace", size: 10 }, callback: v => v + unit },
          },
          x: {
            grid: { display: false },
            ticks: { font: { family: "'DM Mono', monospace", size: 10 } },
          },
        },
      }}
    />
  );
}

function makeDataset(label, data, color) {
  return {
    label, data,
    borderColor: color,
    backgroundColor: color + '14',
    borderWidth: 2.5,
    pointRadius: 3,
    pointBackgroundColor: color,
    pointBorderColor: '#08080D',
    pointBorderWidth: 2,
    tension: 0.35,
    fill: true,
  };
}
