// Application Form Page (Multi-step)

let currentFormStep = 0;
const formSteps = ['Personal', 'Academic', 'Financial', 'Documents', 'Review'];

function renderApplicationForm() {
  return `
    <div class="min-h-screen bg-gray-50">
      ${createHeader(navigate, true)}
      
      <div class="container mx-auto px-4 py-8">
        <div class="max-w-3xl mx-auto">
          <div class="mb-8">
            <h1 class="text-3xl font-bold text-gray-900 mb-2">Bursary Application</h1>
            <p class="text-gray-600">Complete all steps to submit your application</p>
          </div>
          
          ${createProgressSteps(formSteps, currentFormStep)}
          
          <div class="card">
            <div class="card-content">
              <div id="form-step-container">
                ${renderFormStep(currentFormStep)}
              </div>
              
              <div class="flex justify-between mt-6">
                <button 
                  onclick="previousFormStep()" 
                  class="btn btn-outline ${currentFormStep === 0 ? 'hidden' : ''}"
                >
                  <i data-lucide="chevron-left" class="w-4 h-4 mr-2"></i> Previous
                </button>
                <button 
                  onclick="${currentFormStep === formSteps.length - 1 ? 'submitApplicationForm()' : 'nextFormStep()'}" 
                  class="btn btn-primary ml-auto"
                >
                  ${currentFormStep === formSteps.length - 1 ? 'Submit Application' : 'Next'}
                  ${currentFormStep < formSteps.length - 1 ? '<i data-lucide="chevron-right" class="w-4 h-4 ml-2"></i>' : ''}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderFormStep(step) {
  const app = AppState.currentApplication;
  
  switch(step) {
    case 0: // Personal Information
      return `
        <h2 class="text-xl font-semibold mb-4">Personal Information</h2>
        <form id="stepForm" class="space-y-4">
          ${createFormField('text', 'fullName', 'Full Name', app.personalInfo?.fullName || '', true)}
          ${createFormField('text', 'idNumber', 'ID Number', app.personalInfo?.idNumber || '', true)}
          ${createFormField('date', 'dateOfBirth', 'Date of Birth', app.personalInfo?.dateOfBirth || '', true)}
          ${createFormField('email', 'email', 'Email Address', app.personalInfo?.email || '', true)}
          ${createFormField('tel', 'phone', 'Phone Number', app.personalInfo?.phone || '', true)}
          ${createFormField('text', 'address', 'Residential Address', app.personalInfo?.address || '', true)}
        </form>
      `;
      
    case 1: // Academic Information
      return `
        <h2 class="text-xl font-semibold mb-4">Academic Information</h2>
        <form id="stepForm" class="space-y-4">
          ${createFormField('text', 'institution', 'Institution Name', app.academicInfo?.institution || '', true)}
          ${createFormField('text', 'course', 'Course/Program', app.academicInfo?.course || '', true)}
          ${createFormField('select', 'yearOfStudy', 'Year of Study', app.academicInfo?.yearOfStudy || '', true, ['1', '2', '3', '4', '5'])}
          ${createFormField('text', 'studentNumber', 'Student Number', app.academicInfo?.studentNumber || '', true)}
          ${createFormField('number', 'averageScore', 'Average Score (%)', app.academicInfo?.averageScore || '', true)}
        </form>
      `;
      
    case 2: // Financial Information
      return `
        <h2 class="text-xl font-semibold mb-4">Financial Information</h2>
        <form id="stepForm" class="space-y-4">
          ${createFormField('number', 'monthlyIncome', 'Monthly Household Income (R)', app.financialInfo?.monthlyIncome || '', true)}
          ${createFormField('number', 'dependents', 'Number of Dependents', app.financialInfo?.dependents || '', true)}
          <div class="space-y-2">
            <label class="label">Do you receive other funding?</label>
            <div class="flex gap-4">
              <label class="flex items-center gap-2">
                <input type="radio" name="otherFunding" value="true" ${app.financialInfo?.otherFunding ? 'checked' : ''}>
                <span>Yes</span>
              </label>
              <label class="flex items-center gap-2">
                <input type="radio" name="otherFunding" value="false" ${!app.financialInfo?.otherFunding ? 'checked' : ''}>
                <span>No</span>
              </label>
            </div>
          </div>
          ${createFormField('textarea', 'motivation', 'Motivation (Why do you need this bursary?)', app.financialInfo?.motivation || '', true)}
        </form>
      `;
      
    case 3: // Documents
      return `
        <h2 class="text-xl font-semibold mb-4">Upload Documents</h2>
        <form id="stepForm" class="space-y-4">
          <div class="space-y-2">
            <label class="label">Proof of Registration <span class="text-red-500">*</span></label>
            <input type="file" name="registration" class="input" accept=".pdf,.jpg,.jpeg,.png">
            ${app.documents?.registration ? '<p class="text-sm text-green-600">✓ File uploaded</p>' : ''}
          </div>
          <div class="space-y-2">
            <label class="label">ID Copy <span class="text-red-500">*</span></label>
            <input type="file" name="idCopy" class="input" accept=".pdf,.jpg,.jpeg,.png">
            ${app.documents?.idCopy ? '<p class="text-sm text-green-600">✓ File uploaded</p>' : ''}
          </div>
          <div class="space-y-2">
            <label class="label">Proof of Income <span class="text-red-500">*</span></label>
            <input type="file" name="proofOfIncome" class="input" accept=".pdf,.jpg,.jpeg,.png">
            ${app.documents?.proofOfIncome ? '<p class="text-sm text-green-600">✓ File uploaded</p>' : ''}
          </div>
          <div class="space-y-2">
            <label class="label">Academic Transcript</label>
            <input type="file" name="transcript" class="input" accept=".pdf,.jpg,.jpeg,.png">
            ${app.documents?.transcript ? '<p class="text-sm text-green-600">✓ File uploaded</p>' : ''}
          </div>
        </form>
      `;
      
    case 4: // Review
      return `
        <h2 class="text-xl font-semibold mb-4">Review Your Application</h2>
        <div class="space-y-6">
          <div>
            <h3 class="font-semibold text-lg mb-2">Personal Information</h3>
            <div class="bg-gray-50 p-4 rounded space-y-1 text-sm">
              <p><strong>Name:</strong> ${app.personalInfo?.fullName || 'N/A'}</p>
              <p><strong>ID Number:</strong> ${app.personalInfo?.idNumber || 'N/A'}</p>
              <p><strong>Email:</strong> ${app.personalInfo?.email || 'N/A'}</p>
              <p><strong>Phone:</strong> ${app.personalInfo?.phone || 'N/A'}</p>
            </div>
          </div>
          
          <div>
            <h3 class="font-semibold text-lg mb-2">Academic Information</h3>
            <div class="bg-gray-50 p-4 rounded space-y-1 text-sm">
              <p><strong>Institution:</strong> ${app.academicInfo?.institution || 'N/A'}</p>
              <p><strong>Course:</strong> ${app.academicInfo?.course || 'N/A'}</p>
              <p><strong>Year:</strong> ${app.academicInfo?.yearOfStudy || 'N/A'}</p>
              <p><strong>Average Score:</strong> ${app.academicInfo?.averageScore || 'N/A'}%</p>
            </div>
          </div>
          
          <div>
            <h3 class="font-semibold text-lg mb-2">Financial Information</h3>
            <div class="bg-gray-50 p-4 rounded space-y-1 text-sm">
              <p><strong>Monthly Income:</strong> R${app.financialInfo?.monthlyIncome || 'N/A'}</p>
              <p><strong>Dependents:</strong> ${app.financialInfo?.dependents || 'N/A'}</p>
              <p><strong>Other Funding:</strong> ${app.financialInfo?.otherFunding ? 'Yes' : 'No'}</p>
            </div>
          </div>
          
          <div class="flex items-center gap-2 p-4 bg-blue-50 border border-blue-200 rounded">
            <input type="checkbox" id="confirmSubmit" class="checkbox">
            <label for="confirmSubmit" class="text-sm">
              I confirm that all information provided is true and accurate
            </label>
          </div>
        </div>
      `;
  }
}

function nextFormStep() {
  const form = document.getElementById('stepForm');
  if (form && !form.checkValidity()) {
    form.reportValidity();
    return;
  }
  
  saveCurrentStep();
  
  if (currentFormStep < formSteps.length - 1) {
    currentFormStep++;
    document.getElementById('app').innerHTML = renderApplicationForm();
    lucide.createIcons();
  }
}

function previousFormStep() {
  saveCurrentStep();
  
  if (currentFormStep > 0) {
    currentFormStep--;
    document.getElementById('app').innerHTML = renderApplicationForm();
    lucide.createIcons();
  }
}

function saveCurrentStep() {
  const form = document.getElementById('stepForm');
  if (!form) return;
  
  const formData = new FormData(form);
  const data = {};
  
  for (let [key, value] of formData.entries()) {
    if (value instanceof File && value.size > 0) {
      data[key] = 'uploaded';
    } else {
      data[key] = value;
    }
  }
  
  switch(currentFormStep) {
    case 0:
      AppState.updateApplication({ personalInfo: data });
      break;
    case 1:
      AppState.updateApplication({ academicInfo: data });
      break;
    case 2:
      data.otherFunding = data.otherFunding === 'true';
      AppState.updateApplication({ financialInfo: data });
      break;
    case 3:
      AppState.updateApplication({ documents: data });
      break;
  }
}

function submitApplicationForm() {
  const checkbox = document.getElementById('confirmSubmit');
  if (!checkbox || !checkbox.checked) {
    showToast('Please confirm the information is accurate', 'error');
    return;
  }
  
  const newApp = AppState.submitApplication();
  showToast('Application submitted successfully!', 'success');
  currentFormStep = 0;
  
  if (AppState.user) {
    navigate('applicant-dashboard');
  } else {
    navigate('about');
  }
}

function initApplicationForm() {
  // Form is already rendered
}
