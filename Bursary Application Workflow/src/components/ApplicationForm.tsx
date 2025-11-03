import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { GraduationCap, Upload, CheckCircle2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { toast } from 'sonner@2.0.3';

interface ApplicationFormProps {
  onNavigate: (page: string) => void;
}

export function ApplicationForm({ onNavigate }: ApplicationFormProps) {
  const { currentApplication, updateApplication, submitApplication } = useApp();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    personalInfo: currentApplication.personalInfo || {
      fullName: '',
      idNumber: '',
      dateOfBirth: '',
      email: '',
      phone: '',
      address: ''
    },
    academicInfo: currentApplication.academicInfo || {
      institution: '',
      course: '',
      yearOfStudy: '',
      studentNumber: '',
      averageScore: ''
    },
    financialInfo: currentApplication.financialInfo || {
      monthlyIncome: '',
      dependents: '',
      otherFunding: false,
      motivation: ''
    },
    documents: currentApplication.documents || {}
  });

  const [showConfirmation, setShowConfirmation] = useState(false);

  const updateField = (section: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }));
  };

  const nextStep = () => {
    if (step < 5) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSubmit = () => {
    updateApplication(formData);
    submitApplication();
    setShowConfirmation(true);
  };

  const progressPercentage = (step / 5) * 100;

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full">
          <CardContent className="pt-6 text-center space-y-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-3xl text-gray-900">Application Submitted Successfully!</h2>
            <p className="text-gray-600">
              Your bursary application has been submitted successfully! You will receive updates via email and your AIMS dashboard.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => onNavigate('applicant-dashboard')} size="lg">
                Go to Dashboard
              </Button>
              <Button onClick={() => onNavigate('landing')} variant="outline" size="lg">
                Return to Home
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <GraduationCap className="w-10 h-10 text-blue-600" />
            <span className="text-2xl text-blue-900">AIMS</span>
          </div>
          <h1 className="text-3xl text-gray-900 mb-2">Bursary Application</h1>
          <p className="text-gray-600">Step {step} of 5</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <Progress value={progressPercentage} className="h-2" />
          <div className="flex justify-between mt-2 text-xs text-gray-600">
            <span>Personal</span>
            <span>Academic</span>
            <span>Financial</span>
            <span>Documents</span>
            <span>Review</span>
          </div>
        </div>

        {/* Step 1: Personal Information */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Step 1: Personal Information</CardTitle>
              <CardDescription>Please provide your personal details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  value={formData.personalInfo.fullName}
                  onChange={(e) => updateField('personalInfo', 'fullName', e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="idNumber">South African ID Number</Label>
                <Input
                  id="idNumber"
                  value={formData.personalInfo.idNumber}
                  onChange={(e) => updateField('personalInfo', 'idNumber', e.target.value)}
                  placeholder="9901015800083"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.personalInfo.dateOfBirth}
                  onChange={(e) => updateField('personalInfo', 'dateOfBirth', e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.personalInfo.email}
                  onChange={(e) => updateField('personalInfo', 'email', e.target.value)}
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.personalInfo.phone}
                  onChange={(e) => updateField('personalInfo', 'phone', e.target.value)}
                  placeholder="0721234567"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Physical Address</Label>
                <Textarea
                  id="address"
                  value={formData.personalInfo.address}
                  onChange={(e) => updateField('personalInfo', 'address', e.target.value)}
                  placeholder="Street address, city, postal code"
                  required
                />
              </div>
              <div className="flex gap-4 pt-4">
                <Button onClick={nextStep} className="flex-1">Next →</Button>
                <Button onClick={() => toast.success('Progress saved!')} variant="outline" className="flex-1">
                  Save & Continue Later
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Academic Information */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Step 2: Academic Details</CardTitle>
              <CardDescription>Tell us about your studies</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="institution">Institution Name</Label>
                <Input
                  id="institution"
                  value={formData.academicInfo.institution}
                  onChange={(e) => updateField('academicInfo', 'institution', e.target.value)}
                  placeholder="e.g., University of Cape Town"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="course">Course of Study</Label>
                <Input
                  id="course"
                  value={formData.academicInfo.course}
                  onChange={(e) => updateField('academicInfo', 'course', e.target.value)}
                  placeholder="e.g., Computer Science"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="yearOfStudy">Current Year of Study</Label>
                <Select
                  value={formData.academicInfo.yearOfStudy}
                  onValueChange={(value) => updateField('academicInfo', 'yearOfStudy', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Year 1</SelectItem>
                    <SelectItem value="2">Year 2</SelectItem>
                    <SelectItem value="3">Year 3</SelectItem>
                    <SelectItem value="4">Year 4</SelectItem>
                    <SelectItem value="5">Year 5+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="studentNumber">Student Number</Label>
                <Input
                  id="studentNumber"
                  value={formData.academicInfo.studentNumber}
                  onChange={(e) => updateField('academicInfo', 'studentNumber', e.target.value)}
                  placeholder="Your student number"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="averageScore">Average Academic Score (%)</Label>
                <Input
                  id="averageScore"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.academicInfo.averageScore}
                  onChange={(e) => updateField('academicInfo', 'averageScore', e.target.value)}
                  placeholder="e.g., 75"
                  required
                />
              </div>
              <div className="flex gap-4 pt-4">
                <Button onClick={prevStep} variant="outline" className="flex-1">← Back</Button>
                <Button onClick={nextStep} className="flex-1">Next →</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Financial Need */}
        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Step 3: Financial Details</CardTitle>
              <CardDescription>Help us understand your financial situation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="monthlyIncome">Monthly Household Income (R)</Label>
                <Input
                  id="monthlyIncome"
                  type="number"
                  value={formData.financialInfo.monthlyIncome}
                  onChange={(e) => updateField('financialInfo', 'monthlyIncome', e.target.value)}
                  placeholder="e.g., 8500"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dependents">Number of Dependents</Label>
                <Input
                  id="dependents"
                  type="number"
                  value={formData.financialInfo.dependents}
                  onChange={(e) => updateField('financialInfo', 'dependents', e.target.value)}
                  placeholder="e.g., 4"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="otherFunding">Are you currently receiving any other funding?</Label>
                <Select
                  value={formData.financialInfo.otherFunding.toString()}
                  onValueChange={(value) => updateField('financialInfo', 'otherFunding', value === 'true')}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="false">No</SelectItem>
                    <SelectItem value="true">Yes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="motivation">Motivation Statement (200 words max)</Label>
                <Textarea
                  id="motivation"
                  value={formData.financialInfo.motivation}
                  onChange={(e) => updateField('financialInfo', 'motivation', e.target.value)}
                  placeholder="Tell us why you deserve this bursary..."
                  rows={6}
                  required
                />
                <p className="text-xs text-gray-500">
                  {formData.financialInfo.motivation.split(' ').filter(w => w).length} / 200 words
                </p>
              </div>
              <div className="flex gap-4 pt-4">
                <Button onClick={prevStep} variant="outline" className="flex-1">← Back</Button>
                <Button onClick={nextStep} className="flex-1">Next →</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Document Upload */}
        {step === 4 && (
          <Card>
            <CardHeader>
              <CardTitle>Step 4: Upload Required Documents</CardTitle>
              <CardDescription>Please upload the following documents</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: 'registration', label: 'Proof of Registration (PDF/JPG)' },
                { id: 'idCopy', label: 'Certified ID Copy (PDF/JPG)' },
                { id: 'proofOfIncome', label: 'Proof of Income (PDF/JPG)' },
                { id: 'transcript', label: 'Academic Transcript (PDF/JPG)' }
              ].map((doc) => (
                <div key={doc.id} className="space-y-2">
                  <Label htmlFor={doc.id}>{doc.label}</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id={doc.id}
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          updateField('documents', doc.id, file);
                          toast.success(`${doc.label} uploaded!`);
                        }
                      }}
                      className="flex-1"
                    />
                    <Upload className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              ))}
              <div className="flex gap-4 pt-4">
                <Button onClick={prevStep} variant="outline" className="flex-1">← Back</Button>
                <Button onClick={nextStep} className="flex-1">Review Application →</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 5: Review & Submit */}
        {step === 5 && (
          <Card>
            <CardHeader>
              <CardTitle>Step 5: Review Your Application</CardTitle>
              <CardDescription>
                Please confirm that all details are correct before submission
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Personal Information</span>
                </div>
                <div className="pl-7 space-y-1 text-sm text-gray-600">
                  <p>{formData.personalInfo.fullName}</p>
                  <p>{formData.personalInfo.email}</p>
                  <p>{formData.personalInfo.phone}</p>
                </div>

                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Academic Details</span>
                </div>
                <div className="pl-7 space-y-1 text-sm text-gray-600">
                  <p>{formData.academicInfo.institution}</p>
                  <p>{formData.academicInfo.course} - Year {formData.academicInfo.yearOfStudy}</p>
                  <p>Average Score: {formData.academicInfo.averageScore}%</p>
                </div>

                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Financial Details</span>
                </div>
                <div className="pl-7 space-y-1 text-sm text-gray-600">
                  <p>Monthly Income: R{formData.financialInfo.monthlyIncome}</p>
                  <p>Dependents: {formData.financialInfo.dependents}</p>
                </div>

                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Documents Uploaded</span>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900">
                  Once submitted, you'll receive an acknowledgment email and can track your application status online.
                </p>
              </div>

              <div className="flex gap-4 pt-4">
                <Button onClick={prevStep} variant="outline" className="flex-1">← Edit Details</Button>
                <Button onClick={handleSubmit} className="flex-1 bg-green-600 hover:bg-green-700">
                  Submit Application
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
