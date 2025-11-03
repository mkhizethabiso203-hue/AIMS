// Reusable Components for AIMS

// Header Component
function createHeader(onNavigate, showLogout = false) {
  const user = AppState.user;
  return `
    <header class="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        <div class="flex items-center gap-2 cursor-pointer" onclick="navigate('landing')">
          <i data-lucide="graduation-cap" class="w-8 h-8 text-blue-600"></i>
          <span class="font-bold text-xl text-blue-900">AIMS</span>
        </div>
        <div class="flex items-center gap-4">
          ${user ? `<span class="text-sm text-gray-600">Welcome, ${user.name}</span>` : ''}
          ${showLogout && user ? `
            <button class="btn btn-ghost btn-sm" onclick="handleLogout()">
              <i data-lucide="log-out" class="w-4 h-4 mr-2"></i> Logout
            </button>
          ` : `
            <button class="btn btn-ghost" onclick="navigate('login')">Login</button>
          `}
        </div>
      </div>
    </header>
  `;
}

// Dashboard Navigation
function createDashboardNav(currentPage, role) {
  const navItems = {
    applicant: [
      { page: 'applicant-dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
      { page: 'application', label: 'New Application', icon: 'file-plus' },
      { page: 'training', label: 'Training Hub', icon: 'book-open' },
      { page: 'settings', label: 'Settings', icon: 'settings' }
    ],
    admin: [
      { page: 'admin-dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
      { page: 'analytics', label: 'Analytics', icon: 'bar-chart' },
      { page: 'training', label: 'Training Hub', icon: 'book-open' },
      { page: 'audit-logs', label: 'Audit Logs', icon: 'file-text' },
      { page: 'settings', label: 'Settings', icon: 'settings' }
    ],
    donor: [
      { page: 'donor-dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
      { page: 'analytics', label: 'Analytics', icon: 'bar-chart' },
      { page: 'settings', label: 'Settings', icon: 'settings' }
    ]
  };
  
  const items = navItems[role] || navItems.applicant;
  
  return `
    <nav class="bg-white border-r min-h-screen w-64 p-4">
      <div class="space-y-2">
        ${items.map(item => `
          <button 
            onclick="navigate('${item.page}')" 
            class="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${currentPage === item.page ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}"
          >
            <i data-lucide="${item.icon}" class="w-5 h-5"></i>
            <span>${item.label}</span>
          </button>
        `).join('')}
      </div>
    </nav>
  `;
}

// Stats Card Component
function createStatsCard(icon, label, value, trend = null) {
  return `
    <div class="card">
      <div class="card-content">
        <div class="flex justify-between items-start">
          <div>
            <p class="text-sm text-gray-600 mb-1">${label}</p>
            <h3 class="text-2xl font-bold text-gray-900">${value}</h3>
            ${trend ? `<p class="text-sm ${trend > 0 ? 'text-green-600' : 'text-red-600'} mt-1">
              ${trend > 0 ? '↑' : '↓'} ${Math.abs(trend)}% from last month
            </p>` : ''}
          </div>
          <div class="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
            <i data-lucide="${icon}" class="w-6 h-6 text-blue-600"></i>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Application Card Component
function createApplicationCard(application) {
  return `
    <div class="card hover:shadow-lg transition-shadow cursor-pointer" onclick="navigate('application-review-${application.id}')">
      <div class="card-content">
        <div class="flex justify-between items-start mb-3">
          <div>
            <h3 class="font-semibold text-lg">${application.applicantName}</h3>
            <p class="text-sm text-gray-600">${application.personalInfo?.email || 'No email'}</p>
          </div>
          ${getStatusBadge(application.status)}
        </div>
        <div class="space-y-2 text-sm text-gray-600">
          <div class="flex items-center gap-2">
            <i data-lucide="calendar" class="w-4 h-4"></i>
            <span>Submitted: ${formatDate(application.dateSubmitted)}</span>
          </div>
          <div class="flex items-center gap-2">
            <i data-lucide="graduation-cap" class="w-4 h-4"></i>
            <span>${application.academicInfo?.institution || 'N/A'}</span>
          </div>
          <div class="flex items-center gap-2">
            <i data-lucide="book" class="w-4 h-4"></i>
            <span>${application.academicInfo?.course || 'N/A'}</span>
          </div>
        </div>
        <button class="btn btn-outline btn-sm w-full mt-4">
          View Details
        </button>
      </div>
    </div>
  `;
}

// Form Field Component
function createFormField(type, name, label, value = '', required = false, options = []) {
  const id = `field-${name}`;
  let input = '';
  
  if (type === 'select') {
    input = `
      <select id="${id}" name="${name}" class="select" ${required ? 'required' : ''}>
        <option value="">Select ${label}</option>
        ${options.map(opt => `<option value="${opt}" ${value === opt ? 'selected' : ''}>${opt}</option>`).join('')}
      </select>
    `;
  } else if (type === 'textarea') {
    input = `<textarea id="${id}" name="${name}" class="textarea" ${required ? 'required' : ''}>${value}</textarea>`;
  } else {
    input = `<input type="${type}" id="${id}" name="${name}" class="input" value="${value}" ${required ? 'required' : ''}>`;
  }
  
  return `
    <div class="space-y-2">
      <label for="${id}" class="label">${label} ${required ? '<span class="text-red-500">*</span>' : ''}</label>
      ${input}
    </div>
  `;
}

// Progress Steps Component
function createProgressSteps(steps, currentStep) {
  return `
    <div class="flex items-center justify-between mb-8">
      ${steps.map((step, index) => `
        <div class="flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}">
          <div class="flex flex-col items-center">
            <div class="w-10 h-10 rounded-full flex items-center justify-center ${index <= currentStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}">
              ${index + 1}
            </div>
            <span class="text-xs mt-2 ${index <= currentStep ? 'text-blue-600 font-semibold' : 'text-gray-500'}">${step}</span>
          </div>
          ${index < steps.length - 1 ? `<div class="flex-1 h-1 mx-4 ${index < currentStep ? 'bg-blue-600' : 'bg-gray-200'}"></div>` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

// Footer Component
function createFooter() {
  return `
    <footer class="bg-gray-900 text-gray-300 py-8 mt-16">
      <div class="container mx-auto px-4 text-center">
        <p>© 2025 ASSET | Powered by Tomorrow Engineering Technology (T@E²)</p>
      </div>
    </footer>
  `;
}

// Logout Handler
function handleLogout() {
  AppState.logout();
  showToast('Logged out successfully', 'success');
  navigate('landing');
}
