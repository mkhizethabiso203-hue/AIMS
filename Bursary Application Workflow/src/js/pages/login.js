// Login Page

function renderLoginPage() {
  return `
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div class="w-full max-w-md">
        <!-- Logo Header -->
        <div class="text-center mb-8">
          <div class="flex items-center justify-center gap-2 mb-4">
            <i data-lucide="graduation-cap" class="w-12 h-12 text-blue-600"></i>
            <span class="text-2xl font-bold text-blue-900">AIMS</span>
          </div>
          <h1 class="text-3xl font-bold text-gray-900 mb-2">Login to AIMS</h1>
          <p class="text-gray-600">Access your bursary application portal</p>
        </div>

        <!-- Login Card -->
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Welcome Back</h2>
            <p class="card-description">Enter your credentials to continue</p>
          </div>
          <div class="card-content">
            <form id="loginForm" class="space-y-4">
              ${createFormField('email', 'email', 'Email Address', '', true)}
              ${createFormField('password', 'password', 'Password', '', true)}
              
              <div class="flex items-center space-x-2">
                <input type="checkbox" id="remember" class="checkbox">
                <label for="remember" class="text-sm">Remember me</label>
              </div>

              <button type="submit" class="btn btn-primary w-full">
                Login
              </button>
            </form>

            <!-- Additional Links -->
            <div class="mt-6 space-y-2 text-center text-sm">
              <p class="text-gray-600">
                Don't have an account?
                <button onclick="navigate('application')" class="text-blue-600 hover:underline">
                  Create one
                </button>
              </p>
              <p class="text-gray-600">
                Forgot your password?
                <button class="text-blue-600 hover:underline">Reset here</button>
              </p>
            </div>

            <!-- Demo Accounts -->
            <div class="mt-6 p-4 bg-gray-50 rounded-lg">
              <p class="text-xs text-gray-500 mb-2">Demo Accounts:</p>
              <div class="text-xs text-gray-600 space-y-1">
                <p>• applicant@aims.co.za (Applicant)</p>
                <p>• admin@aims.co.za (Admin)</p>
                <p>• donor@aims.co.za (Donor)</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Back to Home -->
        <div class="text-center mt-4">
          <button onclick="navigate('landing')" class="text-sm text-gray-600 hover:text-gray-900">
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  `;
}

// Login Form Handler
function initLoginPage() {
  const form = document.getElementById('loginForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const email = formData.get('email');
      const password = formData.get('password');
      
      const user = AppState.login(email, password);
      showToast('Login successful!', 'success');
      
      // Navigate based on role
      if (user.role === 'admin') {
        navigate('admin-dashboard');
      } else if (user.role === 'donor') {
        navigate('donor-dashboard');
      } else {
        navigate('applicant-dashboard');
      }
    });
  }
}
