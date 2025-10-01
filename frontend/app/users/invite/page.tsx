'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function InviteUser() {
  const [form, setForm] = useState({ name:'', phone:'', email:'', territory:'', location:'' });
  const [loading, setLoading] = useState(false);
  const submit = async () => {
    setLoading(true);
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API}/users/create-invite`, form);
      alert('Invite sent to ' + form.email);
      setForm({ name:'', phone:'', email:'', territory:'', location:'' });
    } catch (err: any) {
      alert('Error: ' + (err.response?.data?.message || err.message));
    } finally { setLoading(false); }
  };

  return (
    <div style={{maxWidth:600}}>
      <h2 style={{fontSize:18,fontWeight:600}}>Invite User</h2>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginTop:12}}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <input placeholder="Territory" value={form.territory} onChange={e=>setForm({...form,territory:e.target.value})} />
        <input placeholder="Location" value={form.location} onChange={e=>setForm({...form,location:e.target.value})} />
      </div>
      <div style={{marginTop:12}}>
        <button onClick={submit} disabled={loading} style={{padding:'8px 12px',background:'#2563eb',color:'#fff',borderRadius:6}}>{loading ? 'Sending...' : 'Send Invite'}</button>
      </div>
    </div>
  );
}
