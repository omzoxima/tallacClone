'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

type CallLog = {
  id: string;
  callType?: string;
  callDuration?: number;
  notes?: string;
  feedback?: string;
  status: string;
  scheduledAt?: string;
  user?: {
    firstName: string;
    lastName: string;
  };
  prospect?: {
    firstName: string;
    lastName: string;
    company: string;
  };
  createdAt: string;
  updatedAt: string;
};

export default function CallLogsPage() {
  const [callLogs, setCallLogs] = useState<CallLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const jwt = typeof window !== 'undefined' ? localStorage.getItem('jwt') : '';
  const baseUrl = process.env.NEXT_PUBLIC_API || 'http://localhost:4000';

  useEffect(() => {
    fetchCallLogs();
  }, []);

  const fetchCallLogs = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${baseUrl}/calllogs`, {
        headers: { Authorization: `Bearer ${jwt}` }
      });
      setCallLogs(response.data);
    } catch (error) {
      console.error('Error fetching call logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Connected': return '#48bb78';
      case 'Not Connected': return '#e53e3e';
      case 'Interested': return '#4299e1';
      case 'Not Interested': return '#ed8936';
      case 'Rescheduled': return '#9f7aea';
      default: return '#718096';
    }
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return 'N/A';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const filteredCallLogs = callLogs.filter(log => {
    const matchesStatus = filterStatus === 'all' || log.status === filterStatus;
    const matchesSearch = searchTerm === '' || 
      log.user?.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user?.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.prospect?.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.prospect?.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.prospect?.company.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  if (loading) {
    return (
      <div style={{ padding: '24px', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', marginBottom: '16px' }}>△</div>
          <p style={{ color: '#718096' }}>Loading call logs...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px 32px', backgroundColor: '#f5f7fa', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1a202c', marginBottom: '8px' }}>
          Call Logs
        </h1>
        <p style={{ color: '#718096', fontSize: '14px' }}>
          Track and manage all call activities
        </p>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', marginTop: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label style={{ fontSize: '14px', color: '#4a5568', fontWeight: '600' }}>Status:</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={{
                padding: '8px 12px',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                fontSize: '14px',
                backgroundColor: '#fff'
              }}
            >
              <option value="all">All</option>
              <option value="Connected">Connected</option>
              <option value="Not Connected">Not Connected</option>
              <option value="Interested">Interested</option>
              <option value="Not Interested">Not Interested</option>
              <option value="Rescheduled">Rescheduled</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label style={{ fontSize: '14px', color: '#4a5568', fontWeight: '600' }}>Search:</label>
            <input
              type="text"
              placeholder="Search call logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                padding: '8px 12px',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                fontSize: '14px',
                minWidth: '200px'
              }}
            />
          </div>
        </div>
      </div>

      {/* Call Logs List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {filteredCallLogs.map((log) => (
          <div key={log.id} style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            border: '1px solid #e2e8f0',
            transition: 'transform 0.2s, box-shadow 0.2s',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#2d3748', margin: '0 0 4px 0' }}>
                  {log.prospect?.firstName} {log.prospect?.lastName}
                </h3>
                <p style={{ fontSize: '14px', color: '#4a5568', margin: '0 0 4px 0' }}>
                  {log.prospect?.company}
                </p>
                <p style={{ fontSize: '12px', color: '#718096', margin: 0 }}>
                  Called by: {log.user?.firstName} {log.user?.lastName}
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: '999px',
                  fontSize: '12px',
                  fontWeight: '600',
                  backgroundColor: `${getStatusColor(log.status)}20`,
                  color: getStatusColor(log.status)
                }}>
                  {log.status}
                </span>
                <span style={{ fontSize: '12px', color: '#718096' }}>
                  {new Date(log.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '12px' }}>
              <div>
                <span style={{ fontSize: '12px', color: '#718096', fontWeight: '600' }}>Call Type:</span>
                <p style={{ fontSize: '14px', color: '#4a5568', margin: '2px 0 0 0' }}>
                  {log.callType || 'N/A'}
                </p>
              </div>
              <div>
                <span style={{ fontSize: '12px', color: '#718096', fontWeight: '600' }}>Duration:</span>
                <p style={{ fontSize: '14px', color: '#4a5568', margin: '2px 0 0 0' }}>
                  {formatDuration(log.callDuration)}
                </p>
              </div>
              {log.scheduledAt && (
                <div>
                  <span style={{ fontSize: '12px', color: '#718096', fontWeight: '600' }}>Scheduled:</span>
                  <p style={{ fontSize: '14px', color: '#4a5568', margin: '2px 0 0 0' }}>
                    {new Date(log.scheduledAt).toLocaleString()}
                  </p>
                </div>
              )}
            </div>

            {log.notes && (
              <div style={{ marginBottom: '12px' }}>
                <span style={{ fontSize: '12px', color: '#718096', fontWeight: '600' }}>Notes:</span>
                <p style={{ fontSize: '14px', color: '#4a5568', margin: '2px 0 0 0' }}>
                  {log.notes}
                </p>
              </div>
            )}

            {log.feedback && (
              <div style={{ marginBottom: '12px' }}>
                <span style={{ fontSize: '12px', color: '#718096', fontWeight: '600' }}>Feedback:</span>
                <p style={{ fontSize: '14px', color: '#4a5568', margin: '2px 0 0 0' }}>
                  {log.feedback}
                </p>
              </div>
            )}

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#4299e1',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                Edit
              </button>
              <button
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#e53e3e',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredCallLogs.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📞</div>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#2d3748', marginBottom: '8px' }}>
            No call logs found
          </h3>
          <p style={{ color: '#718096', fontSize: '14px' }}>
            {searchTerm || filterStatus !== 'all'
              ? 'Try adjusting your search or filter criteria'
              : 'Start making calls to see call logs here'
            }
          </p>
        </div>
      )}
    </div>
  );
}