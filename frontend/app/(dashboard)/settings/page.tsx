'use client';

export default function SettingsPage() {
  return (
    <div style={{ padding: '24px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1a202c', margin: 0 }}>Settings</h1>
        <p style={{ color: '#718096', marginTop: 6 }}>Manage preferences and application settings.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 }}>
          <h3 style={{ marginTop: 0, fontSize: 16, fontWeight: 700, color: '#2d3748' }}>Appearance</h3>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ padding: '10px 14px', background: '#f7fafc', border: '1px solid #e2e8f0', borderRadius: 8, cursor: 'pointer' }}>Light</button>
            <button style={{ padding: '10px 14px', background: '#f7fafc', border: '1px solid #e2e8f0', borderRadius: 8, cursor: 'pointer' }}>Dark</button>
          </div>
        </div>

        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 }}>
          <h3 style={{ marginTop: 0, fontSize: 16, fontWeight: 700, color: '#2d3748' }}>Notifications</h3>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#4a5568' }}>
            <input type="checkbox" defaultChecked /> Email alerts
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#4a5568', marginTop: 8 }}>
            <input type="checkbox" /> SMS alerts
          </label>
        </div>

        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 }}>
          <h3 style={{ marginTop: 0, fontSize: 16, fontWeight: 700, color: '#2d3748' }}>Change Password</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#4a5568' }}>Current Password</label>
              <input type="password" placeholder="••••••••" style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: 8, marginTop: 6, boxSizing: 'border-box' }} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#4a5568' }}>New Password</label>
              <input type="password" placeholder="New strong password" style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: 8, marginTop: 6, boxSizing: 'border-box' }} />
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            <button style={{ padding: '10px 14px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Update Password</button>
          </div>
        </div>
      </div>
    </div>
  );
}


