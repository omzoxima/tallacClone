'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
};

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [dateString, setDateString] = useState<string>('');

  const [kpiData, setKpiData] = useState({
    totalTeamMembers: 0,
    activeLocations: 0,
    totalProspects: 0,
    activeLeads: 0,
    callsToday: 0,
    conversionRate: 0,
    territoryCoverage: 0,
    pendingTasks: 0
  });

  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  const [topPerformers, setTopPerformers] = useState<any[]>([]);

  const jwt = typeof window !== 'undefined' ? localStorage.getItem('jwt') : '';
  const baseUrl = process.env.NEXT_PUBLIC_API || 'http://localhost:4000';

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    setDateString(
      new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    );
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Use optimized endpoints with minimal data
      const [usersRes, territoriesRes, prospectsRes, callLogsStatsRes] = await Promise.all([
        axios.get(`${baseUrl}/users/dashboard-stats`, { headers: { Authorization: `Bearer ${jwt}` }}).catch(() => ({ data: { totalUsers: 0, activeUsers: 0 } })),
        axios.get(`${baseUrl}/territories`, { headers: { Authorization: `Bearer ${jwt}` }}).catch(() => ({ data: [] })),
        axios.get(`${baseUrl}/prospects`, { headers: { Authorization: `Bearer ${jwt}` }}).catch(() => ({ data: [] })),
        axios.get(`${baseUrl}/calllogs/dashboard-stats`, { headers: { Authorization: `Bearer ${jwt}` }}).catch(() => ({ data: { callsToday: 0 } }))
      ]);

      const userStats = usersRes.data || { totalUsers: 0, activeUsers: 0, users: [] };
      const users = userStats.users || [];
      const territories = territoriesRes.data || [];
      const prospects = prospectsRes.data || [];
      const callLogsStats = callLogsStatsRes.data || { callsToday: 0 };

      // Calculate KPIs
      const todayCalls = callLogsStats.callsToday || 0;

      const activeProspects = prospects.filter((p: any) => 
        ['new', 'contacted', 'qualified'].includes(p.status)
      ).length;

      const convertedProspects = prospects.filter((p: any) => 
        p.status === 'converted'
      ).length;

      const conversionRate = prospects.length > 0 ? 
        (convertedProspects / prospects.length) * 100 : 0;

      setKpiData({
        totalTeamMembers: userStats.totalUsers || 0,
        activeLocations: territories.filter((t: any) => t.status === 'Active').length,
        totalProspects: prospects.length,
        activeLeads: activeProspects,
        callsToday: todayCalls,
        conversionRate: Math.round(conversionRate * 10) / 10,
        territoryCoverage: territories.length > 0 ? 95 : 0,
        pendingTasks: prospects.filter((p: any) => p.status === 'new').length
      });

      // Set recent activities (last 4 prospects)
      setRecentActivities(
        prospects.slice(0, 4).map((prospect: any) => {
          // Find the actual user data
          const user = users.find((u: any) => u.id === prospect.assignedUserId);
          return {
            id: prospect.id,
            user: user ? `${user.firstName} ${user.lastName}` : 'Unassigned',
            action: 'Added new prospect',
            company: prospect.company,
            time: new Date(prospect.createdAt).toLocaleString()
          };
        })
      );

      // Set top performers (using actual user data)
      const performerStats = prospects.reduce((acc: any, prospect: any) => {
        const userId = prospect.assignedUserId;
        if (!userId) return acc;
        
        if (!acc[userId]) {
          acc[userId] = {
            id: userId,
            prospects: 0,
            conversions: 0
          };
        }
        
        acc[userId].prospects++;
        if (prospect.status === 'converted') {
          acc[userId].conversions++;
        }
        
        return acc;
      }, {});

      const topPerformers = Object.values(performerStats)
        .sort((a: any, b: any) => b.prospects - a.prospects)
        .slice(0, 3)
        .map((performer: any) => {
          // Find the actual user data
          const user = users.find((u: any) => u.id === performer.id);
          return {
            name: user ? `${user.firstName} ${user.lastName}` : `User ${performer.id.slice(0, 8)}...`,
            prospects: performer.prospects,
            conversions: performer.conversions,
            location: user?.location || 'Unknown'
          };
        });

      setTopPerformers(topPerformers);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRoleDisplayName = (role: string) => {
    const roleMap: { [key: string]: string } = {
      'corporate_admin': 'Corporate Admin',
      'business_head': 'Business Head',
      'territory_admin': 'Territory Admin',
      'territory_manager': 'Territory Manager',
      'sales_representative': 'Sales Representative'
    };
    return roleMap[role] || role;
  };

  const getQuickActions = () => {
    if (!user) return [];
    
    const actions = [];
    
    // Corporate Admin can do everything
    if (user.role === 'corporate_admin') {
      actions.push(
        { label: 'Create Territory', path: '/territories/new', icon: '🗺️' },
        { label: 'Invite User', path: '/users/invite', icon: '👥' },
        { label: 'View All Territories', path: '/territories', icon: '🌍' },
        { label: 'View All Users', path: '/users', icon: '👤' },
        { label: 'View Prospects/Leads', path: '/prospects', icon: '🎯' },
        { label: 'Upload Knowledge', path: '/knowledge/upload', icon: '📚' },
        { label: 'View Call Logs', path: '/calllogs', icon: '📞' },
        { label: 'View Companies', path: '/companies', icon: '🏢' }
      );
    }
    
    // Business Head can manage territories and invite users
    if (user.role === 'business_head') {
      actions.push(
        { label: 'Invite Territory Admin', path: '/users/invite', icon: '👥' },
        { label: 'View My Territories', path: '/territories', icon: '🗺️' },
        { label: 'View My Team', path: '/users', icon: '👤' },
        { label: 'View Prospects/Leads', path: '/prospects', icon: '🎯' },
        { label: 'Upload Knowledge', path: '/knowledge/upload', icon: '📚' }
      );
    }
    
    // Territory Admin can manage their territory
    if (user.role === 'territory_admin') {
      actions.push(
        { label: 'Add Prospect/Lead', path: '/prospects', icon: '🎯' },
        { label: 'View My Territory', path: '/territories', icon: '🗺️' },
        { label: 'Manage Team', path: '/users', icon: '👥' },
        { label: 'View Prospects/Leads', path: '/prospects', icon: '🎯' },
        { label: 'Upload Knowledge', path: '/knowledge/upload', icon: '📚' }
      );
    }
    
    // Territory Manager can manage their team
    if (user.role === 'territory_manager') {
      actions.push(
        { label: 'View My Team', path: '/users', icon: '👥' },
        { label: 'View Prospects/Leads', path: '/prospects', icon: '🎯' },
        { label: 'Upload Knowledge', path: '/knowledge/upload', icon: '📚' }
      );
    }
    
    // Sales Representative can only view their data
    if (user.role === 'sales_representative') {
      actions.push(
        { label: 'View My Prospects/Leads', path: '/prospects', icon: '🎯' },
        { label: 'Upload Knowledge', path: '/knowledge/upload', icon: '📚' }
      );
    }
    
    return actions;
  };

  if (loading) {
    return (
      <div style={{ padding: '24px 32px', backgroundColor: '#f5f7fa', minHeight: '100vh' }}>
        {/* Header Skeleton */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ 
            height: '28px', 
            backgroundColor: '#e2e8f0', 
            borderRadius: '6px', 
            width: '200px', 
            marginBottom: '8px',
            animation: 'pulse 1.5s ease-in-out infinite'
          }}></div>
          <div style={{ 
            height: '16px', 
            backgroundColor: '#e2e8f0', 
            borderRadius: '6px', 
            width: '300px',
            animation: 'pulse 1.5s ease-in-out infinite'
          }}></div>
        </div>

        {/* KPI Cards Skeleton */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
          gap: '20px',
          marginBottom: '32px' 
        }}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} style={{
              backgroundColor: '#fff',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              border: '1px solid #e2e8f0'
            }}>
              <div style={{ 
                height: '16px', 
                backgroundColor: '#e2e8f0', 
                borderRadius: '4px', 
                width: '80px', 
                marginBottom: '8px',
                animation: 'pulse 1.5s ease-in-out infinite'
              }}></div>
              <div style={{ 
                height: '32px', 
                backgroundColor: '#e2e8f0', 
                borderRadius: '4px', 
                width: '60px', 
                marginBottom: '8px',
                animation: 'pulse 1.5s ease-in-out infinite'
              }}></div>
              <div style={{ 
                height: '12px', 
                backgroundColor: '#e2e8f0', 
                borderRadius: '4px', 
                width: '100px',
                animation: 'pulse 1.5s ease-in-out infinite'
              }}></div>
            </div>
          ))}
        </div>

        <style jsx>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="dashboard-main-content" style={{ backgroundColor: '#f5f7fa', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1a202c', marginBottom: '8px' }}>
          Sales Dashboard
        </h1>
        <p style={{ color: '#718096', fontSize: '14px' }}>
          Welcome back! Here's what's happening with your sales today.
        </p>
        {user && (
          <div style={{ marginTop: '8px', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <span style={{ 
              padding: '4px 12px', 
              backgroundColor: '#e6fffa', 
              border: '1px solid #38b2ac', 
              color: '#2c7a7b', 
              borderRadius: 999, 
              fontSize: 12, 
              fontWeight: 600 
            }}>
              {getRoleDisplayName(user.role)}
            </span>
            <span style={{ fontSize: '14px', color: '#718096' }}>
              {dateString}
            </span>
          </div>
        )}
      </div>

      {/* KPI Cards Grid */}
      <div className="dashboard-grid" style={{ 
          display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: '20px',
        marginBottom: '32px' 
      }}>
        {/* Total Team Members */}
        <div style={{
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <p style={{ color: '#718096', fontSize: '14px', marginBottom: '8px' }}>Total Team</p>
              <h3 style={{ fontSize: '32px', fontWeight: '700', color: '#2d3748' }}>{kpiData.totalTeamMembers}</h3>
              <p style={{ color: '#48bb78', fontSize: '12px', marginTop: '8px' }}>↑ 12% from last month</p>
            </div>
            <div style={{ 
              backgroundColor: '#ebf8ff', 
              padding: '12px', 
              borderRadius: '8px',
              fontSize: '24px'
            }}>👥</div>
          </div>
        </div>

        {/* Active Locations */}
        <div style={{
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <p style={{ color: '#718096', fontSize: '14px', marginBottom: '8px' }}>Active Locations</p>
              <h3 style={{ fontSize: '32px', fontWeight: '700', color: '#2d3748' }}>{kpiData.activeLocations}</h3>
              <p style={{ color: '#48bb78', fontSize: '12px', marginTop: '8px' }}>Across territories</p>
            </div>
            <div style={{ 
              backgroundColor: '#fef5e7', 
              padding: '12px', 
              borderRadius: '8px',
              fontSize: '24px'
            }}>📍</div>
          </div>
        </div>

        {/* Total Prospects */}
        <div style={{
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <p style={{ color: '#718096', fontSize: '14px', marginBottom: '8px' }}>Total Prospects</p>
              <h3 style={{ fontSize: '32px', fontWeight: '700', color: '#2d3748' }}>{kpiData.totalProspects}</h3>
              <p style={{ color: '#48bb78', fontSize: '12px', marginTop: '8px' }}>↑ 23 new this week</p>
            </div>
            <div style={{ 
              backgroundColor: '#f0fdf4', 
              padding: '12px', 
              borderRadius: '8px',
              fontSize: '24px'
            }}>🎯</div>
          </div>
        </div>

        {/* Active Leads */}
        <div style={{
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <p style={{ color: '#718096', fontSize: '14px', marginBottom: '8px' }}>Active Leads</p>
              <h3 style={{ fontSize: '32px', fontWeight: '700', color: '#2d3748' }}>{kpiData.activeLeads}</h3>
              <p style={{ color: '#f59e0b', fontSize: '12px', marginTop: '8px' }}>→ In pipeline</p>
            </div>
            <div style={{ 
              backgroundColor: '#fef3c7', 
              padding: '12px', 
              borderRadius: '8px',
              fontSize: '24px'
            }}>🔥</div>
          </div>
        </div>

        {/* Calls Today */}
        <div style={{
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <p style={{ color: '#718096', fontSize: '14px', marginBottom: '8px' }}>Calls Today</p>
              <h3 style={{ fontSize: '32px', fontWeight: '700', color: '#2d3748' }}>{kpiData.callsToday}</h3>
              <p style={{ color: '#48bb78', fontSize: '12px', marginTop: '8px' }}>↑ 8% vs yesterday</p>
            </div>
            <div style={{ 
              backgroundColor: '#ede9fe', 
              padding: '12px', 
              borderRadius: '8px',
              fontSize: '24px'
            }}>📞</div>
          </div>
        </div>

        {/* Conversion Rate */}
        <div style={{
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <p style={{ color: '#718096', fontSize: '14px', marginBottom: '8px' }}>Conversion Rate</p>
              <h3 style={{ fontSize: '32px', fontWeight: '700', color: '#2d3748' }}>{kpiData.conversionRate}%</h3>
              <p style={{ color: '#48bb78', fontSize: '12px', marginTop: '8px' }}>↑ 2.3% improvement</p>
            </div>
            <div style={{ 
              backgroundColor: '#fee2e2', 
              padding: '12px', 
              borderRadius: '8px',
              fontSize: '24px'
            }}>📊</div>
          </div>
        </div>

        {/* Territory Coverage */}
        <div style={{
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <p style={{ color: '#718096', fontSize: '14px', marginBottom: '8px' }}>Territory Coverage</p>
              <h3 style={{ fontSize: '32px', fontWeight: '700', color: '#2d3748' }}>{kpiData.territoryCoverage}%</h3>
              <p style={{ color: '#48bb78', fontSize: '12px', marginTop: '8px' }}>Excellent coverage</p>
            </div>
            <div style={{ 
              backgroundColor: '#dbeafe', 
              padding: '12px', 
              borderRadius: '8px',
              fontSize: '24px'
            }}>🗺️</div>
          </div>
        </div>

        {/* Pending Tasks */}
        <div style={{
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <p style={{ color: '#718096', fontSize: '14px', marginBottom: '8px' }}>Pending Tasks</p>
              <h3 style={{ fontSize: '32px', fontWeight: '700', color: '#2d3748' }}>{kpiData.pendingTasks}</h3>
              <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '8px' }}>Needs attention</p>
            </div>
            <div style={{ 
              backgroundColor: '#fee2e2', 
              padding: '12px', 
              borderRadius: '8px',
              fontSize: '24px'
            }}>⚠️</div>
          </div>
        </div>
      </div>

      {/* Three Column Layout */}
      <div className="dashboard-three-col" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '32px' }}>
        {/* Sales Chart */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1a202c', marginBottom: '20px' }}>
            Sales Performance 📈
          </h3>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
            <button style={{
              padding: '6px 16px',
              backgroundColor: '#667eea',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer',
              fontWeight: '600'
            }}>Daily</button>
            <button style={{
              padding: '6px 16px',
              backgroundColor: '#f7fafc',
              color: '#4a5568',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer'
            }}>Weekly</button>
            <button style={{
              padding: '6px 16px',
              backgroundColor: '#f7fafc',
              color: '#4a5568',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer'
            }}>Monthly</button>
          </div>
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', gap: '12px', justifyContent: 'space-between' }}>
            {[65, 85, 45, 95, 75, 88, 70].map((height, idx) => (
              <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '100%',
                  height: `${height}%`,
                  background: `linear-gradient(to top, ${idx === 3 ? '#48bb78' : '#667eea'}, ${idx === 3 ? '#38a169' : '#5a67d8'})`,
                  borderRadius: '8px 8px 0 0',
                  position: 'relative',
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '-24px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#2d3748',
                    whiteSpace: 'nowrap'
                  }}>{height}%</div>
                </div>
                <span style={{ fontSize: '11px', color: '#718096', fontWeight: '500' }}>
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][idx]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Territory Distribution */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1a202c', marginBottom: '20px' }}>
            Territory Split
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { name: 'Delhi NCR', percent: 35, color: '#667eea' },
              { name: 'Mumbai', percent: 28, color: '#48bb78' },
              { name: 'Bangalore', percent: 22, color: '#ed8936' },
              { name: 'Others', percent: 15, color: '#9f7aea' }
            ].map((territory, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '13px', color: '#2d3748', fontWeight: '600' }}>{territory.name}</span>
                  <span style={{ fontSize: '13px', color: '#718096', fontWeight: '600' }}>{territory.percent}%</span>
                </div>
                <div style={{
                  width: '100%',
                  height: '8px',
                  backgroundColor: '#f7fafc',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${territory.percent}%`,
                    height: '100%',
                    backgroundColor: territory.color,
                    transition: 'width 1s ease-out',
                    borderRadius: '4px'
                  }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="dashboard-two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
        {/* Recent Activities */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1a202c' }}>
              Recent Activities
            </h3>
            <a href="#" style={{ fontSize: '13px', color: '#667eea', textDecoration: 'none', fontWeight: '600' }}>View All →</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {recentActivities.map((activity) => (
              <div key={activity.id} style={{
                padding: '12px',
                backgroundColor: '#f7fafc',
                borderRadius: '8px',
                borderLeft: '3px solid #4299e1',
                transition: 'all 0.2s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#edf2f7';
                e.currentTarget.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f7fafc';
                e.currentTarget.style.transform = 'translateX(0)';
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontWeight: '600', color: '#2d3748', fontSize: '14px' }}>{activity.user}</span>
                  <span style={{ fontSize: '12px', color: '#a0aec0' }}>{activity.time}</span>
                </div>
                <p style={{ fontSize: '13px', color: '#4a5568', margin: 0 }}>
                  {activity.action} {activity.company && `- ${activity.company}`} {activity.location && `- ${activity.location}`}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performers */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1a202c', marginBottom: '20px' }}>
            Top Performers 🏆
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {topPerformers.map((performer, index) => (
              <div key={index} style={{
                padding: '16px',
                backgroundColor: index === 0 ? '#fef3c7' : '#f7fafc',
                borderRadius: '8px',
                border: index === 0 ? '2px solid #f59e0b' : '1px solid #e2e8f0'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <span style={{ fontSize: '20px' }}>{index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}</span>
                      <span style={{ fontWeight: '600', color: '#2d3748' }}>{performer.name}</span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#718096' }}>📍 {performer.location}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: '#2d3748' }}>{performer.conversions} Conversions</p>
                    <p style={{ fontSize: '12px', color: '#718096' }}>{performer.prospects} Prospects</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        border: '1px solid #e2e8f0'
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1a202c', marginBottom: '20px' }}>
          Quick Actions
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {getQuickActions().map((action, index) => (
            <a key={index} href={action.path} style={{
            padding: '20px',
            backgroundColor: '#4299e1',
            color: '#fff',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: '600',
            textAlign: 'center',
            transition: 'all 0.2s',
            fontSize: '14px'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#3182ce'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4299e1'}>
              {action.icon} {action.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}