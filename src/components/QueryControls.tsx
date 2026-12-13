import { useState, type FormEvent } from 'react';
import type { FavoriteFilter } from '../types';
import { searchSchema } from '../schemas/searchSchema';

interface QueryControlsProps {
  isLoading: boolean;
  onSubmit: (searchText: string, filter: FavoriteFilter) => void;
}

export function QueryControls({ isLoading, onSubmit }: QueryControlsProps) {
  const [searchText, setSearchText] = useState('');
  const [filter, setFilter] = useState<FavoriteFilter>('all');
  const [errors, setErrors] = useState<{ searchText?: string; filter?: string }>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = searchSchema.safeParse({ searchText, filter });
    if (!result.success) {
      const nextErrors: { searchText?: string; filter?: string } = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (field === 'searchText') nextErrors.searchText = issue.message;
        if (field === 'filter') nextErrors.filter = issue.message;
      }
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    onSubmit(result.data.searchText, result.data.filter);
  }

  return (
    <form className="query-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="crypto-search">Texto de búsqueda</label>
        <input id="crypto-search" type="search" value={searchText} onChange={(event) => setSearchText(event.target.value)} aria-invalid={Boolean(errors.searchText)} aria-describedby={errors.searchText ? 'search-error' : undefined} placeholder="Ej.: Bitcoin (vacío = todas)" />
        {errors.searchText && <p className="field-error" id="search-error">{errors.searchText}</p>}
      </div>
      <div className="form-field">
        <label htmlFor="crypto-filter">Mostrar</label>
        <select id="crypto-filter" value={filter} onChange={(event) => setFilter(event.target.value as FavoriteFilter)} aria-invalid={Boolean(errors.filter)} aria-describedby={errors.filter ? 'filter-error' : undefined}>
          <option value="all">Todas las criptomonedas</option>
          <option value="favorites">Solo favoritas</option>
        </select>
        {errors.filter && <p className="field-error" id="filter-error">{errors.filter}</p>}
      </div>
      <button type="submit" disabled={isLoading}>{isLoading ? 'Consultando...' : 'Aplicar búsqueda'}</button>
    </form>
  );
}
