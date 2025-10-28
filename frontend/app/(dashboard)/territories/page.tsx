"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';

type Territory = {
  id: string;
  name: string;
  uniqueId?: string;
  region?: string;
  doingBusinessAs?: string;
  status?: string;
  territoryOwner?: string;
  mobile?: string;
  address?: string;
  territoryManager?: string;
  email?: string;
  mapAddress?: string;
  createdAt: string;
  updatedAt: string;
};

export default function TerritoriesPage() {
  const [territories, setTerritories] = useState<Territory[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const jwt = typeof window !== 'undefined' ? localStorage.getItem('jwt') : '';
  const baseUrl = process.env.NEXT_PUBLIC_API || 'http://localhost:4000';

  useEffect(() => {
    fetchTerritories();
  }, []);

  const fetchTerritories = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${baseUrl}/territories`, {
        headers: { Authorization: `Bearer ${jwt}` }
      });
      setTerritories(response.data);
    } catch (error) {
      console.error('Error fetching territories:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTerritories = territories.filter(territory => {
    const matchesStatus = filterStatus === 'all' || territory.status === filterStatus;
    const matchesSearch = searchTerm === '' || 
      territory.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      territory.region?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      territory.territoryOwner?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  if (loading) {
    return (
      <div style={{ padding: '24px', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', marginBottom: '16px' }}>△</div>
          <p style={{ color: '#718096' }}>Loading territories...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px 32px', backgroundColor: '#f5f7fa', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1a202c', margin: 0 }}>
            Territories
          </h1>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link
              href="/territories/new"
              style={{
                backgroundColor: '#4299e1',
                color: '#fff',
                border: '1px solid #3182ce',
                padding: '8px 14px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: '600',
                lineHeight: 1,
                height: '36px',
                cursor: 'pointer',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              ➕ Create Territory
            </Link>
            <label style={{
              backgroundColor: '#4a5568',
              color: '#fff',
              border: '1px solid #2d3748',
              padding: '8px 14px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: '600',
              lineHeight: 1,
              height: '36px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer'
            }}>
              ⬆️ Upload CSV/XLSX
              <input type="file" accept=".csv,.xlsx" style={{ display: 'none' }} onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const fd = new FormData();
                fd.append('file', file);
                try {
                  await axios.post(`${baseUrl}/territories/upload`, fd, {
                    headers: { Authorization: `Bearer ${jwt}` }
                  });
                  fetchTerritories();
                } catch (err) {
                  console.error('Upload territories failed', err);
                  alert('Upload failed');
                }
              }} />
            </label>
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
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
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label style={{ fontSize: '14px', color: '#4a5568', fontWeight: '600' }}>Search:</label>
            <input
              type="text"
              placeholder="Search territories..."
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

      {/* Territories Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
        {filteredTerritories.map((territory) => (
          <div key={territory.id} style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            border: '1px solid #e2e8f0',
            transition: 'transform 0.2s, box-shadow 0.2s',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#2d3748', margin: 0 }}>
                {territory.name}
              </h3>
              <span style={{
                padding: '4px 12px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: '600',
                backgroundColor: territory.status === 'Active' ? '#c6f6d5' : '#fed7d7',
                color: territory.status === 'Active' ? '#22543d' : '#c53030'
              }}>
                {territory.status || 'Active'}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              {territory.region && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#718096' }}>📍</span>
                  <span style={{ fontSize: '14px', color: '#4a5568' }}>{territory.region}</span>
                </div>
              )}
              
              {territory.territoryOwner && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#718096' }}>👤</span>
                  <span style={{ fontSize: '14px', color: '#4a5568' }}>{territory.territoryOwner}</span>
                </div>
              )}
              
              {territory.territoryManager && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#718096' }}>👨‍💼</span>
                  <span style={{ fontSize: '14px', color: '#4a5568' }}>{territory.territoryManager}</span>
                </div>
              )}
              
              {territory.email && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#718096' }}>📧</span>
                  <span style={{ fontSize: '14px', color: '#4a5568' }}>{territory.email}</span>
                </div>
              )}
            </div>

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

      {filteredTerritories.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🗺️</div>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#2d3748', marginBottom: '8px' }}>
            No territories found
          </h3>
          <p style={{ color: '#718096', fontSize: '14px' }}>
            {searchTerm || filterStatus !== 'all' 
              ? 'Try adjusting your search or filter criteria'
              : 'Create your first territory to get started'
            }
          </p>
        </div>
      )}
    </div>
  );
}