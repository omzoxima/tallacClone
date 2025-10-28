'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, Suspense } from 'react';
import axios from 'axios';

function InviteForm() {
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get('token') || '';
  const email = params.get('email') || '';

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 8) return setError('Password must be at least 8 characters');
    if (password !== confirm) return setError('Passwords do not match');
    setLoading(true);
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API || 'http://localhost:4000';
      await axios.post(`${baseUrl}/users/set-password`, { token, email, password });
      setOk('Password set. You can now sign in.');
      setTimeout(() => router.push('/auth/login'), 1200);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Unable to set password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: 20
    }}>
      <div style={{ background: '#fff', padding: 32, borderRadius: 16, width: '100%', maxWidth: 480 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 40 }}>△</div>
          <h2 style={{ margin: '8px 0' }}>Set your password</h2>
          <p style={{ color: '#4a5568', fontSize: 14 }}>{email}</p>
        </div>
        {error && (
          <div style={{ background: '#fed7d7', border: '1px solid #fc8181', padding: 12, borderRadius: 8, marginBottom: 16, color: '#c53030' }}>{error}</div>
        )}
        {ok && (
          <div style={{ background: '#c6f6d5', border: '1px solid #68d391', padding: 12, borderRadius: 8, marginBottom: 16, color: '#22543d' }}>{ok}</div>
        )}
        <form onSubmit={submit}>
          <div style={{ marginBottom: 24 }}>
            <label style={{ 
              display: 'block', 
              fontWeight: 600, 
              marginBottom: 8,
              fontSize: '14px',
              color: '#374151'
            }}>
              New Password
            </label>
            <input 
              type="password" 
              value={password} 
              onChange={(e)=>setPassword(e.target.value)} 
              required 
              placeholder="Enter your new password"
              style={{ 
                width: '100%', 
                padding: '14px 16px', 
                border: '2px solid #e5e7eb', 
                borderRadius: '12px',
                fontSize: '15px',
                backgroundColor: '#fafafa',
                transition: 'all 0.2s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#3b82f6';
                e.target.style.backgroundColor = '#fff';
                e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
                e.target.style.backgroundColor = '#fafafa';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>
          <div style={{ marginBottom: 32 }}>
            <label style={{ 
              display: 'block', 
              fontWeight: 600, 
              marginBottom: 8,
              fontSize: '14px',
              color: '#374151'
            }}>
              Confirm Password
            </label>
            <input 
              type="password" 
              value={confirm} 
              onChange={(e)=>setConfirm(e.target.value)} 
              required 
              placeholder="Confirm your new password"
              style={{ 
                width: '100%', 
                padding: '14px 16px', 
                border: '2px solid #e5e7eb', 
                borderRadius: '12px',
                fontSize: '15px',
                backgroundColor: '#fafafa',
                transition: 'all 0.2s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#3b82f6';
                e.target.style.backgroundColor = '#fff';
                e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
                e.target.style.backgroundColor = '#fafafa';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>
          <button 
            type="submit" 
            disabled={loading} 
            style={{ 
              width: '100%', 
              padding: '16px', 
              background: loading ? '#9ca3af' : '#3b82f6', 
              color: '#fff', 
              border: 'none', 
              borderRadius: '12px', 
              fontWeight: 600,
              fontSize: '16px',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              boxShadow: loading ? 'none' : '0 4px 6px rgba(59, 130, 246, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = '#2563eb';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 6px 12px rgba(59, 130, 246, 0.3)';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = '#3b82f6';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(59, 130, 246, 0.2)';
              }
            }}
          >
            {loading ? (
              <>
                <span style={{ 
                  width: '16px', 
                  height: '16px', 
                  border: '2px solid #fff', 
                  borderTop: '2px solid transparent', 
                  borderRadius: '50%', 
                  animation: 'spin 1s linear infinite' 
                }}></span>
                Setting Password...
              </>
            ) : (
              'Set Password'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function InvitePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <InviteForm />
    </Suspense>
  );
}