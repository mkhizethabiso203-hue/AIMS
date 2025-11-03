// Global State Management for AIMS

const AppState = {
  // Current User
  user: null,
  
  // Current Application (for multi-step form)
  currentApplication: {},
  
  // All Applications
  applications: [
    {
      id: '1',
      applicantId: 'u1',
      applicantName: 'Thabo Mokoena',
      status: 'pending',
      dateSubmitted: '2025-10-15',
      personalInfo: {
        fullName: 'Thabo Mokoena',
        idNumber: '9901015800083',
        dateOfBirth: '1999-01-01',
        email: 'thabo.mokoena@email.com',
        phone: '0721234567',
        address: '123 Main Street, Johannesburg, 2000'
      },
      academicInfo: {
        institution: 'University of Johannesburg',
        course: 'Computer Science',
        yearOfStudy: '3',
        studentNumber: 'UJ202312345',
        averageScore: '78'
      },
      financialInfo: {
        monthlyIncome: '8500',
        dependents: '4',
        otherFunding: false,
        motivation: 'I am passionate about technology and want to contribute to South Africa\'s digital transformation.'
      },
      documents: {
        registration: 'uploaded',
        idCopy: 'uploaded',
        proofOfIncome: 'uploaded',
        transcript: 'uploaded'
      }
    },
    {
      id: '2',
      applicantId: 'u2',
      applicantName: 'Nomsa Dlamini',
      status: 'approved',
      dateSubmitted: '2025-09-28',
      personalInfo: {
        fullName: 'Nomsa Dlamini',
        idNumber: '0005125800084',
        dateOfBirth: '2000-05-12',
        email: 'nomsa.dlamini@email.com',
        phone: '0827654321',
        address: '45 Church Street, Pretoria, 0001'
      },
      academicInfo: {
        institution: 'University of Pretoria',
        course: 'Engineering',
        yearOfStudy: '2',
        studentNumber: 'UP202398765',
        averageScore: '85'
      },
      financialInfo: {
        monthlyIncome: '6000',
        dependents: '3',
        otherFunding: false,
        motivation: 'Engineering is my passion and I want to build infrastructure for my community.'
      },
      documents: {
        registration: 'uploaded',
        idCopy: 'uploaded',
        proofOfIncome: 'uploaded',
        transcript: 'uploaded'
      }
    },
    {
      id: '3',
      applicantId: 'u3',
      applicantName: 'Sipho Ndlovu',
      status: 'pending',
      dateSubmitted: '2025-10-20',
      personalInfo: {
        fullName: 'Sipho Ndlovu',
        idNumber: '9803085800085',
        dateOfBirth: '1998-03-08',
        email: 'sipho.ndlovu@email.com',
        phone: '0731234567',
        address: '78 Market Street, Durban, 4000'
      },
      academicInfo: {
        institution: 'University of KwaZulu-Natal',
        course: 'Business Administration',
        yearOfStudy: '4',
        studentNumber: 'UKZN202345678',
        averageScore: '72'
      },
      financialInfo: {
        monthlyIncome: '7500',
        dependents: '5',
        otherFunding: true,
        motivation: 'I want to start my own business and create jobs in my community.'
      },
      documents: {
        registration: 'uploaded',
        idCopy: 'uploaded',
        proofOfIncome: 'uploaded',
        transcript: 'uploaded'
      }
    }
  ],
  
  // State Management Methods
  login(email, password) {
    // Mock login logic
    if (email.includes('admin')) {
      this.user = {
        id: 'admin1',
        name: 'Admin User',
        email: email,
        role: 'admin'
      };
    } else if (email.includes('donor')) {
      this.user = {
        id: 'donor1',
        name: 'Donor User',
        email: email,
        role: 'donor'
      };
    } else {
      this.user = {
        id: 'user1',
        name: 'John Doe',
        email: email,
        role: 'applicant'
      };
    }
    this.saveToStorage();
    return this.user;
  },
  
  logout() {
    this.user = null;
    this.currentApplication = {};
    this.saveToStorage();
  },
  
  updateApplication(data) {
    this.currentApplication = { ...this.currentApplication, ...data };
    this.saveToStorage();
  },
  
  submitApplication() {
    const newApplication = {
      id: generateId(),
      applicantId: this.user?.id || 'unknown',
      applicantName: this.currentApplication.personalInfo?.fullName || 'Unknown',
      status: 'pending',
      dateSubmitted: new Date().toISOString().split('T')[0],
      personalInfo: this.currentApplication.personalInfo || {},
      academicInfo: this.currentApplication.academicInfo || {},
      financialInfo: this.currentApplication.financialInfo || {},
      documents: this.currentApplication.documents || {}
    };
    this.applications.push(newApplication);
    this.currentApplication = {};
    this.saveToStorage();
    return newApplication;
  },
  
  updateApplicationStatus(id, status) {
    const index = this.applications.findIndex(app => app.id === id);
    if (index !== -1) {
      this.applications[index].status = status;
      this.saveToStorage();
    }
  },
  
  getApplicationById(id) {
    return this.applications.find(app => app.id === id);
  },
  
  getApplicationsByUserId(userId) {
    return this.applications.filter(app => app.applicantId === userId);
  },
  
  getApplicationsByStatus(status) {
    return this.applications.filter(app => app.status === status);
  },
  
  // Persistence
  saveToStorage() {
    try {
      localStorage.setItem('aimsUser', JSON.stringify(this.user));
      localStorage.setItem('aimsApplications', JSON.stringify(this.applications));
      localStorage.setItem('aimsCurrentApplication', JSON.stringify(this.currentApplication));
    } catch (e) {
      console.error('Error saving to storage:', e);
    }
  },
  
  loadFromStorage() {
    try {
      const user = localStorage.getItem('aimsUser');
      const applications = localStorage.getItem('aimsApplications');
      const currentApplication = localStorage.getItem('aimsCurrentApplication');
      
      if (user) this.user = JSON.parse(user);
      if (applications) this.applications = JSON.parse(applications);
      if (currentApplication) this.currentApplication = JSON.parse(currentApplication);
    } catch (e) {
      console.error('Error loading from storage:', e);
    }
  }
};

// Load state on initialization
AppState.loadFromStorage();
