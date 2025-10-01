'use client';
import { useState } from 'react';
import axios from 'axios';

export default function ProfilePage() {
  const [currentPassword, setCurrent] = useState('');
  const [newPassword, setNew] = useState('');
  const change = async () => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Login first');
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API}/users/change-password`, { currentPassword, newPassword }, { headers: { Authorization: 'Bearer ' + token }});
      alert('Password changed');
      setCurrent(''); setNew('');
    } catch (err: any) {
      alert('Error: ' + (err.response?.data?.message || err.message));
    }
  };
  return (
    <div style={{maxWidth:600}}>
      <h2 style={{fontSize:18,fontWeight:600}}>Profile & Change Password</h2>
      <div style={{marginTop:12}}>
        <input placeholder="Current password" type="password" value={currentPassword} onChange={e=>setCurrent(e.target.value)} />
        <input placeholder="New password" type="password" value={newPassword} onChange={e=>setNew(e.target.value)} />
        <div style={{marginTop:12}}><button onClick={change} style={{padding:'8px 12px',background:'#ef4444',color:'#fff',borderRadius:6}}>Change Password</button></div>
      </div>
    </div>
  );
}
