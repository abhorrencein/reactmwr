import { createContext, useContext } from 'react';
import { useData } from '../hooks/useWorldBank';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const data = useData();
  return <DataContext.Provider value={data}>{children}</DataContext.Provider>;
}

export function useDataContext() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useDataContext must be inside DataProvider');
  return ctx;
}
