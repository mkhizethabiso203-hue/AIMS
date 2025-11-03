// Donor Dashboard

function renderDonorDashboard() {
  const user = AppState.user;
  if (!user || user.role !== 'donor') {
    navigate('login');
    return '';
  }
  
  const approvedApps = AppState.getApplicationsByStatus('approved');
  const totalFunding = approvedApps.length * 25000; // Mock: R25k per student
  
  return `
    <div class="min-h-screen bg-gray-50">
      ${createHeader(navigate, true)}
      
      <div class="flex">
        ${createDashboardNav('donor-dashboard', 'donor')}
        
        <main class="flex-1 p-8">
          <div class="max-w-7xl mx-auto">
            <div class="mb-8">
              <h1 class="text-3xl font-bold text-gray-900 mb-2">Welcome, ${user.name}</h1>
              <p class="text-gray-600">Track your impact and contribution</p>
            </div>
            
            <!-- Impact Stats -->
            <div class="grid md:grid-cols-4 gap-6 mb-8">
              ${createStatsCard('users', 'Students Funded', approvedApps.length, 15)}
              ${createStatsCard('dollar-sign', 'Total Contribution', formatCurrency(totalFunding))}
              ${createStatsCard('trending-up', 'Success Rate', '87%')}
              ${createStatsCard('award', 'Impact Score', '95/100')}
            </div>
            
            <!-- Contribution Overview -->
            <div class="card mb-8">
              <div class="card-header">
                <h2 class="card-title">Contribution Overview</h2>
                <p class="card-description">Your monthly giving summary</p>
              </div>
              <div class="card-content">
                <div class="grid md:grid-cols-3 gap-6">
                  <div class="text-center p-6 bg-blue-50 rounded-lg">
                    <div class="text-3xl font-bold text-blue-600 mb-2">R15,000</div>
                    <div class="text-sm text-gray-600">This Month</div>
                  </div>
                  <div class="text-center p-6 bg-green-50 rounded-lg">
                    <div class="text-3xl font-bold text-green-600 mb-2">R180,000</div>
                    <div class="text-sm text-gray-600">This Year</div>
                  </div>
                  <div class="text-center p-6 bg-purple-50 rounded-lg">
                    <div class="text-3xl font-bold text-purple-600 mb-2">R850,000</div>
                    <div class="text-sm text-gray-600">Lifetime Total</div>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Funded Students -->
            <div class="card mb-8">
              <div class="card-header">
                <h2 class="card-title">Students You've Funded</h2>
                <p class="card-description">Making a difference in their lives</p>
              </div>
              <div class="card-content">
                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  ${approvedApps.map(app => `
                    <div class="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div class="flex items-start gap-3">
                        <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <i data-lucide="user" class="w-6 h-6 text-blue-600"></i>
                        </div>
                        <div class="flex-1">
                          <h3 class="font-semibold">${app.applicantName}</h3>
                          <p class="text-sm text-gray-600">${app.academicInfo?.course || 'N/A'}</p>
                          <p class="text-xs text-gray-500 mt-1">${app.academicInfo?.institution || 'N/A'}</p>
                        </div>
                      </div>
                      <div class="mt-3 pt-3 border-t">
                        <div class="flex items-center justify-between text-sm">
                          <span class="text-gray-600">Funding</span>
                          <span class="font-semibold text-green-600">R25,000</span>
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
            
            <!-- Impact Stories -->
            <div class="card">
              <div class="card-header">
                <h2 class="card-title">Impact Stories</h2>
                <p class="card-description">Testimonials from students</p>
              </div>
              <div class="card-content">
                <div class="space-y-4">
                  <div class="border-l-4 border-blue-500 pl-4 py-2">
                    <p class="text-gray-700 italic mb-2">"Thanks to this bursary, I can focus on my studies without worrying about finances. I'm now excelling in my engineering program!"</p>
                    <p class="text-sm font-semibold">- Nomsa Dlamini</p>
                  </div>
                  <div class="border-l-4 border-green-500 pl-4 py-2">
                    <p class="text-gray-700 italic mb-2">"This support changed my life. I'm grateful for the opportunity to pursue my passion in technology."</p>
                    <p class="text-sm font-semibold">- Thabo Mokoena</p>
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

function initDonorDashboard() {
  // Dashboard is already rendered
}
