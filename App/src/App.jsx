import React, { useState } from 'react';
import { useUsers } from './hooks/useUsers';
import StatCard   from './components/StatCard';
import UserTable  from './components/UserTable';
import UserForm   from './components/UserForm';
import Filters    from './components/Filters';
import './styles/global.css';

export default function App() {
  const {
    filteredUsers,
    stats,
    searchQuery,  setSearchQuery,
    filterRole,   setFilterRole,
    sortBy,       setSortBy,
    addUser,
    updateUser,
    deleteUser,
  } = useUsers();

  const [showForm, setShowForm]       = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [toast, setToast]             = useState(null);

  // ── Helpers ──────────────────────────────────────
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ── Handlers ─────────────────────────────────────
  const handleAdd = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Confirmer la suppression de cet utilisateur ?')) {
      deleteUser(id);
      showToast('Utilisateur supprimé.', 'danger');
    }
  };

  const handleSubmit = (data) => {
    if (editingUser) {
      updateUser(editingUser.id, data);
      showToast('Utilisateur mis à jour !');
    } else {
      addUser(data);
      showToast('Utilisateur ajouté !');
    }
    setShowForm(false);
    setEditingUser(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  // ── Render ───────────────────────────────────────
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F5F6FA',
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}
    >
      {/* ── Header ── */}
      <header
        style={{
          background: '#185FA5',
          color: '#fff',
          padding: '1rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>
            Dashboard Utilisateurs
          </h1>
          <p style={{ margin: 0, fontSize: 13, opacity: 0.8 }}>
            Gestion et suivi des membres
          </p>
        </div>
        <button
          onClick={handleAdd}
          style={{
            background: '#fff',
            color: '#185FA5',
            border: 'none',
            borderRadius: 8,
            padding: '9px 20px',
            fontWeight: 700,
            fontSize: 14,
            cursor: 'pointer',
          }}
        >
          + Ajouter un utilisateur
        </button>
      </header>

      {/* ── Main ── */}
      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem 1rem' }}>

        {/* Stats */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 16,
            marginBottom: '2rem',
          }}
        >
          <StatCard label="Total utilisateurs" value={stats.total}   color="blue"  />
          <StatCard label="Admins"              value={stats.admins}  color="amber" />
          <StatCard label="Éditeurs"            value={stats.editors} color="teal"  />
          <StatCard label="Actifs"              value={stats.active}  color="green" />
        </div>

        {/* Table card */}
        <div
          style={{
            background: '#fff',
            borderRadius: 16,
            border: '1px solid #e4e4e4',
            padding: '1.5rem',
            boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 16,
            }}
          >
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 600 }}>
              Liste des utilisateurs
              <span
                style={{
                  marginLeft: 10,
                  background: '#E6F1FB',
                  color: '#185FA5',
                  fontSize: 12,
                  fontWeight: 700,
                  padding: '2px 10px',
                  borderRadius: 20,
                }}
              >
                {filteredUsers.length}
              </span>
            </h2>
          </div>

          <Filters
            search={searchQuery}
            onSearch={setSearchQuery}
            filterRole={filterRole}
            onFilterRole={setFilterRole}
            sortBy={sortBy}
            onSort={setSortBy}
          />

          <UserTable
            users={filteredUsers}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </main>

      {/* ── Modal formulaire ── */}
      {showForm && (
        <UserForm
          initial={editingUser}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}

      {/* ── Toast notification ── */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            background: toast.type === 'danger' ? '#A32D2D' : '#3B6D11',
            color: '#fff',
            padding: '12px 20px',
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 500,
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
            zIndex: 200,
            animation: 'fadeIn 0.2s ease',
          }}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}