import { useDataContext } from '../context/DataContext';
import { COUNTRIES } from '../data/sectors';

export default function CountryToggle() {
  const { country, setCountry } = useDataContext();

  return (
    <div className="cmp-toggle">
      {COUNTRIES.map(c => (
        <button
          key={c.code}
          className={`cmp-btn ${country === c.code ? 'active' : ''}`}
          onClick={() => setCountry(c.code)}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}
