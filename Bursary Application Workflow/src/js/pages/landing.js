// Landing Page

function renderLandingPage() {
  return `
    <div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      ${createHeader()}
      
      <!-- Hero Section -->
      <section class="container mx-auto px-4 py-20">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div class="space-y-6">
            <h1 class="text-5xl font-bold text-blue-900">
              ASSET Integrated Management System (AIMS)
            </h1>
            <p class="text-xl text-gray-600">
              Empowering education through digital transformation.
            </p>
            <div class="flex flex-wrap gap-4">
              <button class="btn btn-primary btn-lg" onclick="navigate('application')">
                Apply for Bursary
              </button>
              <button class="btn btn-outline btn-lg" onclick="navigate('login')">
                Login
              </button>
              <button class="btn btn-ghost btn-lg" onclick="navigate('about')">
                Learn More
              </button>
            </div>
          </div>
          <div class="relative">
            <div class="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1589395937658-0557e7d89fad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBzdHVkZW50cyUyMGxlYXJuaW5nfGVufDF8fHx8MTc2MTc3NzQ2NHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Students learning"
                class="w-full h-full object-cover"
                onerror="this.src='https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800'"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="bg-white py-20">
        <div class="container mx-auto px-4">
          <h2 class="text-center text-3xl font-bold text-gray-900 mb-12">
            Why Choose AIMS?
          </h2>
          <div class="grid md:grid-cols-3 gap-8">
            <div class="text-center space-y-4">
              <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <i data-lucide="graduation-cap" class="w-8 h-8 text-blue-600"></i>
              </div>
              <h3 class="text-xl font-semibold">Streamlined Applications</h3>
              <p class="text-gray-600">
                Easy-to-use digital application process that saves time and reduces paperwork.
              </p>
            </div>
            <div class="text-center space-y-4">
              <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <i data-lucide="shield" class="w-8 h-8 text-purple-600"></i>
              </div>
              <h3 class="text-xl font-semibold">Secure & Compliant</h3>
              <p class="text-gray-600">
                POPIA compliant system ensuring your data is protected and secure.
              </p>
            </div>
            <div class="text-center space-y-4">
              <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <i data-lucide="trending-up" class="w-8 h-8 text-green-600"></i>
              </div>
              <h3 class="text-xl font-semibold">Real-time Tracking</h3>
              <p class="text-gray-600">
                Track your application status and receive updates in real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="py-20 bg-blue-600 text-white">
        <div class="container mx-auto px-4">
          <div class="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div class="text-4xl font-bold mb-2">1,254</div>
              <div class="text-blue-100">Total Applications</div>
            </div>
            <div>
              <div class="text-4xl font-bold mb-2">785</div>
              <div class="text-blue-100">Students Funded</div>
            </div>
            <div>
              <div class="text-4xl font-bold mb-2">R12.5M</div>
              <div class="text-blue-100">Total Funding</div>
            </div>
            <div>
              <div class="text-4xl font-bold mb-2">87%</div>
              <div class="text-blue-100">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      ${createFooter()}
    </div>
  `;
}
