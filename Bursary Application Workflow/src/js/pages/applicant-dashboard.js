// Applicant Dashboard

function renderApplicantDashboard() {
  const user = AppState.user;
  if (!user || user.role !== 'applicant') {
    navigate('login');
    return '';
  }
  
  const userApplications = AppState.getApplicationsByUserId(user.id);
  
  return `
    <div class="min-h-screen bg-gray-50">
      ${createHeader(navigate, true)}
      
      <div class="flex">
        ${createDashboardNav('applicant-dashboard', 'applicant')}
        
        <main class="flex-1 p-8">
          <div class="max-w-7xl mx-auto">
            <div class="mb-8">
              <h1 class="text-3xl font-bold text-gray-900 mb-2">Welcome, ${user.name}</h1>
              <p class="text-gray-600">Manage your bursary applications</p>
            </div>
            
            <!-- Stats -->
            <div class="grid md:grid-cols-3 gap-6 mb-8">
              ${createStatsCard('file-text', 'Total Applications', userApplications.length)}
              ${createStatsCard('clock', 'Pending', userApplications.filter(a => a.status === 'pending').length)}
              ${createStatsCard('check-circle', 'Approved', userApplications.filter(a => a.status === 'approved').length)}
            </div>
            
            <!-- Quick Actions -->
            <div class="card mb-8">
              <div class="card-header">
                <h2 class="card-title">Quick Actions</h2>
              </div>
              <div class="card-content">
                <div class="grid md:grid-cols-3 gap-4">
                  <button onclick="navigate('application')" class="btn btn-primary flex items-center justify-center gap-2">
                    <i data-lucide="plus" class="w-5 h-5"></i>
                    New Application
                  </button>
                  <button onclick="navigate('training')" class="btn btn-outline flex items-center justify-center gap-2">
                    <i data-lucide="book-open" class="w-5 h-5"></i>
                    Training Hub
                  </button>
                  <button onclick="navigate('settings')" class="btn btn-outline flex items-center justify-center gap-2">
                    <i data-lucide="settings" class="w-5 h-5"></i>
                    Settings
                  </button>
                </div>
              </div>
            </div>
            
            <!-- Applications List -->
            <div class="card">
              <div class="card-header">
                <h2 class="card-title">My Applications</h2>
                <p class="card-description">View and track your bursary applications</p>
              </div>
              <div class="card-content">
                ${userApplications.length > 0 ? `
                  <div class="grid md:grid-cols-2 gap-4">
                    ${userApplications.map(app => createApplicationCard(app)).join('')}
                  </div>
                ` : `
                  <div class="text-center py-12">
                    <i data-lucide="inbox" class="w-16 h-16 text-gray-400 mx-auto mb-4"></i>
                    <h3 class="text-lg font-semibold text-gray-900 mb-2">No applications yet</h3>
                    <p class="text-gray-600 mb-4">Start your bursary journey by submitting an application</p>
                    <button onclick="navigate('application')" class="btn btn-primary">
                      Create Application
                    </button>
                  </div>
                `}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  `;
}

function initApplicantDashboard() {
  // Dashboard is already rendered
}
