import { freshness } from '../hooks/useWorldBank';

export default function FreshnessChip({ year }) {
  const f = freshness(year);
  return <span className={`sc-fresh ${f.cls}`}>{f.text}</span>;
}
