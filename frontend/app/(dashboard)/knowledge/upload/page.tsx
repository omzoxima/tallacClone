'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

type Knowledge = {
  id: string;
  title: string;
  description?: string;
  fileUrl: string;
  fileType?: string;
  uploadedBy?: {
    firstName: string;
    lastName: string;
  };
  territory?: {
    name: string;
  };
  visibility: string;
  createdAt: string;
};

export default function KnowledgeUploadPage() {
  const [knowledge, setKnowledge] = useState<Knowledge[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterVisibility, setFilterVisibility] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);

  const jwt = typeof window !== 'undefined' ? localStorage.getItem('jwt') : '';
  const baseUrl = process.env.NEXT_PUBLIC_API || 'http://localhost:4000';

  // Form states
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    visibility: 'global',
    territoryId: ''
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    fetchKnowledge();
  }, []);

  const fetchKnowledge = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${baseUrl}/knowledge`, {
        headers: { Authorization: `Bearer ${jwt}` }
      });
      setKnowledge(response.data);
    } catch (error) {
      console.error('Error fetching knowledge:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;
    
    setUploading(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('visibility', formData.visibility);
      if (formData.territoryId) {
        formDataToSend.append('territoryId', formData.territoryId);
      }
      formDataToSend.append('file', selectedFile);

      await axios.post(`${baseUrl}/knowledge/upload`, formDataToSend, {
        headers: { 
          Authorization: `Bearer ${jwt}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setShowForm(false);
      setFormData({
        title: '',
        description: '',
        visibility: 'global',
        territoryId: ''
      });
      setSelectedFile(null);
      fetchKnowledge();
    } catch (error) {
      console.error('Error uploading knowledge:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this knowledge item?')) {
      try {
        await axios.delete(`${baseUrl}/knowledge/${id}`, {
          headers: { Authorization: `Bearer ${jwt}` }
        });
        fetchKnowledge();
      } catch (error) {
        console.error('Error deleting knowledge:', error);
      }
    }
  };

  const getFileIcon = (fileType?: string) => {
    if (!fileType) return '📄';
    if (fileType.includes('pdf')) return '📕';
    if (fileType.includes('word') || fileType.includes('doc')) return '📘';
    if (fileType.includes('excel') || fileType.includes('sheet')) return '📗';
    if (fileType.includes('image')) return '🖼️';
    if (fileType.includes('video')) return '🎥';
    if (fileType.includes('audio')) return '🎵';
    return '📄';
  };

  const getVisibilityColor = (visibility: string) => {
    switch (visibility) {
      case 'global': return '#4299e1';
      case 'territory': return '#48bb78';
      case 'role': return '#ed8936';
      default: return '#718096';
    }
  };

  const filteredKnowledge = knowledge.filter(item => {
    const matchesVisibility = filterVisibility === 'all' || item.visibility === filterVisibility;
    const matchesSearch = searchTerm === '' || 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesVisibility && matchesSearch;
  });

  if (loading) {
    return (
      <div style={{ padding: '24px', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', marginBottom: '16px' }}>△</div>
          <p style={{ color: '#718096' }}>Loading knowledge base...</p>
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
            Knowledge Base
          </h1>
          <button
            onClick={() => setShowForm(true)}
            style={{
              backgroundColor: '#4299e1',
              color: '#fff',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            ➕ Upload File
          </button>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label style={{ fontSize: '14px', color: '#4a5568', fontWeight: '600' }}>Visibility:</label>
            <select
              value={filterVisibility}
              onChange={(e) => setFilterVisibility(e.target.value)}
              style={{
                padding: '8px 12px',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                fontSize: '14px',
                backgroundColor: '#fff'
              }}
            >
              <option value="all">All</option>
              <option value="global">Global</option>
              <option value="territory">Territory</option>
              <option value="role">Role</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label style={{ fontSize: '14px', color: '#4a5568', fontWeight: '600' }}>Search:</label>
            <input
              type="text"
              placeholder="Search knowledge base..."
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

      {/* Knowledge Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
        {filteredKnowledge.map((item) => (
          <div key={item.id} style={{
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '24px' }}>{getFileIcon(item.fileType)}</span>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#2d3748', margin: '0 0 4px 0' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '12px', color: '#718096', margin: 0 }}>
                    {item.fileType || 'Unknown file type'}
                  </p>
                </div>
              </div>
              <span style={{
                padding: '4px 12px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: '600',
                backgroundColor: `${getVisibilityColor(item.visibility)}20`,
                color: getVisibilityColor(item.visibility)
              }}>
                {item.visibility}
              </span>
            </div>

            {item.description && (
              <p style={{ fontSize: '14px', color: '#4a5568', marginBottom: '16px', lineHeight: '1.5' }}>
                {item.description}
              </p>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '14px', color: '#718096' }}>👤</span>
                <span style={{ fontSize: '14px', color: '#4a5568' }}>
                  {item.uploadedBy?.firstName} {item.uploadedBy?.lastName}
                </span>
          </div>

              {item.territory && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '14px', color: '#718096' }}>🗺️</span>
                  <span style={{ fontSize: '14px', color: '#4a5568' }}>{item.territory.name}</span>
                </div>
              )}
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '14px', color: '#718096' }}>📅</span>
                <span style={{ fontSize: '14px', color: '#4a5568' }}>
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <a
                href={item.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#48bb78',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  textDecoration: 'none'
                }}
              >
                Download
              </a>
                  <button
                onClick={() => handleDelete(item.id)}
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

      {filteredKnowledge.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📚</div>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#2d3748', marginBottom: '8px' }}>
            No knowledge items found
          </h3>
          <p style={{ color: '#718096', fontSize: '14px' }}>
            {searchTerm || filterVisibility !== 'all'
              ? 'Try adjusting your search or filter criteria'
              : 'Upload your first knowledge item to get started'
            }
          </p>
        </div>
      )}

      {/* Upload Form Modal */}
      {showForm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            padding: '32px',
            width: '90%',
            maxWidth: '500px',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1a202c', margin: 0 }}>
                Upload Knowledge
              </h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setFormData({
                    title: '',
                    description: '',
                    visibility: 'global',
                    territoryId: ''
                  });
                  setSelectedFile(null);
            }}
            style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: '#718096'
                }}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#4a5568', marginBottom: '8px' }}>
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#4a5568', marginBottom: '8px' }}>
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px',
                    resize: 'vertical'
                  }}
                />
          </div>

              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#4a5568', marginBottom: '8px' }}>
                  File *
                </label>
                <input
                  type="file"
                  required
                  onChange={handleFileChange}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#4a5568', marginBottom: '8px' }}>
                  Visibility
                </label>
                <select
                  value={formData.visibility}
                  onChange={(e) => setFormData({ ...formData, visibility: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: '#fff'
                  }}
                >
                  <option value="global">Global (All Users)</option>
                  <option value="territory">Territory Specific</option>
                  <option value="role">Role Specific</option>
                </select>
            </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setFormData({
                      title: '',
                      description: '',
                      visibility: 'global',
                      territoryId: ''
                    });
                    setSelectedFile(null);
                  }}
                  style={{
                    padding: '12px 24px',
                    backgroundColor: '#f7fafc',
                    color: '#4a5568',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
            <button
                  type="submit"
              disabled={uploading}
              style={{
                    padding: '12px 24px',
                    backgroundColor: uploading ? '#a0aec0' : '#4299e1',
                color: '#fff',
                border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                cursor: uploading ? 'not-allowed' : 'pointer'
              }}
            >
              {uploading ? 'Uploading...' : 'Upload File'}
            </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}