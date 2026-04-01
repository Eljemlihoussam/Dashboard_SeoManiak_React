import React, { useMemo, useState } from 'react';
import { ROLES } from '../services/initialData';

const INPUT_STYLE = {
  width: '100%',
  padding: '10px 12px',
  border: '1px solid #d0d0d0',
  borderRadius: 10,
  fontSize: 14,
  outline: 'none',
  fontFamily: 'inherit',
  background: '#fff',
};

export default function UserForm({ initial, onSubmit, onCancel }) {
  const defaults = useMemo(
    () => ({
      name: initial?.name ?? '',
      email: initial?.email ?? '',
      role: initial?.role ?? 'Viewer',
      status: initial?.status ?? 'Actif',
    }),
    [initial]
  );

  const [form, setForm] = useState(defaults);

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const canSubmit =
    form.name.trim().length >= 2 && form.email.trim().includes('@');

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.35)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        zIndex: 150,
      }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        style={{
          width: 'min(520px, 100%)',
          background: '#fff',
          borderRadius: 16,
          border: '1px solid #e4e4e4',
          boxShadow: '0 12px 30px rgba(0,0,0,0.25)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '14px 16px',
            background: '#F5F6FA',
            borderBottom: '1px solid #eee',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontWeight: 800, color: '#185FA5' }}>
            {initial ? 'Modifier un utilisateur' : 'Ajouter un utilisateur'}
          </div>
          <button
            onClick={onCancel}
            style={{
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              fontSize: 18,
              lineHeight: 1,
              padding: 6,
              color: '#555',
            }}
            aria-label="Fermer"
            type="button"
          >
            ×
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!canSubmit) return;
            onSubmit(form);
          }}
          style={{ padding: 16, display: 'grid', gap: 12 }}
        >
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
              Nom
            </div>
            <input
              style={INPUT_STYLE}
              value={form.name}
              onChange={set('name')}
              placeholder="Nom complet"
              autoFocus
            />
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
              Email
            </div>
            <input
              style={INPUT_STYLE}
              value={form.email}
              onChange={set('email')}
              placeholder="email@exemple.com"
              type="email"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
                Rôle
              </div>
              <select style={INPUT_STYLE} value={form.role} onChange={set('role')}>
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
                Statut
              </div>
              <select
                style={INPUT_STYLE}
                value={form.status}
                onChange={set('status')}
              >
                <option value="Actif">Actif</option>
                <option value="Inactif">Inactif</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button
              type="button"
              onClick={onCancel}
              style={{
                padding: '9px 14px',
                borderRadius: 10,
                border: '1px solid #d0d0d0',
                background: '#fff',
                cursor: 'pointer',
                fontWeight: 700,
              }}
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              style={{
                padding: '9px 14px',
                borderRadius: 10,
                border: 'none',
                background: canSubmit ? '#185FA5' : '#8fb3d6',
                color: '#fff',
                cursor: canSubmit ? 'pointer' : 'not-allowed',
                fontWeight: 800,
              }}
            >
              {initial ? 'Enregistrer' : 'Ajouter'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

