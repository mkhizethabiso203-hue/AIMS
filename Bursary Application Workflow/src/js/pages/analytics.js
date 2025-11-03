// Analytics Dashboard

function renderAnalyticsDashboard() {
  const user = AppState.user;
  if (!user || (user.role !== 'admin' && user.role !== 'donor')) {
    navigate('login');
    return '';
  }
  
  const allApps = AppState.applications;
  const statusCounts = {
    pending: allApps.filter(a => a.status === 'pending').length,
    approved: allApps.filter(a => a.status === 'approved').length,
    rejected: allApps.filter(a => a.status === 'rejected').length
  };
  
  return `
    <div class="min-h-screen bg-gray-50">
      ${createHeader(navigate, true)}
      
      <div class="flex">
        ${createDashboardNav('analytics', user.role)}
        
        <main class="flex-1 p-8">
          <div class="max-w-7xl mx-auto">
            <div class="mb-8">
              <h1 class="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
              <p class="text-gray-600">Comprehensive application insights and metrics</p>
            </div>
            
            <!-- Key Metrics -->
            <div class="grid md:grid-cols-4 gap-6 mb-8">
              ${createStatsCard('users', 'Total Applicants', allApps.length)}
              ${createStatsCard('trending-up', 'Approval Rate', Math.round((statusCounts.approved / allApps.length) * 100) + '%')}
              ${createStatsCard('dollar-sign', 'Total Funding', formatCurrency(statusCounts.approved * 25000))}
              ${createStatsCard('clock', 'Avg. Processing', '5 days')}
            </div>
            
            <!-- Application Status Breakdown -->
            <div class="card mb-8">
              <div class="card-header">
                <h2 class="card-title">Application Status Distribution</h2>
              </div>
              <div class="card-content">
                <div class="grid md:grid-cols-3 gap-6">
                  <div class="text-center p-6 bg-yellow-50 border-2 border-yellow-200 rounded-lg">
                    <div class="text-4xl font-bold text-yellow-600 mb-2">${statusCounts.pending}</div>
                    <div class="text-gray-700 font-semibold">Pending Review</div>
                    <div class="text-sm text-gray-500 mt-1">${Math.round((statusCounts.pending / allApps.length) * 100)}% of total</div>
                  </div>
                  <div class="text-center p-6 bg-green-50 border-2 border-green-200 rounded-lg">
                    <div class="text-4xl font-bold text-green-600 mb-2">${statusCounts.approved}</div>
                    <div class="text-gray-700 font-semibold">Approved</div>
                    <div class="text-sm text-gray-500 mt-1">${Math.round((statusCounts.approved / allApps.length) * 100)}% of total</div>
                  </div>
                  <div class="text-center p-6 bg-red-50 border-2 border-red-200 rounded-lg">
                    <div class="text-4xl font-bold text-red-600 mb-2">${statusCounts.rejected}</div>
                    <div class="text-gray-700 font-semibold">Rejected</div>
                    <div class="text-sm text-gray-500 mt-1">${Math.round((statusCounts.rejected / allApps.length) * 100)}% of total</div>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Institution Breakdown -->
            <div class="grid md:grid-cols-2 gap-6 mb-8">
              <div class="card">
                <div class="card-header">
                  <h2 class="card-title">Top Institutions</h2>
                </div>
                <div class="card-content">
                  <div class="space-y-3">
                    <div class="flex items-center justify-between">
                      <span class="text-gray-700">University of Johannesburg</span>
                      <span class="font-semibold">1</span>
                    </div>
                    <div class="flex items-center justify-between">
                      <span class="text-gray-700">University of Pretoria</span>
                      <span class="font-semibold">1</span>
                    </div>
                    <div class="flex items-center justify-between">
                      <span class="text-gray-700">University of KwaZulu-Natal</span>
                      <span class="font-semibold">1</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="card">
                <div class="card-header">
                  <h2 class="card-title">Popular Courses</h2>
                </div>
                <div class="card-content">
                  <div class="space-y-3">
                    <div class="flex items-center justify-between">
                      <span class="text-gray-700">Computer Science</span>
                      <span class="font-semibold">1</span>
                    </div>
                    <div class="flex items-center justify-between">
                      <span class="text-gray-700">Engineering</span>
                      <span class="font-semibold">1</span>
                    </div>
                    <div class="flex items-center justify-between">
                      <span class="text-gray-700">Business Administration</span>
                      <span class="font-semibold">1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Financial Impact -->
            <div class="card">
              <div class="card-header">
                <h2 class="card-title">Financial Impact</h2>
                <p class="card-description">Monthly funding distribution</p>
              </div>
              <div class="card-content">
                <div class="space-y-4">
                  <div class="flex items-center justify-between p-4 bg-blue-50 rounded">
                    <div>
                      <div class="font-semibold text-lg">Total Budget</div>
                      <div class="text-sm text-gray-600">Annual allocation</div>
                    </div>
                    <div class="text-2xl font-bold text-blue-600">R2,500,000</div>
                  </div>
                  <div class="flex items-center justify-between p-4 bg-green-50 rounded">
                    <div>
                      <div class="font-semibold text-lg">Allocated</div>
                      <div class="text-sm text-gray-600">Approved applications</div>
                    </div>
                    <div class="text-2xl font-bold text-green-600">${formatCurrency(statusCounts.approved * 25000)}</div>
                  </div>
                  <div class="flex items-center justify-between p-4 bg-gray-50 rounded">
                    <div>
                      <div class="font-semibold text-lg">Remaining</div>
                      <div class="text-sm text-gray-600">Available budget</div>
                    </div>
                    <div class="text-2xl font-bold text-gray-600">${formatCurrency(2500000 - (statusCounts.approved * 25000))}</div>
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

function initAnalyticsDashboard() {
  // Dashboard is already rendered
}
