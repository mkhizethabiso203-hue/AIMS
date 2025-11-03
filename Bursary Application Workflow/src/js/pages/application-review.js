// Application Review Page

function renderApplicationReview() {
  const user = AppState.user;
  if (!user || (user.role !== 'admin' && user.role !== 'applicant')) {
    navigate('login');
    return '';
  }
  
  const appId = sessionStorage.getItem('currentApplicationId');
  const application = AppState.getApplicationById(appId);
  
  if (!application) {
    return `
      <div class="min-h-screen bg-gray-50 flex items-center justify-center">
        <div class="text-center">
          <h2 class="text-2xl font-bold text-gray-900 mb-4">Application Not Found</h2>
          <button onclick="navigate('${user.role}-dashboard')" class="btn btn-primary">
            Back to Dashboard
          </button>
        </div>
      </div>
    `;
  }
  
  return `
    <div class="min-h-screen bg-gray-50">
      ${createHeader(navigate, true)}
      
      <div class="container mx-auto px-4 py-8">
        <div class="max-w-5xl mx-auto">
          <!-- Header -->
          <div class="flex items-center justify-between mb-6">
            <div>
              <button onclick="navigate('${user.role}-dashboard')" class="text-blue-600 hover:text-blue-700 mb-2 flex items-center gap-2">
                <i data-lucide="arrow-left" class="w-4 h-4"></i> Back to Dashboard
              </button>
              <h1 class="text-3xl font-bold text-gray-900">Application Review</h1>
              <p class="text-gray-600">Application ID: ${application.id}</p>
            </div>
            ${getStatusBadge(application.status)}
          </div>
          
          <!-- Applicant Summary -->
          <div class="card mb-6">
            <div class="card-header">
              <h2 class="card-title">${application.applicantName}</h2>
              <p class="card-description">Submitted on ${formatDate(application.dateSubmitted)}</p>
            </div>
            <div class="card-content">
              <div class="grid md:grid-cols-3 gap-4">
                <div>
                  <p class="text-sm text-gray-600">Email</p>
                  <p class="font-semibold">${application.personalInfo?.email || 'N/A'}</p>
                </div>
                <div>
                  <p class="text-sm text-gray-600">Phone</p>
                  <p class="font-semibold">${application.personalInfo?.phone || 'N/A'}</p>
                </div>
                <div>
                  <p class="text-sm text-gray-600">ID Number</p>
                  <p class="font-semibold">${application.personalInfo?.idNumber || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Detailed Information Tabs -->
          <div class="card mb-6">
            <div class="card-content">
              <div class="tabs mb-6">
                <div class="tab active" onclick="switchReviewTab('personal')">Personal</div>
                <div class="tab" onclick="switchReviewTab('academic')">Academic</div>
                <div class="tab" onclick="switchReviewTab('financial')">Financial</div>
                <div class="tab" onclick="switchReviewTab('documents')">Documents</div>
              </div>
              
              <div id="review-tab-content">
                ${renderReviewTab('personal', application)}
              </div>
            </div>
          </div>
          
          <!-- Actions (Admin Only) -->
          ${user.role === 'admin' && application.status === 'pending' ? `
            <div class="card">
              <div class="card-header">
                <h2 class="card-title">Review Actions</h2>
              </div>
              <div class="card-content">
                <div class="space-y-4">
                  <div>
                    <label class="label">Reviewer Notes</label>
                    <textarea id="reviewNotes" class="textarea" placeholder="Add your review comments..."></textarea>
                  </div>
                  <div class="flex gap-4">
                    <button onclick="handleApprove('${application.id}')" class="btn btn-primary flex-1">
                      <i data-lucide="check" class="w-4 h-4 mr-2"></i> Approve Application
                    </button>
                    <button onclick="handleReject('${application.id}')" class="btn bg-red-600 text-white hover:bg-red-700 flex-1">
                      <i data-lucide="x" class="w-4 h-4 mr-2"></i> Reject Application
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

function renderReviewTab(tab, application) {
  switch(tab) {
    case 'personal':
      return `
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <p class="text-sm text-gray-600">Full Name</p>
            <p class="font-semibold mb-3">${application.personalInfo?.fullName || 'N/A'}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Date of Birth</p>
            <p class="font-semibold mb-3">${application.personalInfo?.dateOfBirth || 'N/A'}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Email Address</p>
            <p class="font-semibold mb-3">${application.personalInfo?.email || 'N/A'}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Phone Number</p>
            <p class="font-semibold mb-3">${application.personalInfo?.phone || 'N/A'}</p>
          </div>
          <div class="md:col-span-2">
            <p class="text-sm text-gray-600">Residential Address</p>
            <p class="font-semibold mb-3">${application.personalInfo?.address || 'N/A'}</p>
          </div>
        </div>
      `;
      
    case 'academic':
      return `
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <p class="text-sm text-gray-600">Institution</p>
            <p class="font-semibold mb-3">${application.academicInfo?.institution || 'N/A'}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Course/Program</p>
            <p class="font-semibold mb-3">${application.academicInfo?.course || 'N/A'}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Year of Study</p>
            <p class="font-semibold mb-3">${application.academicInfo?.yearOfStudy || 'N/A'}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Student Number</p>
            <p class="font-semibold mb-3">${application.academicInfo?.studentNumber || 'N/A'}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Average Score</p>
            <p class="font-semibold mb-3">${application.academicInfo?.averageScore || 'N/A'}%</p>
          </div>
        </div>
      `;
      
    case 'financial':
      return `
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <p class="text-sm text-gray-600">Monthly Household Income</p>
            <p class="font-semibold mb-3">${formatCurrency(application.financialInfo?.monthlyIncome || 0)}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Number of Dependents</p>
            <p class="font-semibold mb-3">${application.financialInfo?.dependents || 'N/A'}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Other Funding</p>
            <p class="font-semibold mb-3">${application.financialInfo?.otherFunding ? 'Yes' : 'No'}</p>
          </div>
          <div class="md:col-span-2">
            <p class="text-sm text-gray-600">Motivation</p>
            <p class="font-semibold mb-3">${application.financialInfo?.motivation || 'N/A'}</p>
          </div>
        </div>
      `;
      
    case 'documents':
      return `
        <div class="space-y-3">
          <div class="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div class="flex items-center gap-3">
              <i data-lucide="file-text" class="w-5 h-5 text-gray-600"></i>
              <span>Proof of Registration</span>
            </div>
            <span class="${application.documents?.registration ? 'text-green-600' : 'text-gray-400'}">
              ${application.documents?.registration ? '✓ Uploaded' : 'Not uploaded'}
            </span>
          </div>
          <div class="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div class="flex items-center gap-3">
              <i data-lucide="file-text" class="w-5 h-5 text-gray-600"></i>
              <span>ID Copy</span>
            </div>
            <span class="${application.documents?.idCopy ? 'text-green-600' : 'text-gray-400'}">
              ${application.documents?.idCopy ? '✓ Uploaded' : 'Not uploaded'}
            </span>
          </div>
          <div class="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div class="flex items-center gap-3">
              <i data-lucide="file-text" class="w-5 h-5 text-gray-600"></i>
              <span>Proof of Income</span>
            </div>
            <span class="${application.documents?.proofOfIncome ? 'text-green-600' : 'text-gray-400'}">
              ${application.documents?.proofOfIncome ? '✓ Uploaded' : 'Not uploaded'}
            </span>
          </div>
          <div class="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div class="flex items-center gap-3">
              <i data-lucide="file-text" class="w-5 h-5 text-gray-600"></i>
              <span>Academic Transcript</span>
            </div>
            <span class="${application.documents?.transcript ? 'text-green-600' : 'text-gray-400'}">
              ${application.documents?.transcript ? '✓ Uploaded' : 'Not uploaded'}
            </span>
          </div>
        </div>
      `;
  }
}

function switchReviewTab(tab) {
  const appId = sessionStorage.getItem('currentApplicationId');
  const application = AppState.getApplicationById(appId);
  
  document.getElementById('review-tab-content').innerHTML = renderReviewTab(tab, application);
  
  // Update active tab
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
  
  lucide.createIcons();
}

function handleApprove(appId) {
  AppState.updateApplicationStatus(appId, 'approved');
  showToast('Application approved successfully!', 'success');
  navigate('admin-dashboard');
}

function handleReject(appId) {
  if (confirm('Are you sure you want to reject this application?')) {
    AppState.updateApplicationStatus(appId, 'rejected');
    showToast('Application rejected', 'info');
    navigate('admin-dashboard');
  }
}

function initApplicationReview() {
  // Review page is already rendered
}
