import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ArrowLeft, BookOpen, Download, HelpCircle, PlayCircle, Video } from 'lucide-react';

interface TrainingHubProps {
  onNavigate: (page: string) => void;
}

export function TrainingHub({ onNavigate }: TrainingHubProps) {
  const tutorials = [
    { id: 1, title: 'Getting Started with AIMS', duration: '12 min', type: 'video' },
    { id: 2, title: 'Application Review Process', duration: '18 min', type: 'video' },
    { id: 3, title: 'Managing Donor Relations', duration: '15 min', type: 'video' },
    { id: 4, title: 'Analytics Dashboard Guide', duration: '10 min', type: 'video' }
  ];

  const modules = {
    beginner: [
      'Introduction to AIMS',
      'Navigating the Dashboard',
      'Basic Application Management',
      'Understanding Reports'
    ],
    intermediate: [
      'Advanced Search & Filtering',
      'Batch Processing Applications',
      'Custom Report Generation',
      'Donor Communication Tools'
    ],
    advanced: [
      'System Integration',
      'API Usage & Automation',
      'Advanced Analytics',
      'Security & Compliance'
    ]
  };

  const faqs = [
    {
      question: 'How do I reset my password?',
      answer: 'Click on "Forgot Password" on the login page and follow the email instructions.'
    },
    {
      question: 'How long does application review take?',
      answer: 'Average processing time is 14 days from submission to final decision.'
    },
    {
      question: 'Can I edit an application after submission?',
      answer: 'Applications can be edited within 24 hours of submission. Contact support for later changes.'
    },
    {
      question: 'How do I export reports?',
      answer: 'Navigate to Analytics Dashboard and click the "Export Report" button in the top right.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => onNavigate('admin-dashboard')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-xl text-gray-900">Staff Training & Support Center</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Quick Start Tutorials */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PlayCircle className="w-5 h-5" />
                Quick Start Tutorials
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {tutorials.map((tutorial) => (
                  <div key={tutorial.id} className="flex items-center gap-4 p-4 border rounded-lg hover:border-blue-600 transition-colors cursor-pointer">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Video className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">{tutorial.title}</h3>
                      <p className="text-sm text-gray-600">{tutorial.duration}</p>
                    </div>
                    <Button size="sm" variant="ghost">
                      <PlayCircle className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex gap-4">
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download All Guides (PDF)
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Digital Skills Modules */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Digital Skills Modules
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="beginner">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="beginner">Beginner</TabsTrigger>
                  <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
                  <TabsTrigger value="advanced">Advanced</TabsTrigger>
                </TabsList>

                <TabsContent value="beginner" className="space-y-3 pt-4">
                  {modules.beginner.map((module, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary">{index + 1}</Badge>
                        <span>{module}</span>
                      </div>
                      <Button size="sm" variant="outline">Start</Button>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="intermediate" className="space-y-3 pt-4">
                  {modules.intermediate.map((module, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary">{index + 1}</Badge>
                        <span>{module}</span>
                      </div>
                      <Button size="sm" variant="outline">Start</Button>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="advanced" className="space-y-3 pt-4">
                  {modules.advanced.map((module, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary">{index + 1}</Badge>
                        <span>{module}</span>
                      </div>
                      <Button size="sm" variant="outline">Start</Button>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Helpdesk */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5" />
                Helpdesk
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-6 border rounded-lg text-center space-y-3">
                  <HelpCircle className="w-12 h-12 text-blue-600 mx-auto" />
                  <h3 className="font-medium">Submit a Ticket</h3>
                  <p className="text-sm text-gray-600">
                    Need help? Submit a support ticket and our team will assist you.
                  </p>
                  <Button>Submit Ticket</Button>
                </div>
                <div className="p-6 border rounded-lg text-center space-y-3">
                  <Video className="w-12 h-12 text-purple-600 mx-auto" />
                  <h3 className="font-medium">Contact Support</h3>
                  <p className="text-sm text-gray-600">
                    Speak directly with our support team for urgent issues.
                  </p>
                  <Button variant="outline">Contact Us</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* FAQ */}
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b pb-4 last:border-b-0">
                    <h3 className="font-medium mb-2">{faq.question}</h3>
                    <p className="text-sm text-gray-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center py-6 text-sm text-gray-600">
            Training content provided by Tomorrow Engineering Technology (T@E²)
          </div>
        </div>
      </main>
    </div>
  );
}
