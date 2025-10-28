'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

export default function TelephonyPage() {
  const [lines, setLines] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const baseUrl = process.env.NEXT_PUBLIC_API || 'http://localhost:4000';
  const jwt = typeof window !== 'undefined' ? localStorage.getItem('jwt') : '';

  const fetchLines = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${baseUrl}/telephony`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      setLines(res.data || []);
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Unable to load telephony lines');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLines();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2 style={{ margin: 0 }}>Telephony Lines</h2>
        <button
          onClick={fetchLines}
          style={{ padding: '8px 12px', background: '#667eea', color: '#fff', border: 'none', borderRadius: 6 }}
        >Refresh</button>
      </div>

      {error && (
        <div style={{ background: '#fed7d7', border: '1px solid #fc8181', padding: 12, borderRadius: 8, marginBottom: 16, color: '#c53030' }}>{error}</div>
      )}

      {loading ? (
        <div>Loading…</div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff' }}>
            <thead>
              <tr style={{ background: '#f7fafc', textAlign: 'left' }}>
                <th style={{ padding: 12, borderBottom: '1px solid #e2e8f0' }}>Line Number</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e2e8f0' }}>Type</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e2e8f0' }}>Phone</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e2e8f0' }}>Assigned User</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e2e8f0' }}>Territory</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e2e8f0' }}>Active</th>
              </tr>
            </thead>
            <tbody>
              {lines.map((l) => (
                <tr key={l.id}>
                  <td style={{ padding: 12, borderBottom: '1px solid #edf2f7' }}>{l.lineNumber || '-'}</td>
                  <td style={{ padding: 12, borderBottom: '1px solid #edf2f7' }}>{l.lineType || '-'}</td>
                  <td style={{ padding: 12, borderBottom: '1px solid #edf2f7' }}>{l.phoneNumber || '-'}</td>
                  <td style={{ padding: 12, borderBottom: '1px solid #edf2f7' }}>{l.assignedUser?.firstName ? `${l.assignedUser.firstName} ${l.assignedUser.lastName}` : '-'}</td>
                  <td style={{ padding: 12, borderBottom: '1px solid #edf2f7' }}>{l.territory?.name || '-'}</td>
                  <td style={{ padding: 12, borderBottom: '1px solid #edf2f7' }}>{l.active ? 'Yes' : 'No'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}


