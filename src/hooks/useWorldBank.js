import { useState, useEffect, useCallback, useRef } from 'react';
import { COUNTRIES } from '../data/sectors';
import { HDI_FALLBACK } from '../data/hardcoded';

const WB_BASE = 'https://api.worldbank.org/v2/country';
const DBNOMICS_BASE = 'https://api.db.nomics.world/v22/series';
const HDI_BASE = 'http://ec2-52-1-168-42.compute-1.amazonaws.com/version/1';

// localStorage cache with 1hr TTL
const CACHE_TTL = 60 * 60 * 1000;

function getCached(key) {
  try {
    const raw = localStorage.getItem('mwr_' + key);
    if (!raw) return null;
    const { data, ts } = JSON.parse(raw);
    if (Date.now() - ts > CACHE_TTL) return null;
    return data;
  } catch { return null; }
}

function setCache(key, data) {
  try {
    localStorage.setItem('mwr_' + key, JSON.stringify({ data, ts: Date.now() }));
  } catch { /* quota exceeded, ignore */ }
}

// World Bank fetcher
async function fetchWB(indicator, country = 'IND', n = 15) {
  const cacheKey = `wb_${country}_${indicator}_${n}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  try {
    const url = `${WB_BASE}/${country}/indicator/${indicator}?format=json&mrnev=${n}&per_page=${n}`;
    const res = await fetch(url);
    const json = await res.json();
    const data = json[1]
      ?.filter(d => d.value !== null)
      .map(d => ({ y: d.date, v: d.value }))
      .reverse() || [];
    setCache(cacheKey, data);
    return data;
  } catch (e) {
    console.warn(`WB fetch failed: ${indicator}`, e);
    return [];
  }
}

// DBnomics fetcher (for IMF CPI, ILO data etc.)
async function fetchDBnomics(seriesId) {
  const cacheKey = `dbn_${seriesId}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  try {
    const url = `${DBNOMICS_BASE}/${seriesId}?observations=1&format=json`;
    const res = await fetch(url);
    const json = await res.json();
    const series = json?.series?.docs?.[0];
    if (!series) return [];
    const periods = series.period || [];
    const values = series.value || [];
    const data = periods.map((p, i) => ({ y: p, v: values[i] })).filter(d => d.v !== null && !isNaN(d.v));
    setCache(cacheKey, data);
    return data;
  } catch (e) {
    console.warn(`DBnomics fetch failed: ${seriesId}`, e);
    return [];
  }
}

// UNDP HDI fetcher
async function fetchHDI(indicatorId, countryCode = 'IND') {
  const cacheKey = `hdi_${countryCode}_${indicatorId}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  try {
    const url = `${HDI_BASE}/country_code/${countryCode}/indicator_id/${indicatorId}?structure=ciy`;
    const res = await fetch(url);
    const json = await res.json();
    const values = json?.indicator_value || {};
    const data = Object.entries(values).map(([k, v]) => {
      const parts = k.split('.');
      return { y: parts[parts.length - 1], v: parseFloat(v) };
    }).filter(d => !isNaN(d.v)).sort((a, b) => a.y.localeCompare(b.y));
    setCache(cacheKey, data);
    return data;
  } catch (e) {
    console.warn(`HDI fetch failed: ${indicatorId}`, e);
    return [];
  }
}

// Helper functions
export function latest(data) {
  return data?.length ? data[data.length - 1] : null;
}

export function prev(data) {
  return data?.length > 1 ? data[data.length - 2] : null;
}

export function delta(curr, previous) {
  if (curr == null || previous == null) return { text: '', cls: 'flat' };
  const d = curr - previous;
  const arrow = d > 0.05 ? '↑' : d < -0.05 ? '↓' : '→';
  const cls = d > 0.05 ? 'up' : d < -0.05 ? 'dn' : 'flat';
  return { text: `${arrow} ${Math.abs(d).toFixed(1)}`, cls };
}

export function freshness(year) {
  if (!year) return { cls: 'fresh-y', text: 'N/A' };
  const age = 2026 - parseInt(year);
  if (age <= 1) return { cls: 'fresh-g', text: year };
  if (age <= 3) return { cls: 'fresh-y', text: year };
  return { cls: 'fresh-r', text: year };
}

// Main hook
export function useData() {
  const [country, setCountry] = useState('IND');
  const [loading, setLoading] = useState(true);
  const [wbData, setWbData] = useState({});
  const [hdiData, setHdiData] = useState(HDI_FALLBACK);
  const fetchedCountries = useRef(new Set());

  const fetchAllForCountry = useCallback(async (co) => {
    if (fetchedCountries.current.has(co)) {
      setLoading(false);
      return;
    }
    setLoading(true);

    // Collect all unique WB indicators across all sectors + macro
    const allIndicators = new Set();
    const { SECTORS, MACRO_INDICATORS } = await import('../data/sectors');
    MACRO_INDICATORS.forEach(m => allIndicators.add(m.ind));
    SECTORS.forEach(sec => {
      sec.stats.forEach(s => { if (s.ind) allIndicators.add(s.ind); });
      sec.charts.forEach(c => { if (!c.hardcode) c.inds.forEach(i => allIndicators.add(i)); });
    });

    // Fetch all WB in parallel
    const indicators = [...allIndicators];
    const results = await Promise.all(
      indicators.map(ind => fetchWB(ind, co))
    );

    const newData = {};
    indicators.forEach((ind, i) => {
      newData[ind] = results[i];
    });

    setWbData(prev => ({ ...prev, [co]: newData }));
    fetchedCountries.current.add(co);
    setLoading(false);
  }, []);

  // Prefetch all countries on mount
  useEffect(() => {
    async function init() {
      // Fetch India first (show immediately), then others in background
      await fetchAllForCountry('IND');
      // Background fetch
      fetchAllForCountry('CHN');
      fetchAllForCountry('WLD');
    }
    init();
  }, [fetchAllForCountry]);

  // When country changes, ensure data is loaded
  useEffect(() => {
    fetchAllForCountry(country);
  }, [country, fetchAllForCountry]);

  const getData = useCallback((indicator) => {
    return wbData[country]?.[indicator] || [];
  }, [wbData, country]);

  return {
    country,
    setCountry,
    loading,
    getData,
    wbData,
    hdiData,
  };
}
