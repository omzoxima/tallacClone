'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

type Role = 'sales_representative' | 'territory_manager' | 'territory_admin' | 'business_head' | 'corporate_admin';
type Territory = { id: string; name: string };
type TelephonyLine = { id: string; lineNumber: string; territoryId: string; lineType: string; phoneNumber: string };

export default function InviteUserPage() {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [role, setRole] = useState<Role>('sales_representative');
  const [status, setStatus] = useState('Active');
  const [territories, setTerritories] = useState<Territory[]>([]);
  const [assignedTerritories, setAssignedTerritories] = useState<Array<{id: string, territoryId: string}>>([]);
  const [telephonyLines, setTelephonyLines] = useState<TelephonyLine[]>([]);
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');
  const [saving, setSaving] = useState(false);

  const jwt = typeof window !== 'undefined' ? localStorage.getItem('jwt') : '';
  const baseUrl = process.env.NEXT_PUBLIC_API || 'http://localhost:4000';

  useEffect(() => {
    fetchTerritories();
  }, []);

  const fetchTerritories = async () => {
    try {
      const response = await axios.get(`${baseUrl}/territories`, {
        headers: { Authorization: `Bearer ${jwt}` }
      });
      setTerritories(response.data);
    } catch (error) {
      console.error('Error fetching territories:', error);
    }
  };

  const addTerritory = () => {
    setAssignedTerritories([...assignedTerritories, { id: Date.now().toString(), territoryId: '' }]);
  };

  const removeTerritory = (id: string) => {
    setAssignedTerritories(assignedTerritories.filter(t => t.id !== id));
  };

  const updateTerritory = (id: string, field: string, value: any) => {
    setAssignedTerritories(assignedTerritories.map(t => 
      t.id === id ? { ...t, [field]: value } : t
    ));
  };

  const addTelephonyLine = () => {
    setTelephonyLines([...telephonyLines, { 
      id: Date.now().toString(), 
      lineNumber: '', 
      territoryId: '', 
      lineType: 'Manual', 
      phoneNumber: '' 
    }]);
  };

  const removeTelephonyLine = (id: string) => {
    setTelephonyLines(telephonyLines.filter(t => t.id !== id));
  };

  const updateTelephonyLine = (id: string, field: string, value: any) => {
    setTelephonyLines(telephonyLines.map(t => 
      t.id === id ? { ...t, [field]: value } : t
    ));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setOk('');
    if (!email || !firstName || !lastName) return setError('Email, First Name, and Last Name are required');
    setSaving(true);
    try {
      await axios.post(`${baseUrl}/users/create-invite`, {
        email,
        firstName,
        lastName,
        phone: phone || undefined,
        location: location || undefined,
        role,
        status,
        assignedTerritories: assignedTerritories.filter(t => t.territoryId).map(t => t.territoryId),
        telephonyLines: telephonyLines.filter(t => t.lineNumber).map(t => ({
          lineNumber: t.lineNumber,
          territoryId: t.territoryId,
          lineType: t.lineType,
          phoneNumber: t.phoneNumber
        }))
      }, { headers: { Authorization: `Bearer ${jwt}` } });
      setOk('User invitation sent successfully!');
      // Reset form
      setEmail('');
      setFirstName('');
      setLastName('');
      setPhone('');
      setLocation('');
      setRole('sales_representative');
      setStatus('Active');
      setAssignedTerritories([]);
      setTelephonyLines([]);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Unable to send invitation');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ padding: '24px 32px', backgroundColor: '#f5f7fa', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1a202c', marginBottom: '8px' }}>
          Invite New User
        </h1>
        <p style={{ color: '#718096', fontSize: '14px' }}>
          Create a new user account and send invitation email
        </p>
      </div>

      {error && (
        <div style={{
          backgroundColor: '#fed7d7',
          border: '1px solid #fc8181',
          padding: '12px',
          borderRadius: '8px',
          color: '#c53030',
          marginBottom: '24px'
        }}>
          {error}
        </div>
      )}

      {ok && (
        <div style={{
          backgroundColor: '#c6f6d5',
          border: '1px solid #68d391',
          padding: '12px',
          borderRadius: '8px',
          color: '#22543d',
          marginBottom: '24px'
        }}>
          {ok}
        </div>
      )}

      <form onSubmit={submit} style={{
        backgroundColor: '#fff',
        padding: '40px',
        borderRadius: '16px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        border: '1px solid #e5e7eb',
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        {/* Basic Information */}
        <div style={{ 
          marginBottom: '40px',
          paddingBottom: '24px',
          borderBottom: '2px solid #f3f4f6'
        }}>
          <h3 style={{ 
            marginTop: 0, 
            marginBottom: '24px', 
            fontSize: '20px', 
            fontWeight: '700', 
            color: '#1f2937',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <span style={{
              width: '32px',
              height: '32px',
              backgroundColor: '#3b82f6',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '16px'
            }}>👤</span>
            Basic Information
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
            <div>
              <label style={{ 
                display: 'block', 
                fontSize: '14px', 
                fontWeight: '600', 
                color: '#374151', 
                marginBottom: '8px' 
              }}>
                First Name *
              </label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Enter first name"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '15px',
                  transition: 'all 0.2s ease',
                  backgroundColor: '#fafafa',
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
            <div>
              <label style={{ 
                display: 'block', 
                fontSize: '14px', 
                fontWeight: '600', 
                color: '#374151', 
                marginBottom: '8px' 
              }}>
                Last Name *
              </label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Enter last name"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '15px',
                  transition: 'all 0.2s ease',
                  backgroundColor: '#fafafa',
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
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
            <div>
              <label style={{ 
                display: 'block', 
                fontSize: '14px', 
                fontWeight: '600', 
                color: '#374151', 
                marginBottom: '8px' 
              }}>
                Email *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '15px',
                  transition: 'all 0.2s ease',
                  backgroundColor: '#fafafa',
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
            <div>
              <label style={{ 
                display: 'block', 
                fontSize: '14px', 
                fontWeight: '600', 
                color: '#374151', 
                marginBottom: '8px' 
              }}>
                Phone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter phone number"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '15px',
                  transition: 'all 0.2s ease',
                  backgroundColor: '#fafafa',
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
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
            <div>
              <label style={{ 
                display: 'block', 
                fontSize: '14px', 
                fontWeight: '600', 
                color: '#374151', 
                marginBottom: '8px' 
              }}>
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter location"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '15px',
                  transition: 'all 0.2s ease',
                  backgroundColor: '#fafafa',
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
            <div>
              <label style={{ 
                display: 'block', 
                fontSize: '14px', 
                fontWeight: '600', 
                color: '#374151', 
                marginBottom: '8px' 
              }}>
                Role *
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as Role)}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '15px',
                  backgroundColor: '#fafafa',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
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
              >
                <option value="sales_representative">Sales Representative</option>
                <option value="territory_manager">Territory Manager</option>
                <option value="territory_admin">Territory Admin</option>
                <option value="business_head">Business Head</option>
                <option value="corporate_admin">Corporate Admin</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: '0' }}>
            <label style={{ 
              display: 'block', 
              fontSize: '14px', 
              fontWeight: '600', 
              color: '#374151', 
              marginBottom: '8px' 
            }}>
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              style={{
                width: '100%',
                padding: '14px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '12px',
                fontSize: '15px',
                backgroundColor: '#fafafa',
                transition: 'all 0.2s ease',
                cursor: 'pointer',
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
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Assigned Territories */}
        <div style={{ 
          marginBottom: '40px',
          paddingBottom: '24px',
          borderBottom: '2px solid #f3f4f6'
        }}>
          <h3 style={{ 
            marginBottom: '24px', 
            fontSize: '20px', 
            fontWeight: '700', 
            color: '#1f2937',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <span style={{
              width: '32px',
              height: '32px',
              backgroundColor: '#10b981',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '16px'
            }}>🗺️</span>
            Assigned Territories
          </h3>
          
          <div style={{ 
            border: '2px solid #e5e7eb', 
            borderRadius: '16px', 
            overflow: 'hidden', 
            marginBottom: '24px',
            backgroundColor: '#fff',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '60px 1fr 80px', 
              backgroundColor: '#f8fafc', 
              padding: '16px 20px', 
              borderBottom: '2px solid #e5e7eb', 
              fontWeight: '700', 
              fontSize: '14px', 
              color: '#374151' 
            }}>
              <div>No.</div>
              <div>Territory *</div>
              <div style={{ textAlign: 'center' }}>Actions</div>
            </div>
            
            {assignedTerritories.map((territory, index) => (
              <div key={territory.id} style={{ 
                display: 'grid', 
                gridTemplateColumns: '60px 1fr 80px', 
                padding: '16px 20px', 
                borderBottom: '1px solid #f3f4f6', 
                alignItems: 'center',
                backgroundColor: index % 2 === 0 ? '#fff' : '#fafafa'
              }}>
                <div style={{ 
                  fontWeight: '600', 
                  color: '#6b7280',
                  fontSize: '14px'
                }}>
                  {index + 1}
                </div>
                <div>
                  <select
                    value={territory.territoryId}
                    onChange={(e) => updateTerritory(territory.id, 'territoryId', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '10px',
                      fontSize: '14px',
                      backgroundColor: '#fff',
                      transition: 'all 0.2s ease',
                      cursor: 'pointer'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#10b981';
                      e.target.style.boxShadow = '0 0 0 3px rgba(16, 185, 129, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <option value="">Select Territory</option>
                    {territories.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <button
                    type="button"
                    onClick={() => removeTerritory(territory.id)}
                    style={{
                      width: '32px',
                      height: '32px',
                      background: '#fee2e2',
                      border: '2px solid #fecaca',
                      color: '#dc2626',
                      cursor: 'pointer',
                      fontSize: '16px',
                      fontWeight: '600',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#fecaca';
                      e.currentTarget.style.borderColor = '#f87171';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#fee2e2';
                      e.currentTarget.style.borderColor = '#fecaca';
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
            
            {assignedTerritories.length === 0 && (
              <div style={{
                padding: '40px 20px',
                textAlign: 'center',
                color: '#6b7280',
                fontSize: '14px'
              }}>
                No territories assigned yet. Click "Add Territory" to get started.
              </div>
            )}
          </div>
          
          <div style={{ marginBottom: '0' }}>
            <button
              type="button"
              onClick={addTerritory}
              style={{
                padding: '14px 24px',
                backgroundColor: '#10b981',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 4px rgba(16, 185, 129, 0.2)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#059669';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 4px 8px rgba(16, 185, 129, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#10b981';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(16, 185, 129, 0.2)';
              }}
            >
              ➕ Add Territory
            </button>
          </div>
        </div>

        {/* Telephony Lines */}
        <div style={{ 
          marginBottom: '40px',
          paddingBottom: '24px',
          borderBottom: '2px solid #f3f4f6'
        }}>
          <h3 style={{ 
            marginBottom: '24px', 
            fontSize: '20px', 
            fontWeight: '700', 
            color: '#1f2937',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <span style={{
              width: '32px',
              height: '32px',
              backgroundColor: '#8b5cf6',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '16px'
            }}>📞</span>
            Telephony Lines
          </h3>
          
          <div style={{ 
            border: '2px solid #e5e7eb', 
            borderRadius: '16px', 
            overflow: 'hidden', 
            marginBottom: '24px',
            backgroundColor: '#fff',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '60px 1fr 1fr 1fr 1fr 80px', 
              backgroundColor: '#f8fafc', 
              padding: '16px 20px', 
              borderBottom: '2px solid #e5e7eb', 
              fontWeight: '700', 
              fontSize: '14px', 
              color: '#374151' 
            }}>
              <div>No.</div>
              <div>Line Number *</div>
              <div>Territory</div>
              <div>Line Type</div>
              <div>Phone Number</div>
              <div style={{ textAlign: 'center' }}>Actions</div>
            </div>
            
            {telephonyLines.map((line, index) => (
              <div key={line.id} style={{ 
                display: 'grid', 
                gridTemplateColumns: '60px 1fr 1fr 1fr 1fr 80px', 
                padding: '16px 20px', 
                borderBottom: '1px solid #f3f4f6', 
                alignItems: 'center',
                backgroundColor: index % 2 === 0 ? '#fff' : '#fafafa'
              }}>
                <div style={{ 
                  fontWeight: '600', 
                  color: '#6b7280',
                  fontSize: '14px'
                }}>
                  {index + 1}
                </div>
                <div>
                  <input
                    type="text"
                    value={line.lineNumber}
                    onChange={(e) => updateTelephonyLine(line.id, 'lineNumber', e.target.value)}
                    placeholder="Line Number"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '10px',
                      fontSize: '14px',
                      transition: 'all 0.2s ease',
                      backgroundColor: '#fff',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#8b5cf6';
                      e.target.style.boxShadow = '0 0 0 3px rgba(139, 92, 246, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
                <div>
                  <select
                    value={line.territoryId}
                    onChange={(e) => updateTelephonyLine(line.id, 'territoryId', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '10px',
                      fontSize: '14px',
                      backgroundColor: '#fff',
                      transition: 'all 0.2s ease',
                      cursor: 'pointer'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#8b5cf6';
                      e.target.style.boxShadow = '0 0 0 3px rgba(139, 92, 246, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <option value="">Select Territory</option>
                    {territories.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <select
                    value={line.lineType}
                    onChange={(e) => updateTelephonyLine(line.id, 'lineType', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '10px',
                      fontSize: '14px',
                      backgroundColor: '#fff',
                      transition: 'all 0.2s ease',
                      cursor: 'pointer'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#8b5cf6';
                      e.target.style.boxShadow = '0 0 0 3px rgba(139, 92, 246, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <option value="Manual">Manual</option>
                    <option value="RingCentral">RingCentral</option>
                  </select>
                </div>
                <div>
                  <input
                    type="tel"
                    value={line.phoneNumber}
                    onChange={(e) => updateTelephonyLine(line.id, 'phoneNumber', e.target.value)}
                    placeholder="Phone Number"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '10px',
                      fontSize: '14px',
                      transition: 'all 0.2s ease',
                      backgroundColor: '#fff',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#8b5cf6';
                      e.target.style.boxShadow = '0 0 0 3px rgba(139, 92, 246, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e5e7eb';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <button
                    type="button"
                    onClick={() => removeTelephonyLine(line.id)}
                    style={{
                      width: '32px',
                      height: '32px',
                      background: '#fee2e2',
                      border: '2px solid #fecaca',
                      color: '#dc2626',
                      cursor: 'pointer',
                      fontSize: '16px',
                      fontWeight: '600',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#fecaca';
                      e.currentTarget.style.borderColor = '#f87171';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#fee2e2';
                      e.currentTarget.style.borderColor = '#fecaca';
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
            
            {telephonyLines.length === 0 && (
              <div style={{
                padding: '40px 20px',
                textAlign: 'center',
                color: '#6b7280',
                fontSize: '14px'
              }}>
                No telephony lines added yet. Click "Add Telephony Line" to get started.
              </div>
            )}
          </div>
          
          <div style={{ marginBottom: '0' }}>
            <button
              type="button"
              onClick={addTelephonyLine}
              style={{
                padding: '14px 24px',
                backgroundColor: '#8b5cf6',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 4px rgba(139, 92, 246, 0.2)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#7c3aed';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 4px 8px rgba(139, 92, 246, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#8b5cf6';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(139, 92, 246, 0.2)';
              }}
            >
              ➕ Add Telephony Line
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <div style={{ 
          display: 'flex', 
          gap: '16px', 
          justifyContent: 'flex-end',
          paddingTop: '24px',
          borderTop: '2px solid #f3f4f6'
        }}>
          <button
            type="button"
            onClick={() => window.history.back()}
            style={{
              padding: '16px 32px',
              backgroundColor: '#f9fafb',
              color: '#374151',
              border: '2px solid #e5e7eb',
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f3f4f6';
              e.currentTarget.style.borderColor = '#d1d5db';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#f9fafb';
              e.currentTarget.style.borderColor = '#e5e7eb';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            style={{
              padding: '16px 32px',
              backgroundColor: saving ? '#9ca3af' : '#3b82f6',
              color: '#fff',
              border: 'none',
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: '600',
              cursor: saving ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              boxShadow: saving ? 'none' : '0 4px 6px rgba(59, 130, 246, 0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseEnter={(e) => {
              if (!saving) {
                e.currentTarget.style.backgroundColor = '#2563eb';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 6px 12px rgba(59, 130, 246, 0.3)';
              }
            }}
            onMouseLeave={(e) => {
              if (!saving) {
                e.currentTarget.style.backgroundColor = '#3b82f6';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(59, 130, 246, 0.2)';
              }
            }}
          >
            {saving ? (
              <>
                <span style={{ 
                  width: '16px', 
                  height: '16px', 
                  border: '2px solid #fff', 
                  borderTop: '2px solid transparent', 
                  borderRadius: '50%', 
                  animation: 'spin 1s linear infinite' 
                }}></span>
                Sending Invitation...
              </>
            ) : (
              <>
                📧 Send Invitation
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}