// Audit Logs Page

function renderAuditLogs() {
  const user = AppState.user;
  if (!user || user.role !== 'admin') {
    navigate('login');
    return '';
  }
  
  const logs = [
    {
      id: 1,
      action: 'Application Approved',
      user: 'Admin User',
      target: 'Application #2 - Nomsa Dlamini',
      timestamp: '2025-11-03 14:32:15',
      ip: '197.242.151.23',
      status: 'success'
    },
    {
      id: 2,
      action: 'User Login',
      user: 'applicant@aims.co.za',
      target: 'System',
      timestamp: '2025-11-03 13:45:22',
      ip: '102.165.12.45',
      status: 'success'
    },
    {
      id: 3,
      action: 'Application Submitted',
      user: 'Thabo Mokoena',
      target: 'Application #1',
      timestamp: '2025-11-03 12:18:09',
      ip: '41.76.123.88',
      status: 'success'
    },
    {
      id: 4,
      action: 'Settings Updated',
      user: 'Admin User',
      target: 'System Configuration',
      timestamp: '2025-11-03 11:05:44',
      ip: '197.242.151.23',
      status: 'success'
    },
    {
      id: 5,
      action: 'Failed Login Attempt',
      user: 'unknown@email.com',
      target: 'System',
      timestamp: '2025-11-03 10:22:31',
      ip: '196.15.44.77',
      status: 'failed'
    },
    {
      id: 6,
      action: 'Document Upload',
      user: 'Sipho Ndlovu',
      target: 'Application #3',
      timestamp: '2025-11-03 09:45:18',
      ip: '105.184.23.156',
      status: 'success'
    }
  ];
  
  return `
    <div class="min-h-screen bg-gray-50">
      ${createHeader(navigate, true)}
      
      <div class="flex">
        ${createDashboardNav('audit-logs', 'admin')}
        
        <main class="flex-1 p-8">
          <div class="max-w-7xl mx-auto">
            <div class="mb-8">
              <h1 class="text-3xl font-bold text-gray-900 mb-2">Audit Logs</h1>
              <p class="text-gray-600">Track all system activities and changes</p>
            </div>
            
            <!-- Stats -->
            <div class="grid md:grid-cols-4 gap-6 mb-8">
              ${createStatsCard('activity', 'Total Events', logs.length.toString())}
              ${createStatsCard('check-circle', 'Successful', logs.filter(l => l.status === 'success').length.toString())}
              ${createStatsCard('alert-circle', 'Failed', logs.filter(l => l.status === 'failed').length.toString())}
              ${createStatsCard('clock', 'Last 24h', logs.length.toString())}
            </div>
            
            <!-- Filters -->
            <div class="card mb-6">
              <div class="card-content">
                <div class="grid md:grid-cols-4 gap-4">
                  <div>
                    <label class="label">Filter by Action</label>
                    <select class="select">
                      <option>All Actions</option>
                      <option>Login</option>
                      <option>Application</option>
                      <option>Settings</option>
                    </select>
                  </div>
                  <div>
                    <label class="label">Filter by User</label>
                    <input type="text" class="input" placeholder="Search user...">
                  </div>
                  <div>
                    <label class="label">Date From</label>
                    <input type="date" class="input">
                  </div>
                  <div>
                    <label class="label">Date To</label>
                    <input type="date" class="input">
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Logs Table -->
            <div class="card">
              <div class="card-header">
                <h2 class="card-title">Activity Log</h2>
                <p class="card-description">Recent system events and activities</p>
              </div>
              <div class="card-content">
                <div class="overflow-x-auto">
                  <table class="table">
                    <thead>
                      <tr>
                        <th>Timestamp</th>
                        <th>Action</th>
                        <th>User</th>
                        <th>Target</th>
                        <th>IP Address</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${logs.map(log => `
                        <tr>
                          <td class="whitespace-nowrap">
                            <div class="text-sm">${log.timestamp.split(' ')[0]}</div>
                            <div class="text-xs text-gray-500">${log.timestamp.split(' ')[1]}</div>
                          </td>
                          <td>
                            <span class="font-semibold">${log.action}</span>
                          </td>
                          <td>${log.user}</td>
                          <td class="text-sm text-gray-600">${log.target}</td>
                          <td class="text-sm text-gray-500">${log.ip}</td>
                          <td>
                            <span class="badge ${log.status === 'success' ? 'badge-approved' : 'badge-rejected'}">
                              ${log.status}
                            </span>
                          </td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
                
                <!-- Pagination -->
                <div class="flex items-center justify-between mt-6 pt-4 border-t">
                  <div class="text-sm text-gray-600">
                    Showing 1 to ${logs.length} of ${logs.length} entries
                  </div>
                  <div class="flex gap-2">
                    <button class="btn btn-outline btn-sm" disabled>Previous</button>
                    <button class="btn btn-outline btn-sm">1</button>
                    <button class="btn btn-outline btn-sm" disabled>Next</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  `;
}

function initAuditLogs() {
  // Logs page is already rendered
}
