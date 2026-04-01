import React from 'react';
import { ROLES } from '../services/initialData';

const INPUT_STYLE = {
  padding: '8px 12px',
  border: '1px solid #d0d0d0',
  borderRadius: 8,
  fontSize: 14,
  outline: 'none',
  fontFamily: 'inherit',
  background: '#fff',
};

export default function Filters({
  search,
  onSearch,
  filterRole,
  onFilterRole,
  sortBy,
  onSort,
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 12,
        alignItems: 'center',
        marginBottom: 20,
      }}
    >
      <input
        type="search"
        placeholder="🔍  Rechercher par nom, email ou rôle..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        style={{ ...INPUT_STYLE, flex: '1 1 240px' }}
      />

      <select
        value={filterRole}
        onChange={(e) => onFilterRole(e.target.value)}
        style={{ ...INPUT_STYLE, minWidth: 140 }}
      >
        <option value="all">Tous les rôles</option>
        {ROLES.map((r) => (
          <option key={r} value={r}>
            {r}
          </option>
        ))}
      </select>

      <select
        value={sortBy}
        onChange={(e) => onSort(e.target.value)}
        style={{ ...INPUT_STYLE, minWidth: 160 }}
      >
        <option value="name">Trier par nom</option>
        <option value="role">Trier par rôle</option>
        <option value="date">Trier par date</option>
      </select>
    </div>
  );
}

