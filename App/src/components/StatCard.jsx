import React from 'react';

const COLORS = {
  blue: { bg: '#E6F1FB', fg: '#185FA5' },
  amber: { bg: '#F8F1D8', fg: '#8A6A00' },
  teal: { bg: '#E1F5EE', fg: '#0F6E56' },
  green: { bg: '#EAF3DE', fg: '#3B6D11' },
};

export default function StatCard({ label, value, color = 'blue' }) {
  const c = COLORS[color] || COLORS.blue;
  return (
    <div
      style={{
        borderRadius: 16,
        background: '#fff',
        border: '1px solid #e4e4e4',
        padding: '14px 16px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}
    >
      <div>
        <div style={{ fontSize: 12, color: '#666', fontWeight: 600 }}>
          {label}
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>
          {value}
        </div>
      </div>
      <div
        style={{
          background: c.bg,
          color: c.fg,
          borderRadius: 14,
          padding: '8px 10px',
          fontWeight: 800,
          fontSize: 14,
          minWidth: 44,
          textAlign: 'center',
        }}
      >
        {value}
      </div>
    </div>
  );
}

