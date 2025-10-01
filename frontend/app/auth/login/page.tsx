'use client';

import { useState } from 'react';
import axios from 'axios';

export default function Login() {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');

  const submit = async () => {
    try {
      const r = await axios.post(`${process.env.NEXT_PUBLIC_API}/auth/login`, {
        email,
        password: pw,
      });
      localStorage.setItem('token', r.data.accessToken);
      alert('Logged in');
    } catch (error: any) {
      alert('Error: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        placeholder="Password"
        type="password"
        value={pw}
        onChange={(e) => setPw(e.target.value)}
      />
      <div>
        <button onClick={submit}>Login</button>
      </div>
    </div>
  );
}