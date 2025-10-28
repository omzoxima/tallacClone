'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import '../globals.css';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [userRole, setUserRole] = useState<string>('');
  const [visibleMenu, setVisibleMenu] = useState<any[]>([]);
  const [dateString, setDateString] = useState<string>('');

  useEffect(() => {
    // Check if user is logged in
    const jwt = localStorage.getItem('jwt');
    const user = localStorage.getItem('user');
    if (!jwt || !user) {
      localStorage.clear();
      router.push('/auth/login');
      return;
    }

    // Parse and store user data from localStorage ONCE
    let actualRole = '';
    try {
      const userData = JSON.parse(user);
      actualRole = userData.role || '';
      setUserRole(actualRole);
    } catch (e) {
      localStorage.clear();
      router.push('/auth/login');
      return;
    }

    setDateString(
      new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    );

    // Filter menu items ONCE based on actual user role from database
    try {
      const filtered = menuItems.filter((item) => {
        if (!item.roles) return true; // No role restriction
        return item.roles.includes(actualRole); // Check if user's role is in allowed roles
      });
      
      setVisibleMenu(filtered);
    } catch (error) {
      console.error('Error filtering menu:', error);
      setVisibleMenu([]);
    }

    // Setup axios interceptor ONCE
    if (typeof window !== 'undefined') {
      const { default: axios } = require('axios');
      
      // Remove any existing interceptor
      axios.interceptors.response.eject = axios.interceptors.response.eject || function() {};
      
      // Add new interceptor
      const interceptorId = axios.interceptors.response.use(
        (response) => response,
        (error) => {
          if (error.response?.status === 401) {
            localStorage.clear();
            router.push('/auth/login');
            window.location.reload();
          }
          return Promise.reject(error);
        }
      );
      
      // Store interceptor ID for cleanup
      return () => {
        axios.interceptors.response.eject(interceptorId);
      };
    }
  }, []); // Run ONLY ONCE on mount

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('jwt');
    localStorage.removeItem('user');
    router.push('/auth/login');
    window.location.reload();
  };

  const menuItems = [
    { icon: '📊', label: 'Dashboard', path: '/' },
    { icon: '👥', label: 'Team', path: '/users', roles: ['corporate_admin', 'business_head', 'territory_admin', 'territory_manager'] },
    { icon: '🎯', label: 'Prospects', path: '/prospects' },
    { icon: '🗺️', label: 'Territories', path: '/territories', roles: ['corporate_admin', 'business_head', 'territory_admin'] },
    { icon: '🏢', label: 'Companies', path: '/companies' },
    { icon: '📞', label: 'Call Logs', path: '/calllogs', roles: ['territory_admin', 'territory_manager', 'sales_representative'] },
    { icon: '📚', label: 'Knowledge Base', path: '/knowledge/upload' },
  ];

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
          {/* Sidebar */}
          <div style={{
            width: isCollapsed ? '80px' : '260px',
            backgroundColor: '#1a202c',
            color: '#fff',
            display: 'flex',
            flexDirection: 'column',
            transition: 'width 0.3s ease',
            position: 'relative'
          }}>
            {/* Logo Section */}
            <div style={{
              padding: '20px',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: isCollapsed ? 'center' : 'space-between'
            }}>
              {!isCollapsed && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px'
                  }}>
                    △
                  </div>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '16px' }}>Tallac CRM</div>
                    <div style={{ fontSize: '11px', color: '#a0aec0' }}>Sales Portal</div>
                  </div>
                </div>
              )}
              {isCollapsed && (
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px'
                }}>
                  △
                </div>
              )}
            </div>

            {/* Toggle Button */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              style={{
                position: 'absolute',
                right: '-12px',
                top: '28px',
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                backgroundColor: '#667eea',
                border: '2px solid #1a202c',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                zIndex: 10
              }}
            >
              {isCollapsed ? '→' : '←'}
            </button>

            {/* Navigation Menu */}
            <nav style={{
              flex: 1,
              padding: '20px 0',
              overflowY: 'auto'
            }}>
              {(visibleMenu.length ? visibleMenu : menuItems).map((item) => {
                const isActive = pathname === item.path;
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: isCollapsed ? '14px 0' : '14px 20px',
                      margin: isCollapsed ? '4px 12px' : '4px 16px',
                      color: isActive ? '#fff' : '#a0aec0',
                      textDecoration: 'none',
                      borderRadius: '8px',
                      backgroundColor: isActive ? '#667eea' : 'transparent',
                      transition: 'all 0.2s',
                      fontSize: '14px',
                      fontWeight: isActive ? '600' : '500',
                      justifyContent: isCollapsed ? 'center' : 'flex-start',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.backgroundColor = 'rgba(102, 126, 234, 0.1)';
                        e.currentTarget.style.color = '#fff';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#a0aec0';
                      }
                    }}
                  >
                    <span style={{ fontSize: '20px' }}>{item.icon}</span>
                    {!isCollapsed && <span>{item.label}</span>}
                  </a>
                  );
                })}
            </nav>

            {/* User Section */}
            <div style={{
              borderTop: '1px solid rgba(255,255,255,0.1)',
              padding: '16px'
            }}>
              {!isCollapsed ? (
                <div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '12px'
                  }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '700'
                    }}>
                      OP
                    </div>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '600' }}>Admin User</div>
                      <div style={{ fontSize: '11px', color: '#a0aec0' }}>{userRole}</div>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    style={{
                      width: '100%',
                      padding: '10px',
                      backgroundColor: 'rgba(245, 87, 108, 0.2)',
                      border: '1px solid #f5576c',
                      borderRadius: '6px',
                      color: '#fff',
                      fontSize: '13px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f5576c';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(245, 87, 108, 0.2)';
                    }}
                  >
                    🚪 Logout
                  </button>
                </div>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                    margin: '0 auto 12px'
                  }}>
                    OP
                  </div>
                  <button
                    onClick={handleLogout}
                    style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: 'rgba(245, 87, 108, 0.2)',
                      border: '1px solid #f5576c',
                      borderRadius: '50%',
                      color: '#fff',
                      fontSize: '16px',
                      cursor: 'pointer',
                      margin: '0 auto'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f5576c';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(245, 87, 108, 0.2)';
                    }}
                  >
                    🚪
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Main Content Area */}
          <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
          }}>
            {/* Top Header */}
            <header style={{
              padding: '16px 24px',
              backgroundColor: '#fff',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '600', color: '#1a202c' }}>
                  {menuItems.find(item => item.path === pathname)?.label || 'Dashboard'}
                </h2>
                <span style={{
                  padding: '4px 10px',
                  backgroundColor: '#edf2f7',
                  border: '1px solid #e2e8f0',
                  color: '#4a5568',
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 700
                }}>
                  {userRole}
                </span>
                <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#718096' }}>
                  {dateString}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <button style={{
                  padding: '8px 16px',
                  backgroundColor: '#f7fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}>
                  🔔 Notifications
                </button>
                <button style={{
                  padding: '8px 16px',
                  backgroundColor: '#667eea',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600'
                }}>
                  + New Action
                </button>
              </div>
            </header>

            {/* Main Content */}
            <main style={{
              flex: 1,
              overflow: 'auto',
              backgroundColor: '#f5f7fa'
            }}>
              {children}
            </main>
          </div>
        </div>
  );
}
