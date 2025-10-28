'use client';

export default function LeadsPage() {
  const leads = [
    { id: 1, company: 'Tech Innovations Ltd', contact: 'Priya Shah', email: 'priya@tech.com', value: '₹5.2L', stage: 'Proposal', probability: 75, nextAction: 'Follow-up call', dueDate: 'Today' },
    { id: 2, company: 'Smart Solutions Inc', contact: 'Amit Kumar', email: 'amit@smart.com', value: '₹8.5L', stage: 'Negotiation', probability: 85, nextAction: 'Send contract', dueDate: 'Tomorrow' },
    { id: 3, company: 'Digital World Pvt', contact: 'Neha Reddy', email: 'neha@digital.com', value: '₹3.8L', stage: 'Qualified', probability: 60, nextAction: 'Demo scheduled', dueDate: 'In 2 days' },
    { id: 4, company: 'Future Tech Co', contact: 'Rahul Mehta', email: 'rahul@future.com', value: '₹12L', stage: 'Proposal', probability: 70, nextAction: 'Presentation', dueDate: 'Today' },
    { id: 5, company: 'Cloud Systems Ltd', contact: 'Sanjay Gupta', email: 'sanjay@cloud.com', value: '₹6.5L', stage: 'Contacted', probability: 45, nextAction: 'Needs analysis', dueDate: 'In 3 days' },
  ];

  const stages = ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Closed'];
  
  const getStageColor = (stage: string) => {
    const colors: {[key: string]: {bg: string, text: string}} = {
      'New': { bg: '#dbeafe', text: '#1e40af' },
      'Contacted': { bg: '#e0e7ff', text: '#3730a3' },
      'Qualified': { bg: '#e9d5ff', text: '#6b21a8' },
      'Proposal': { bg: '#fef3c7', text: '#92400e' },
      'Negotiation': { bg: '#fed7aa', text: '#9a3412' },
      'Closed': { bg: '#d1fae5', text: '#065f46' }
    };
    return colors[stage] || { bg: '#e2e8f0', text: '#4a5568' };
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#1a202c', marginBottom: '8px' }}>
            Leads Pipeline
          </h1>
          <p style={{ color: '#718096', fontSize: '14px' }}>
            Manage your sales pipeline and track deal progress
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
          + New Lead
        </button>
      </div>

      {/* Pipeline Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        {[
          { stage: 'Total Pipeline', count: 42, value: '₹156L', color: '#667eea' },
          { stage: 'Proposal', count: 12, value: '₹48L', color: '#ed8936' },
          { stage: 'Negotiation', count: 8, value: '₹72L', color: '#f59e0b' },
          { stage: 'Closed', count: 15, value: '₹98L', color: '#48bb78' }
        ].map((stat, idx) => (
          <div key={idx} style={{
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            border: '1px solid #e2e8f0',
            borderTop: `4px solid ${stat.color}`
          }}>
            <p style={{ color: '#718096', fontSize: '12px', marginBottom: '8px', fontWeight: '600' }}>{stat.stage.toUpperCase()}</p>
            <h3 style={{ fontSize: '28px', fontWeight: '700', color: '#2d3748', margin: '0 0 4px 0' }}>{stat.count}</h3>
            <p style={{ fontSize: '14px', color: '#48bb78', fontWeight: '600', margin: 0 }}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Pipeline Stages Visualization */}
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '32px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        border: '1px solid #e2e8f0'
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1a202c', marginBottom: '20px' }}>
          Pipeline Funnel
        </h3>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}>
          {stages.map((stage, idx) => {
            const values = [100, 85, 70, 55, 40, 30];
            return (
              <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: '#4a5568', marginBottom: '8px' }}>
                  {stage}
                </span>
                <div style={{
                  width: '100%',
                  height: `${values[idx] * 1.5}px`,
                  background: `linear-gradient(to top, #667eea, #764ba2)`,
                  borderRadius: '8px 8px 0 0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontWeight: '700',
                  fontSize: '14px'
                }}>
                  {values[idx]}%
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Leads Table */}
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        border: '1px solid #e2e8f0',
        overflow: 'hidden'
      }}>
        <div style={{ padding: '20px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1a202c', margin: 0 }}>
            Active Leads
          </h3>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{
              padding: '8px 16px',
              backgroundColor: '#f7fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer'
            }}>Filter</button>
            <button style={{
              padding: '8px 16px',
              backgroundColor: '#f7fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer'
            }}>Sort</button>
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f7fafc' }}>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '600', color: '#4a5568' }}>Company</th>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '600', color: '#4a5568' }}>Contact</th>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '600', color: '#4a5568' }}>Deal Value</th>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '600', color: '#4a5568' }}>Stage</th>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '600', color: '#4a5568' }}>Probability</th>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '600', color: '#4a5568' }}>Next Action</th>
                <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '600', color: '#4a5568' }}>Due</th>
                <th style={{ padding: '16px', textAlign: 'right', fontSize: '13px', fontWeight: '600', color: '#4a5568' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => {
                const stageStyle = getStageColor(lead.stage);
                return (
                  <tr key={lead.id} style={{
                    borderBottom: '1px solid #e2e8f0',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f7fafc'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <td style={{ padding: '16px' }}>
                      <div>
                        <div style={{ fontWeight: '600', color: '#2d3748', fontSize: '14px', marginBottom: '2px' }}>
                          {lead.company}
                        </div>
                        <div style={{ fontSize: '12px', color: '#a0aec0' }}>{lead.email}</div>
                      </div>
                    </td>
                    <td style={{ padding: '16px', fontSize: '14px', color: '#4a5568' }}>
                      👤 {lead.contact}
                    </td>
                    <td style={{ padding: '16px', fontSize: '14px', fontWeight: '700', color: '#48bb78' }}>
                      {lead.value}
                    </td>
                    <td style={{ padding: '16px' }}>
                      <span style={{
                        padding: '6px 12px',
                        backgroundColor: stageStyle.bg,
                        color: stageStyle.text,
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {lead.stage}
                      </span>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{
                          flex: 1,
                          height: '6px',
                          backgroundColor: '#f7fafc',
                          borderRadius: '3px',
                          overflow: 'hidden',
                          maxWidth: '80px'
                        }}>
                          <div style={{
                            width: `${lead.probability}%`,
                            height: '100%',
                            backgroundColor: lead.probability > 70 ? '#48bb78' : lead.probability > 50 ? '#ed8936' : '#667eea'
                          }}></div>
                        </div>
                        <span style={{ fontSize: '13px', fontWeight: '600', color: '#4a5568' }}>
                          {lead.probability}%
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '16px', fontSize: '13px', color: '#4a5568' }}>
                      {lead.nextAction}
                    </td>
                    <td style={{ padding: '16px' }}>
                      <span style={{
                        padding: '4px 8px',
                        backgroundColor: lead.dueDate === 'Today' ? '#fed7d7' : '#e2e8f0',
                        color: lead.dueDate === 'Today' ? '#c53030' : '#4a5568',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontWeight: '600'
                      }}>
                        {lead.dueDate}
                      </span>
                    </td>
                    <td style={{ padding: '16px', textAlign: 'right' }}>
                      <button style={{
                        padding: '6px 12px',
                        backgroundColor: '#667eea',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '13px',
                        cursor: 'pointer',
                        fontWeight: '600'
                      }}>View</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

