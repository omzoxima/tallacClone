'use client';
import { useState } from 'react';
import axios from 'axios';

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@tallac.com',
    phone: '+91 90000 00000',
    location: 'India',
    role: 'Corporate Admin',
  });
  const [avatar, setAvatar] = useState<string>('');
  const [saving, setSaving] = useState(false);

  const [currentPassword, setCurrent] = useState('');
  const [newPassword, setNew] = useState('');

  const saveProfile = async () => {
    setSaving(true);
    try {
      // Demo only - integrate with API later
      await new Promise((r) => setTimeout(r, 600));
      alert('Profile updated');
    } finally {
      setSaving(false);
    }
  };

  const change = async () => {
    try {
      await new Promise((r) => setTimeout(r, 600));
      alert('Password changed');
      setCurrent(''); setNew('');
    } catch (err: any) {
      alert('Error: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* Top - Avatar + Basic Info */}
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 16, marginBottom: 16 }}>
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16, textAlign: 'center' }}>
          <div style={{
            width: 100,
            height: 100,
            borderRadius: '50%',
            margin: '0 auto 12px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700
          }}>
            {profile.firstName.charAt(0)}{profile.lastName.charAt(0)}
          </div>
          <input type="file" accept="image/*" onChange={(e)=>{
            const f = e.target.files?.[0]; if (!f) return; setAvatar(f.name);
          }} />
          {avatar && <div style={{ marginTop: 8, fontSize: 12, color: '#718096' }}>Selected: {avatar}</div>}
        </div>

        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 }}>
          <h3 style={{ marginTop: 0, fontSize: 16, fontWeight: 700, color: '#2d3748' }}>Personal Information</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#4a5568' }}>First Name</label>
              <input value={profile.firstName} onChange={(e)=>setProfile({...profile, firstName: e.target.value})} style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: 8, marginTop: 6 }} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#4a5568' }}>Last Name</label>
              <input value={profile.lastName} onChange={(e)=>setProfile({...profile, lastName: e.target.value})} style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: 8, marginTop: 6 }} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#4a5568' }}>Email</label>
              <input value={profile.email} disabled style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: 8, marginTop: 6, background: '#f7fafc' }} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#4a5568' }}>Phone</label>
              <input value={profile.phone} onChange={(e)=>setProfile({...profile, phone: e.target.value})} style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: 8, marginTop: 6 }} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#4a5568' }}>Location</label>
              <input value={profile.location} onChange={(e)=>setProfile({...profile, location: e.target.value})} style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: 8, marginTop: 6 }} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#4a5568' }}>Role</label>
              <input value={profile.role} disabled style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: 8, marginTop: 6, background: '#f7fafc' }} />
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            <button onClick={saveProfile} disabled={saving} style={{ padding: '10px 14px', background: '#667eea', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>{saving ? 'Saving...' : 'Save Changes'}</button>
          </div>
        </div>
      </div>

      {/* Security - Change Password moved to Settings page */}
    </div>
  );
}
