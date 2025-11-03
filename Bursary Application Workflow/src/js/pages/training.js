// Training Hub

function renderTrainingHub() {
  const user = AppState.user;
  if (!user) {
    navigate('login');
    return '';
  }
  
  const courses = [
    {
      id: 1,
      title: 'Financial Literacy 101',
      description: 'Learn the basics of personal finance management',
      duration: '2 hours',
      level: 'Beginner',
      category: 'Finance',
      enrolled: 234
    },
    {
      id: 2,
      title: 'Career Development',
      description: 'Build your professional skills and career path',
      duration: '3 hours',
      level: 'Intermediate',
      category: 'Career',
      enrolled: 189
    },
    {
      id: 3,
      title: 'Study Skills & Time Management',
      description: 'Master effective study techniques and time management',
      duration: '1.5 hours',
      level: 'Beginner',
      category: 'Academic',
      enrolled: 412
    },
    {
      id: 4,
      title: 'Digital Skills Workshop',
      description: 'Essential computer and digital literacy skills',
      duration: '4 hours',
      level: 'Beginner',
      category: 'Technology',
      enrolled: 298
    },
    {
      id: 5,
      title: 'Leadership & Communication',
      description: 'Develop leadership and effective communication skills',
      duration: '2.5 hours',
      level: 'Intermediate',
      category: 'Soft Skills',
      enrolled: 156
    },
    {
      id: 6,
      title: 'Research Methods',
      description: 'Learn academic research and writing techniques',
      duration: '3 hours',
      level: 'Advanced',
      category: 'Academic',
      enrolled: 87
    }
  ];
  
  return `
    <div class="min-h-screen bg-gray-50">
      ${createHeader(navigate, true)}
      
      <div class="flex">
        ${createDashboardNav('training', user.role)}
        
        <main class="flex-1 p-8">
          <div class="max-w-7xl mx-auto">
            <div class="mb-8">
              <h1 class="text-3xl font-bold text-gray-900 mb-2">Training Hub</h1>
              <p class="text-gray-600">Enhance your skills with our curated courses</p>
            </div>
            
            <!-- Stats -->
            <div class="grid md:grid-cols-4 gap-6 mb-8">
              ${createStatsCard('book-open', 'Available Courses', courses.length)}
              ${createStatsCard('users', 'Total Learners', '1,376')}
              ${createStatsCard('award', 'Certificates Earned', '543')}
              ${createStatsCard('clock', 'Avg. Completion', '85%')}
            </div>
            
            <!-- Featured Course -->
            <div class="card mb-8 bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0">
              <div class="card-content p-8">
                <div class="grid md:grid-cols-2 gap-6 items-center">
                  <div>
                    <span class="inline-block px-3 py-1 bg-white/20 rounded-full text-sm mb-3">Featured Course</span>
                    <h2 class="text-2xl font-bold mb-3">Financial Literacy 101</h2>
                    <p class="mb-4 text-white/90">Master the fundamentals of personal finance and money management for students</p>
                    <button class="btn bg-white text-blue-600 hover:bg-gray-100">
                      Start Learning
                    </button>
                  </div>
                  <div class="flex justify-center">
                    <i data-lucide="graduation-cap" class="w-32 h-32 opacity-20"></i>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Course Grid -->
            <div class="card">
              <div class="card-header">
                <h2 class="card-title">All Courses</h2>
                <p class="card-description">Browse our complete course catalog</p>
              </div>
              <div class="card-content">
                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  ${courses.map(course => `
                    <div class="border rounded-lg p-5 hover:shadow-lg transition-shadow cursor-pointer">
                      <div class="flex items-start justify-between mb-3">
                        <span class="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">${course.category}</span>
                        <span class="text-xs text-gray-500">${course.level}</span>
                      </div>
                      <h3 class="font-semibold text-lg mb-2">${course.title}</h3>
                      <p class="text-sm text-gray-600 mb-4">${course.description}</p>
                      <div class="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <span class="flex items-center gap-1">
                          <i data-lucide="clock" class="w-4 h-4"></i>
                          ${course.duration}
                        </span>
                        <span class="flex items-center gap-1">
                          <i data-lucide="users" class="w-4 h-4"></i>
                          ${course.enrolled}
                        </span>
                      </div>
                      <button class="btn btn-outline btn-sm w-full">
                        View Course
                      </button>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  `;
}

function initTrainingHub() {
  // Hub is already rendered
}
