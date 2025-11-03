// Main Application Router

// Page Routes Configuration
const routes = {
  'landing': { render: renderLandingPage, init: null },
  'login': { render: renderLoginPage, init: initLoginPage },
  'application': { render: renderApplicationForm, init: initApplicationForm },
  'applicant-dashboard': { render: renderApplicantDashboard, init: initApplicantDashboard },
  'admin-dashboard': { render: renderAdminDashboard, init: initAdminDashboard },
  'donor-dashboard': { render: renderDonorDashboard, init: initDonorDashboard },
  'application-review': { render: renderApplicationReview, init: initApplicationReview },
  'analytics': { render: renderAnalyticsDashboard, init: initAnalyticsDashboard },
  'training': { render: renderTrainingHub, init: initTrainingHub },
  'settings': { render: renderSettings, init: initSettings },
  'audit-logs': { render: renderAuditLogs, init: initAuditLogs },
  'about': { render: renderThankYouPage, init: initThankYouPage }
};

// Router Function
function router() {
  const hash = window.location.hash.slice(1) || 'landing';
  
  // Extract page and optional ID
  let page = hash;
  if (hash.startsWith('application-review-')) {
    const id = hash.split('application-review-')[1];
    sessionStorage.setItem('currentApplicationId', id);
    page = 'application-review';
  }
  
  const route = routes[page];
  
  if (route) {
    // Render the page
    const appContainer = document.getElementById('app');
    appContainer.innerHTML = route.render();
    
    // Initialize Lucide icons
    lucide.createIcons();
    
    // Run page-specific initialization
    if (route.init) {
      route.init();
    }
  } else {
    // 404 - redirect to landing
    window.location.hash = 'landing';
  }
}

// Initialize the application
function initApp() {
  // Set up hash change listener
  window.addEventListener('hashchange', router);
  
  // Load initial route
  router();
  
  // Initialize Lucide icons
  lucide.createIcons();
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
