'use client';

export default function TeamPage() {
  const teamMembers = [
    { id: 1, name: 'Rajesh Kumar', role: 'Sales Manager', location: 'Delhi NCR', calls: 142, conversions: 45, status: 'active', avatar: '👨‍💼' },
    { id: 2, name: 'Priya Sharma', role: 'Sales Executive', location: 'Mumbai', calls: 128, conversions: 38, status: 'active', avatar: '👩‍💼' },
    { id: 3, name: 'Amit Patel', role: 'Sales Executive', location: 'Bangalore', calls: 115, conversions: 32, status: 'active', avatar: '👨‍💻' },
    { id: 4, name: 'Sneha Singh', role: 'Territory Manager', location: 'Pune', calls: 98, conversions: 28, status: 'active', avatar: '👩‍💻' },
    { id: 5, name: 'Rahul Verma', role: 'Sales Executive', location: 'Hyderabad', calls: 87, conversions: 24, status: 'away', avatar: '👨' },
    { id: 6, name: 'Kavita Reddy', role: 'Sales Executive', location: 'Chennai', calls: 76, conversions: 21, status: 'active', avatar: '👩' },
  ];

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#1a202c', marginBottom: '8px' }}>
            Team Management
          </h1>
          <p style={{ color: '#718096', fontSize: '14px' }}>
            Manage your sales team and track performance
          </p>
        </div>
        <button style={{
          padding: '12px 24px',
          backgroundColor: '#667eea',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: '600',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(102, 126, 234, 0.3)'
        }}>
          + Add Team Member
        </button>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        {[
          { label: 'Total Team', value: '24', icon: '👥', color: '#667eea' },
          { label: 'Active Now', value: '18', icon: '🟢', color: '#48bb78' },
          { label: 'On Leave', value: '3', icon: '🏖️', color: '#ed8936' },
          { label: 'Top Performer', value: 'Rajesh K.', icon: '🏆', color: '#f59e0b' }
        ].map((stat, idx) => (
          <div key={idx} style={{
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <p style={{ color: '#718096', fontSize: '13px', marginBottom: '8px' }}>{stat.label}</p>
                <h3 style={{ fontSize: '24px', fontWeight: '700', color: '#2d3748', margin: 0 }}>{stat.value}</h3>
              </div>
              <div style={{
                width: '40px',
                height: '40px',
                backgroundColor: `${stat.color}15`,
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px'
              }}>{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Team Members Table */}
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        border: '1px solid #e2e8f0',
        overflow: 'hidden'
      }}>
        <div style={{ padding: '20px', borderBottom: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1a202c', margin: 0 }}>
            Team Members
          </h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f7fafc' }}>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '600', color: '#4a5568', borderBottom: '1px solid #e2e8f0' }}>Member</th>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '600', color: '#4a5568', borderBottom: '1px solid #e2e8f0' }}>Role</th>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '600', color: '#4a5568', borderBottom: '1px solid #e2e8f0' }}>Location</th>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '600', color: '#4a5568', borderBottom: '1px solid #e2e8f0' }}>Calls</th>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '600', color: '#4a5568', borderBottom: '1px solid #e2e8f0' }}>Conversions</th>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '600', color: '#4a5568', borderBottom: '1px solid #e2e8f0' }}>Status</th>
                <th style={{ padding: '16px', textAlign: 'right', fontSize: '13px', fontWeight: '600', color: '#4a5568', borderBottom: '1px solid #e2e8f0' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {teamMembers.map((member) => (
                <tr key={member.id} style={{
                  borderBottom: '1px solid #e2e8f0',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f7fafc'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: '#e2e8f0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px'
                      }}>{member.avatar}</div>
                      <div>
                        <div style={{ fontWeight: '600', color: '#2d3748', fontSize: '14px' }}>{member.name}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px', fontSize: '14px', color: '#4a5568' }}>{member.role}</td>
                  <td style={{ padding: '16px', fontSize: '14px', color: '#4a5568' }}>📍 {member.location}</td>
                  <td style={{ padding: '16px', fontSize: '14px', color: '#4a5568', fontWeight: '600' }}>{member.calls}</td>
                  <td style={{ padding: '16px', fontSize: '14px', color: '#48bb78', fontWeight: '600' }}>{member.conversions}</td>
                  <td style={{ padding: '16px' }}>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '600',
                      backgroundColor: member.status === 'active' ? '#c6f6d5' : '#fed7d7',
                      color: member.status === 'active' ? '#22543d' : '#742a2a'
                    }}>
                      {member.status === 'active' ? '🟢 Active' : '🔴 Away'}
                    </span>
                  </td>
                  <td style={{ padding: '16px', textAlign: 'right' }}>
                    <button style={{
                      padding: '6px 12px',
                      backgroundColor: '#f7fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '6px',
                      fontSize: '13px',
                      cursor: 'pointer',
                      marginRight: '8px'
                    }}>View</button>
                    <button style={{
                      padding: '6px 12px',
                      backgroundColor: '#667eea',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '13px',
                      cursor: 'pointer'
                    }}>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

