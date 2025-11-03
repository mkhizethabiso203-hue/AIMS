import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { ArrowLeft, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { toast } from 'sonner@2.0.3';

interface ApplicationReviewProps {
  onNavigate: (page: string) => void;
  applicationId: string;
}

export function ApplicationReview({ onNavigate, applicationId }: ApplicationReviewProps) {
  const { applications, updateApplicationStatus, user } = useApp();
  const [notes, setNotes] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [action, setAction] = useState<'approve' | 'reject' | null>(null);

  const application = applications.find(app => app.id === applicationId);

  if (!application) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6 text-center">
            <p className="text-gray-600">Application not found</p>
            <Button onClick={() => onNavigate('admin-dashboard')} className="mt-4">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleAction = (actionType: 'approve' | 'reject') => {
    setAction(actionType);
    setShowConfirmation(true);
  };

  const confirmAction = () => {
    if (action) {
      updateApplicationStatus(applicationId, action === 'approve' ? 'approved' : 'rejected');
      toast.success(`Application ${action}d successfully!`);
      setShowConfirmation(false);
      setTimeout(() => {
        onNavigate(user?.role === 'admin' ? 'admin-dashboard' : 'applicant-dashboard');
      }, 1500);
    }
  };

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center space-y-6">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${
              action === 'approve' ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {action === 'approve' ? (
                <CheckCircle className="w-10 h-10 text-green-600" />
              ) : (
                <XCircle className="w-10 h-10 text-red-600" />
              )}
            </div>
            <div>
              <h2 className="text-2xl text-gray-900 mb-2">
                {action === 'approve' ? 'Approve Application?' : 'Reject Application?'}
              </h2>
              <p className="text-gray-600">
                {action === 'approve' 
                  ? 'The applicant will be notified of the approval via email.'
                  : 'The applicant will be notified of the rejection via email.'
                }
              </p>
            </div>
            <div className="flex gap-4">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowConfirmation(false)}
              >
                Cancel
              </Button>
              <Button 
                className={`flex-1 ${
                  action === 'approve' 
                    ? 'bg-green-600 hover:bg-green-700' 
                    : 'bg-red-600 hover:bg-red-700'
                }`}
                onClick={confirmAction}
              >
                Confirm
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => onNavigate('admin-dashboard')}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <h1 className="text-xl text-gray-900">
                Application Review - {application.applicantName}
              </h1>
            </div>
            <Badge variant={
              application.status === 'approved' ? 'default' :
              application.status === 'rejected' ? 'destructive' :
              'secondary'
            }>
              {application.status}
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Application Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Application Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Application ID</p>
                  <p className="font-medium">#{application.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Date Submitted</p>
                  <p className="font-medium">{application.dateSubmitted}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Current Status</p>
                  <Badge variant="secondary">{application.status}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Information Tabs */}
          <Card>
            <CardContent className="pt-6">
              <Tabs defaultValue="personal">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="personal">Personal Info</TabsTrigger>
                  <TabsTrigger value="academic">Academic Info</TabsTrigger>
                  <TabsTrigger value="financial">Financial Info</TabsTrigger>
                  <TabsTrigger value="documents">Documents</TabsTrigger>
                </TabsList>

                <TabsContent value="personal" className="space-y-4 pt-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Full Name</Label>
                      <p className="mt-1">{application.personalInfo?.fullName || 'N/A'}</p>
                    </div>
                    <div>
                      <Label>ID Number</Label>
                      <p className="mt-1">{application.personalInfo?.idNumber || 'N/A'}</p>
                    </div>
                    <div>
                      <Label>Date of Birth</Label>
                      <p className="mt-1">{application.personalInfo?.dateOfBirth || 'N/A'}</p>
                    </div>
                    <div>
                      <Label>Email</Label>
                      <p className="mt-1">{application.personalInfo?.email || 'N/A'}</p>
                    </div>
                    <div>
                      <Label>Phone</Label>
                      <p className="mt-1">{application.personalInfo?.phone || 'N/A'}</p>
                    </div>
                    <div className="md:col-span-2">
                      <Label>Address</Label>
                      <p className="mt-1">{application.personalInfo?.address || 'N/A'}</p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="academic" className="space-y-4 pt-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Institution</Label>
                      <p className="mt-1">{application.academicInfo?.institution || 'N/A'}</p>
                    </div>
                    <div>
                      <Label>Course of Study</Label>
                      <p className="mt-1">{application.academicInfo?.course || 'N/A'}</p>
                    </div>
                    <div>
                      <Label>Year of Study</Label>
                      <p className="mt-1">Year {application.academicInfo?.yearOfStudy || 'N/A'}</p>
                    </div>
                    <div>
                      <Label>Student Number</Label>
                      <p className="mt-1">{application.academicInfo?.studentNumber || 'N/A'}</p>
                    </div>
                    <div>
                      <Label>Average Academic Score</Label>
                      <p className="mt-1">{application.academicInfo?.averageScore || 'N/A'}%</p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="financial" className="space-y-4 pt-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Monthly Household Income</Label>
                      <p className="mt-1">R{application.financialInfo?.monthlyIncome || 'N/A'}</p>
                    </div>
                    <div>
                      <Label>Number of Dependents</Label>
                      <p className="mt-1">{application.financialInfo?.dependents || 'N/A'}</p>
                    </div>
                    <div>
                      <Label>Other Funding</Label>
                      <p className="mt-1">{application.financialInfo?.otherFunding ? 'Yes' : 'No'}</p>
                    </div>
                  </div>
                  <div>
                    <Label>Motivation Statement</Label>
                    <p className="mt-2 p-4 bg-gray-50 rounded-lg">
                      {application.financialInfo?.motivation || 'N/A'}
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="documents" className="space-y-4 pt-4">
                  <div className="space-y-3">
                    {[
                      { key: 'registration', label: 'Proof of Registration' },
                      { key: 'idCopy', label: 'Certified ID Copy' },
                      { key: 'proofOfIncome', label: 'Proof of Income' },
                      { key: 'transcript', label: 'Academic Transcript' }
                    ].map((doc) => (
                      <div key={doc.key} className="flex items-center justify-between p-3 border rounded-lg">
                        <span>{doc.label}</span>
                        <Badge variant="secondary">
                          {application.documents?.[doc.key as keyof typeof application.documents] 
                            ? 'Uploaded' 
                            : 'Missing'
                          }
                        </Badge>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Internal Notes */}
          {user?.role === 'admin' && (
            <Card>
              <CardHeader>
                <CardTitle>Internal Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="notes">Add internal comments (visible only to admins)</Label>
                    <Textarea
                      id="notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add your review notes here..."
                      rows={4}
                      className="mt-2"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          {user?.role === 'admin' && application.status === 'pending' && (
            <Card>
              <CardHeader>
                <CardTitle>Review Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  <Button 
                    className="bg-green-600 hover:bg-green-700"
                    onClick={() => handleAction('approve')}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve Application
                  </Button>
                  <Button 
                    variant="destructive"
                    onClick={() => handleAction('reject')}
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject Application
                  </Button>
                  <Button variant="outline">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    Request More Information
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
