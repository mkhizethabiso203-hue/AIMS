// Settings Page

function renderSettings() {
  const user = AppState.user;
  if (!user) {
    navigate('login');
    return '';
  }
  
  return `
    <div class="min-h-screen bg-gray-50">
      ${createHeader(navigate, true)}
      
      <div class="flex">
        ${createDashboardNav('settings', user.role)}
        
        <main class="flex-1 p-8">
          <div class="max-w-4xl mx-auto">
            <div class="mb-8">
              <h1 class="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
              <p class="text-gray-600">Manage your account and preferences</p>
            </div>
            
            <!-- Profile Settings -->
            <div class="card mb-6">
              <div class="card-header">
                <h2 class="card-title">Profile Information</h2>
                <p class="card-description">Update your personal details</p>
              </div>
              <div class="card-content">
                <form id="profileForm" class="space-y-4">
                  <div class="grid md:grid-cols-2 gap-4">
                    ${createFormField('text', 'name', 'Full Name', user.name, true)}
                    ${createFormField('email', 'email', 'Email Address', user.email, true)}
                  </div>
                  ${createFormField('tel', 'phone', 'Phone Number', '+27 123 456 789')}
                  <div class="flex justify-end">
                    <button type="submit" class="btn btn-primary">Save Changes</button>
                  </div>
                </form>
              </div>
            </div>
            
            <!-- Security Settings -->
            <div class="card mb-6">
              <div class="card-header">
                <h2 class="card-title">Security</h2>
                <p class="card-description">Update your password and security settings</p>
              </div>
              <div class="card-content">
                <form id="passwordForm" class="space-y-4">
                  ${createFormField('password', 'currentPassword', 'Current Password', '', true)}
                  ${createFormField('password', 'newPassword', 'New Password', '', true)}
                  ${createFormField('password', 'confirmPassword', 'Confirm New Password', '', true)}
                  <div class="flex justify-end">
                    <button type="submit" class="btn btn-primary">Update Password</button>
                  </div>
                </form>
              </div>
            </div>
            
            <!-- Notification Settings -->
            <div class="card mb-6">
              <div class="card-header">
                <h2 class="card-title">Notifications</h2>
                <p class="card-description">Manage how you receive notifications</p>
              </div>
              <div class="card-content">
                <div class="space-y-4">
                  <div class="flex items-center justify-between py-3 border-b">
                    <div>
                      <div class="font-semibold">Email Notifications</div>
                      <div class="text-sm text-gray-600">Receive updates via email</div>
                    </div>
                    <label class="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" class="sr-only peer" checked>
                      <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div class="flex items-center justify-between py-3 border-b">
                    <div>
                      <div class="font-semibold">SMS Notifications</div>
                      <div class="text-sm text-gray-600">Receive SMS updates</div>
                    </div>
                    <label class="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" class="sr-only peer">
                      <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div class="flex items-center justify-between py-3">
                    <div>
                      <div class="font-semibold">Application Updates</div>
                      <div class="text-sm text-gray-600">Status changes and important updates</div>
                    </div>
                    <label class="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" class="sr-only peer" checked>
                      <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- System Preferences -->
            <div class="card">
              <div class="card-header">
                <h2 class="card-title">System Preferences</h2>
                <p class="card-description">Customize your experience</p>
              </div>
              <div class="card-content">
                <div class="space-y-4">
                  <div>
                    <label class="label">Language</label>
                    <select class="select">
                      <option>English</option>
                      <option>Afrikaans</option>
                      <option>Zulu</option>
                      <option>Xhosa</option>
                    </select>
                  </div>
                  
                  <div>
                    <label class="label">Time Zone</label>
                    <select class="select">
                      <option>South Africa Standard Time (UTC+2)</option>
                    </select>
                  </div>
                  
                  <div class="flex items-center justify-between py-3">
                    <div>
                      <div class="font-semibold">Dark Mode</div>
                      <div class="text-sm text-gray-600">Use dark theme</div>
                    </div>
                    <label class="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" class="sr-only peer">
                      <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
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

function initSettings() {
  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Profile updated successfully!', 'success');
    });
  }
  
  const passwordForm = document.getElementById('passwordForm');
  if (passwordForm) {
    passwordForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(passwordForm);
      const newPass = formData.get('newPassword');
      const confirmPass = formData.get('confirmPassword');
      
      if (newPass !== confirmPass) {
        showToast('Passwords do not match', 'error');
        return;
      }
      
      showToast('Password updated successfully!', 'success');
      passwordForm.reset();
    });
  }
}
