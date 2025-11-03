// Thank You / About Page

function renderThankYouPage() {
  return `
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      ${createHeader()}
      
      <div class="container mx-auto px-4 py-16">
        <div class="max-w-4xl mx-auto">
          <!-- Success Message -->
          <div class="text-center mb-12">
            <div class="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <i data-lucide="check-circle" class="w-12 h-12 text-green-600"></i>
            </div>
            <h1 class="text-4xl font-bold text-gray-900 mb-4">Thank You!</h1>
            <p class="text-xl text-gray-600 mb-2">Your application has been successfully submitted</p>
            <p class="text-gray-600">We will review your application and get back to you soon.</p>
          </div>
          
          <!-- What's Next -->
          <div class="card mb-8">
            <div class="card-header">
              <h2 class="card-title">What Happens Next?</h2>
            </div>
            <div class="card-content">
              <div class="space-y-6">
                <div class="flex gap-4">
                  <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span class="font-bold text-blue-600">1</span>
                  </div>
                  <div>
                    <h3 class="font-semibold mb-1">Application Review</h3>
                    <p class="text-sm text-gray-600">Our team will carefully review your application and supporting documents within 5-7 business days.</p>
                  </div>
                </div>
                
                <div class="flex gap-4">
                  <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span class="font-bold text-blue-600">2</span>
                  </div>
                  <div>
                    <h3 class="font-semibold mb-1">Notification</h3>
                    <p class="text-sm text-gray-600">You will receive an email notification regarding the status of your application.</p>
                  </div>
                </div>
                
                <div class="flex gap-4">
                  <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span class="font-bold text-blue-600">3</span>
                  </div>
                  <div>
                    <h3 class="font-semibold mb-1">Track Progress</h3>
                    <p class="text-sm text-gray-600">Log in to your dashboard anytime to check the status of your application.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- About AIMS -->
          <div class="card mb-8">
            <div class="card-header">
              <h2 class="card-title">About AIMS</h2>
            </div>
            <div class="card-content">
              <div class="prose prose-sm max-w-none">
                <p class="mb-4">
                  AIMS (ASSET Integrated Management System) is a comprehensive bursary management platform designed to streamline the application and administration process for educational funding.
                </p>
                <p class="mb-4">
                  Powered by Tomorrow Engineering Technology (T@E²), AIMS is committed to:
                </p>
                <ul class="space-y-2 mb-4">
                  <li class="flex items-start gap-2">
                    <i data-lucide="check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"></i>
                    <span>Making education accessible to deserving students</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <i data-lucide="check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"></i>
                    <span>Providing transparent and efficient application processing</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <i data-lucide="check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"></i>
                    <span>Ensuring POPIA compliance and data security</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <i data-lucide="check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"></i>
                    <span>Supporting students throughout their academic journey</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <!-- Contact Information -->
          <div class="card mb-8">
            <div class="card-header">
              <h2 class="card-title">Contact Us</h2>
            </div>
            <div class="card-content">
              <div class="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 class="font-semibold mb-2">General Inquiries</h3>
                  <p class="text-sm text-gray-600 mb-1">Email: info@aims.co.za</p>
                  <p class="text-sm text-gray-600 mb-1">Phone: +27 11 123 4567</p>
                </div>
                <div>
                  <h3 class="font-semibold mb-2">Support</h3>
                  <p class="text-sm text-gray-600 mb-1">Email: support@aims.co.za</p>
                  <p class="text-sm text-gray-600 mb-1">Hours: Mon-Fri, 8:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-4 justify-center">
            <button onclick="navigate('login')" class="btn btn-primary btn-lg">
              Go to Dashboard
            </button>
            <button onclick="navigate('landing')" class="btn btn-outline btn-lg">
              Back to Home
            </button>
          </div>
        </div>
      </div>
      
      ${createFooter()}
    </div>
  `;
}

function initThankYouPage() {
  // Page is already rendered
}
