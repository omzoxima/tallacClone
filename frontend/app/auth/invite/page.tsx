'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

export default function InvitePage() {
  const [token, setToken] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setToken(q.get('token') || '');
    setEmail(q.get('email') || '');
  }, []);

  const submit = async () => {
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API}/users/set-password`, {
        token,
        email,
        password: pw,
      });
      alert('Password set. Please login.');
      window.location.href = '/auth/login';
    } catch (error: any) {
      alert('Error: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div>
      <h2>Set Password</h2>
      <div style={{ marginTop: 12 }}>
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          placeholder="New password"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
        />
        <div style={{ marginTop: 8 }}>
          <button onClick={submit}>Set</button>
        </div>
      </div>
    </div>
  );
}