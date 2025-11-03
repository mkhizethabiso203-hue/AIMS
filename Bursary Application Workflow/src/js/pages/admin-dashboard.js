// Admin Dashboard

function renderAdminDashboard() {
  const user = AppState.user;
  if (!user || user.role !== 'admin') {
    navigate('login');
    return '';
  }
  
  const allApplications = AppState.applications;
  const pendingApps = allApplications.filter(a => a.status === 'pending');
  const approvedApps = allApplications.filter(a => a.status === 'approved');
  const rejectedApps = allApplications.filter(a => a.status === 'rejected');
  
  return `
    <div class="min-h-screen bg-gray-50">
      ${createHeader(navigate, true)}
      
      <div class="flex">
        ${createDashboardNav('admin-dashboard', 'admin')}
        
        <main class="flex-1 p-8">
          <div class="max-w-7xl mx-auto">
            <div class="mb-8">
              <h1 class="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
              <p class="text-gray-600">Manage bursary applications and system</p>
            </div>
            
            <!-- Stats -->
            <div class="grid md:grid-cols-4 gap-6 mb-8">
              ${createStatsCard('file-text', 'Total Applications', allApplications.length, 12)}
              ${createStatsCard('clock', 'Pending Review', pendingApps.length)}
              ${createStatsCard('check-circle', 'Approved', approvedApps.length, 8)}
              ${createStatsCard('x-circle', 'Rejected', rejectedApps.length)}
            </div>
            
            <!-- Recent Applications -->
            <div class="card mb-8">
              <div class="card-header">
                <h2 class="card-title">Recent Applications</h2>
                <p class="card-description">Applications requiring review</p>
              </div>
              <div class="card-content">
                <div class="overflow-x-auto">
                  <table class="table">
                    <thead>
                      <tr>
                        <th>Applicant</th>
                        <th>Institution</th>
                        <th>Course</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${allApplications.slice(0, 10).map(app => `
                        <tr>
                          <td>
                            <div>
                              <div class="font-semibold">${app.applicantName}</div>
                              <div class="text-sm text-gray-600">${app.personalInfo?.email || 'N/A'}</div>
                            </div>
                          </td>
                          <td>${app.academicInfo?.institution || 'N/A'}</td>
                          <td>${app.academicInfo?.course || 'N/A'}</td>
                          <td>${formatDate(app.dateSubmitted)}</td>
                          <td>${getStatusBadge(app.status)}</td>
                          <td>
                            <button onclick="navigate('application-review-${app.id}')" class="btn btn-sm btn-outline">
                              Review
                            </button>
                          </td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            
            <!-- Quick Actions -->
            <div class="grid md:grid-cols-3 gap-6">
              <div class="card cursor-pointer hover:shadow-lg transition-shadow" onclick="navigate('analytics')">
                <div class="card-content text-center py-8">
                  <i data-lucide="bar-chart" class="w-12 h-12 text-blue-600 mx-auto mb-3"></i>
                  <h3 class="font-semibold text-lg">Analytics</h3>
                  <p class="text-sm text-gray-600 mt-2">View detailed reports</p>
                </div>
              </div>
              <div class="card cursor-pointer hover:shadow-lg transition-shadow" onclick="navigate('audit-logs')">
                <div class="card-content text-center py-8">
                  <i data-lucide="file-text" class="w-12 h-12 text-purple-600 mx-auto mb-3"></i>
                  <h3 class="font-semibold text-lg">Audit Logs</h3>
                  <p class="text-sm text-gray-600 mt-2">Track system activity</p>
                </div>
              </div>
              <div class="card cursor-pointer hover:shadow-lg transition-shadow" onclick="navigate('settings')">
                <div class="card-content text-center py-8">
                  <i data-lucide="settings" class="w-12 h-12 text-green-600 mx-auto mb-3"></i>
                  <h3 class="font-semibold text-lg">Settings</h3>
                  <p class="text-sm text-gray-600 mt-2">Configure system</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  `;
}

function initAdminDashboard() {
  // Dashboard is already rendered
}
