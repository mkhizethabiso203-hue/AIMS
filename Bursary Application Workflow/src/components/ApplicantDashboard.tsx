import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Bell, FileText, LogOut, MessageSquare, Settings, User } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface ApplicantDashboardProps {
  onNavigate: (page: string) => void;
}

export function ApplicantDashboard({ onNavigate }: ApplicantDashboardProps) {
  const { user, logout, applications } = useApp();
  
  const userApplications = applications.filter(app => app.applicantId === user?.id);
  const latestApplication = userApplications[0] || applications[0]; // Mock: use first application as example

  const handleLogout = () => {
    logout();
    onNavigate('landing');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-xl text-gray-900">AIMS - Applicant Portal</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r min-h-screen p-4">
          <nav className="space-y-2">
            <Button variant="secondary" className="w-full justify-start">
              <User className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <FileText className="w-4 h-4 mr-2" />
              My Applications
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <MessageSquare className="w-4 h-4 mr-2" />
              Messages
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => onNavigate('settings')}>
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Welcome Section */}
            <div>
              <h2 className="text-3xl text-gray-900 mb-2">Welcome, {user?.name || 'Student'}</h2>
              <p className="text-gray-600">Here's an overview of your bursary application</p>
            </div>

            {/* Key Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Application Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge 
                    variant={latestApplication?.status === 'approved' ? 'default' : 'secondary'}
                    className="text-lg py-2 px-4"
                  >
                    {latestApplication?.status === 'pending' && 'Pending Review'}
                    {latestApplication?.status === 'approved' && 'Approved'}
                    {latestApplication?.status === 'rejected' && 'Rejected'}
                    {latestApplication?.status === 'incomplete' && 'Incomplete'}
                    {!latestApplication && 'No Application'}
                  </Badge>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Messages</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-blue-600" />
                    <span className="text-2xl">1</span>
                    <span className="text-gray-600">new message from Admin</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Notifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>Application received on {latestApplication?.dateSubmitted || 'N/A'}</p>
                    <p>Under review by ASSET team</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Application Details */}
            {latestApplication && (
              <Card>
                <CardHeader>
                  <CardTitle>Application Details</CardTitle>
                  <CardDescription>Your bursary application summary</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Application ID</p>
                      <p className="font-medium">#{latestApplication.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Date Submitted</p>
                      <p className="font-medium">{latestApplication.dateSubmitted}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Institution</p>
                      <p className="font-medium">{latestApplication.academicInfo?.institution || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Course</p>
                      <p className="font-medium">{latestApplication.academicInfo?.course || 'N/A'}</p>
                    </div>
                  </div>
                  <Button onClick={() => onNavigate('application-review-' + latestApplication.id)}>
                    View Full Application
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Actions */}
            {!latestApplication && (
              <Card>
                <CardContent className="py-12 text-center space-y-4">
                  <FileText className="w-16 h-16 text-gray-400 mx-auto" />
                  <h3 className="text-xl text-gray-900">No Active Applications</h3>
                  <p className="text-gray-600">Start your bursary application journey today</p>
                  <Button size="lg" onClick={() => onNavigate('application')}>
                    Apply for Bursary
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-4 items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium">Application Submitted</p>
                      <p className="text-sm text-gray-600">{latestApplication?.dateSubmitted || 'N/A'}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium">Document Verification</p>
                      <p className="text-sm text-gray-600">All documents verified</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-2 h-2 bg-gray-300 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium">Under Review</p>
                      <p className="text-sm text-gray-600">Your application is being reviewed</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
