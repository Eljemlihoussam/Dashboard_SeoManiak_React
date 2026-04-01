import { useEffect, useMemo, useState } from 'react';
import { INITIAL_USERS } from '../Services/initialData';

const STORAGE_KEY = 'dashboard_users';

function newId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `u-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function readStoredUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function useUsers() {
  const [users, setUsers] = useState(() => readStoredUsers() ?? INITIAL_USERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    } catch {
     
    }
  }, [users]);

  const addUser = (userData) => {
    const newUser = {
      id: newId(),
      name: userData.name?.trim() ?? '',
      email: userData.email?.trim() ?? '',
      role: userData.role ?? 'Viewer',
      status: userData.status ?? 'Actif',
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
    return newUser;
  };

  const updateUser = (id, userData) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? {
              ...u,
              ...userData,
              name: userData.name?.trim() ?? u.name,
              email: userData.email?.trim() ?? u.email,
              updatedAt: new Date().toISOString(),
            }
          : u
      )
    );
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return users
      .filter((u) => {
        const matchSearch =
          !q ||
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.role.toLowerCase().includes(q);
        const matchRole = filterRole === 'all' || u.role === filterRole;
        return matchSearch && matchRole;
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'role') return a.role.localeCompare(b.role);
        if (sortBy === 'date') return new Date(b.createdAt) - new Date(a.createdAt);
        return 0;
      });
  }, [users, searchQuery, filterRole, sortBy]);

  const stats = useMemo(
    () => ({
      total: users.length,
      admins: users.filter((u) => u.role === 'Admin').length,
      editors: users.filter((u) => u.role === 'Editor').length,
      viewers: users.filter((u) => u.role === 'Viewer').length,
      active: users.filter((u) => u.status === 'Actif').length,
    }),
    [users]
  );

  return {
    users,
    filteredUsers,
    stats,
    searchQuery,
    setSearchQuery,
    filterRole,
    setFilterRole,
    sortBy,
    setSortBy,
    addUser,
    updateUser,
    deleteUser,
  };
}

