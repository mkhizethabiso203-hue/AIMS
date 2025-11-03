import { useState } from 'react';
import { AppProvider } from './contexts/AppContext';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { ApplicationForm } from './components/ApplicationForm';
import { ApplicantDashboard } from './components/ApplicantDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { DonorDashboard } from './components/DonorDashboard';
import { ApplicationReview } from './components/ApplicationReview';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { TrainingHub } from './components/TrainingHub';
import { Settings } from './components/Settings';
import { AuditLogs } from './components/AuditLogs';
import { ThankYouPage } from './components/ThankYouPage';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [applicationId, setApplicationId] = useState<string | null>(null);

  const handleNavigate = (page: string) => {
    // Check if navigating to application review with ID
    if (page.startsWith('application-review-')) {
      const id = page.split('application-review-')[1];
      setApplicationId(id);
      setCurrentPage('application-review');
    } else {
      setCurrentPage(page);
      setApplicationId(null);
    }
    window.scrollTo(0, 0);
  };

  return (
    <AppProvider>
      <div className="min-h-screen">
        {currentPage === 'landing' && <LandingPage onNavigate={handleNavigate} />}
        {currentPage === 'login' && <LoginPage onNavigate={handleNavigate} />}
        {currentPage === 'application' && <ApplicationForm onNavigate={handleNavigate} />}
        {currentPage === 'applicant-dashboard' && <ApplicantDashboard onNavigate={handleNavigate} />}
        {currentPage === 'admin-dashboard' && <AdminDashboard onNavigate={handleNavigate} />}
        {currentPage === 'donor-dashboard' && <DonorDashboard onNavigate={handleNavigate} />}
        {currentPage === 'application-review' && applicationId && (
          <ApplicationReview onNavigate={handleNavigate} applicationId={applicationId} />
        )}
        {currentPage === 'analytics' && <AnalyticsDashboard onNavigate={handleNavigate} />}
        {currentPage === 'training' && <TrainingHub onNavigate={handleNavigate} />}
        {currentPage === 'settings' && <Settings onNavigate={handleNavigate} />}
        {currentPage === 'audit-logs' && <AuditLogs onNavigate={handleNavigate} />}
        {currentPage === 'about' && <ThankYouPage onNavigate={handleNavigate} />}
        
        <Toaster />
      </div>
    </AppProvider>
  );
}
