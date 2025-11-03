// Utility Functions for AIMS

// Toast Notification
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type} fade-in`;
  toast.innerHTML = `
    <div class="flex items-center gap-3">
      <div class="flex-1">${message}</div>
      <button onclick="this.parentElement.parentElement.remove()" class="text-gray-500 hover:text-gray-700">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>
  `;
  container.appendChild(toast);
  lucide.createIcons();
  
  setTimeout(() => {
    toast.remove();
  }, 5000);
}

// Format Date
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-ZA', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
}

// Format Currency
function formatCurrency(amount) {
  return `R${parseFloat(amount).toLocaleString('en-ZA', { 
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
  })}`;
}

// Navigate to Page
function navigate(page, data = {}) {
  window.location.hash = page;
  if (data.applicationId) {
    sessionStorage.setItem('currentApplicationId', data.applicationId);
  }
  window.scrollTo(0, 0);
}

// Get Status Badge HTML
function getStatusBadge(status) {
  const badges = {
    pending: '<span class="badge badge-pending">Pending</span>',
    approved: '<span class="badge badge-approved">Approved</span>',
    rejected: '<span class="badge badge-rejected">Rejected</span>',
    incomplete: '<span class="badge badge-incomplete">Incomplete</span>'
  };
  return badges[status] || badges.pending;
}

// Create Icon Element
function createIcon(iconName, className = 'w-5 h-5') {
  return `<i data-lucide="${iconName}" class="${className}"></i>`;
}

// Validate Email
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Validate ID Number (South African)
function validateIdNumber(idNumber) {
  return /^\d{13}$/.test(idNumber);
}

// Validate Phone Number
function validatePhone(phone) {
  return /^(\+27|0)\d{9}$/.test(phone);
}

// Generate Unique ID
function generateId() {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

// Debounce Function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Load Image with Fallback
function createImageWithFallback(src, alt, className = '') {
  return `<img src="${src}" alt="${alt}" class="${className}" 
    onerror="this.src='https://images.unsplash.com/photo-1557683316-973673baf926?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'" />`;
}
