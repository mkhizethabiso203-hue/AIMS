import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'applicant' | 'admin' | 'donor' | null;

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Application {
  id: string;
  applicantId: string;
  applicantName: string;
  status: 'pending' | 'approved' | 'rejected' | 'incomplete';
  dateSubmitted: string;
  personalInfo: {
    fullName: string;
    idNumber: string;
    dateOfBirth: string;
    email: string;
    phone: string;
    address: string;
  };
  academicInfo: {
    institution: string;
    course: string;
    yearOfStudy: string;
    studentNumber: string;
    averageScore: string;
  };
  financialInfo: {
    monthlyIncome: string;
    dependents: string;
    otherFunding: boolean;
    motivation: string;
  };
  documents: {
    registration?: File | string;
    idCopy?: File | string;
    proofOfIncome?: File | string;
    transcript?: File | string;
  };
}

interface AppContextType {
  user: User | null;
  currentApplication: Partial<Application>;
  applications: Application[];
  login: (email: string, password: string) => void;
  logout: () => void;
  updateApplication: (data: Partial<Application>) => void;
  submitApplication: () => void;
  updateApplicationStatus: (id: string, status: Application['status']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [currentApplication, setCurrentApplication] = useState<Partial<Application>>({});
  const [applications, setApplications] = useState<Application[]>([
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
  ]);

  const login = (email: string, password: string) => {
    // Mock login logic
    if (email.includes('admin')) {
      setUser({
        id: 'admin1',
        name: 'Admin User',
        email: email,
        role: 'admin'
      });
    } else if (email.includes('donor')) {
      setUser({
        id: 'donor1',
        name: 'Donor User',
        email: email,
        role: 'donor'
      });
    } else {
      setUser({
        id: 'user1',
        name: 'John Doe',
        email: email,
        role: 'applicant'
      });
    }
  };

  const logout = () => {
    setUser(null);
    setCurrentApplication({});
  };

  const updateApplication = (data: Partial<Application>) => {
    setCurrentApplication(prev => ({ ...prev, ...data }));
  };

  const submitApplication = () => {
    const newApplication: Application = {
      id: Date.now().toString(),
      applicantId: user?.id || 'unknown',
      applicantName: currentApplication.personalInfo?.fullName || 'Unknown',
      status: 'pending',
      dateSubmitted: new Date().toISOString().split('T')[0],
      personalInfo: currentApplication.personalInfo!,
      academicInfo: currentApplication.academicInfo!,
      financialInfo: currentApplication.financialInfo!,
      documents: currentApplication.documents || {}
    };
    setApplications(prev => [...prev, newApplication]);
    setCurrentApplication({});
  };

  const updateApplicationStatus = (id: string, status: Application['status']) => {
    setApplications(prev =>
      prev.map(app => app.id === id ? { ...app, status } : app)
    );
  };

  return (
    <AppContext.Provider
      value={{
        user,
        currentApplication,
        applications,
        login,
        logout,
        updateApplication,
        submitApplication,
        updateApplicationStatus
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
