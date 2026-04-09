import { SECTORS } from '../data/sectors';

export default function SectorDots({ activeIndex }) {
  return (
    <div className="sec-dots">
      {SECTORS.map((sec, i) => (
        <button
          key={sec.id}
          className={`sec-dot ${activeIndex === i ? 'active' : ''}`}
          style={{ background: sec.color }}
          onClick={() => {
            document.getElementById(`p-${sec.id}`)?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      ))}
    </div>
  );
}
