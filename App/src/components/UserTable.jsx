import React from 'react';
import { formatDate } from '../utils/helpers';

const ROLE_COLORS = {
  Admin: { bg: '#E6F1FB', color: '#185FA5' },
  Editor: { bg: '#E1F5EE', color: '#0F6E56' },
  Viewer: { bg: '#F1EFE8', color: '#5F5E5A' },
};

const STATUS_COLORS = {
  Actif: { bg: '#EAF3DE', color: '#3B6D11' },
  Inactif: { bg: '#FCEBEB', color: '#A32D2D' },
};

function Badge({ label, colorMap }) {
  const c = colorMap[label] || { bg: '#eee', color: '#444' };
  return (
    <span
      style={{
        background: c.bg,
        color: c.color,
        padding: '3px 10px',
        borderRadius: 20,
        fontSize: 12,
        fontWeight: 600,
      }}
    >
      {label}
    </span>
  );
}

function Avatar({ initials }) {
  return (
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: '50%',
        background: '#E6F1FB',
        color: '#185FA5',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 700,
        fontSize: 13,
        flexShrink: 0,
      }}
    >
      {initials}
    </div>
  );
}

const HEADERS = ['Utilisateur', 'Email', 'Rôle', 'Statut', 'Ajouté le', 'Actions'];

export default function UserTable({ users, onEdit, onDelete }) {
  if (users.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
        <p style={{ fontSize: 16 }}>Aucun utilisateur trouvé.</p>
        <p style={{ fontSize: 13, marginTop: 6 }}>
          Modifiez votre recherche ou ajoutez un utilisateur.
        </p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #e8e8e8' }}>
            {HEADERS.map((h) => (
              <th
                key={h}
                style={{
                  padding: '10px 14px',
                  fontWeight: 600,
                  fontSize: 13,
                  color: '#555',
                  textAlign: 'left',
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              style={{ borderBottom: '1px solid #f0f0f0' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#fafafa')}
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = 'transparent')
              }
            >
              <td style={{ padding: '12px 14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar
                    initials={user.avatar || user.name.slice(0, 2).toUpperCase()}
                  />
                  <span style={{ fontWeight: 500 }}>{user.name}</span>
                </div>
              </td>
              <td style={{ padding: '12px 14px', color: '#555' }}>{user.email}</td>
              <td style={{ padding: '12px 14px' }}>
                <Badge label={user.role} colorMap={ROLE_COLORS} />
              </td>
              <td style={{ padding: '12px 14px' }}>
                <Badge label={user.status} colorMap={STATUS_COLORS} />
              </td>
              <td style={{ padding: '12px 14px', color: '#888', fontSize: 13 }}>
                {formatDate(user.createdAt)}
              </td>
              <td style={{ padding: '12px 14px' }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    onClick={() => onEdit(user)}
                    style={{
                      padding: '5px 12px',
                      borderRadius: 6,
                      border: '1px solid #378ADD',
                      background: '#fff',
                      color: '#185FA5',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Modifier
                  </button>
                  <button
                    onClick={() => onDelete(user.id)}
                    style={{
                      padding: '5px 12px',
                      borderRadius: 6,
                      border: '1px solid #E24B4A',
                      background: '#fff',
                      color: '#A32D2D',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Supprimer
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

