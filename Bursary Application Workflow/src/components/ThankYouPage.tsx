import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { CheckCircle2, GraduationCap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ThankYouPageProps {
  onNavigate: (page: string) => void;
}

export function ThankYouPage({ onNavigate }: ThankYouPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <Card className="overflow-hidden">
          {/* Hero Image */}
          <div className="relative h-64 bg-gradient-to-r from-blue-600 to-purple-600">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white space-y-4">
                <CheckCircle2 className="w-20 h-20 mx-auto" />
                <h1 className="text-4xl">Thank You for Exploring AIMS</h1>
              </div>
            </div>
          </div>

          <CardContent className="p-8 space-y-6">
            {/* Main Content */}
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-2 mb-4">
                <GraduationCap className="w-10 h-10 text-blue-600" />
                <span className="text-2xl text-blue-900">AIMS</span>
              </div>
              
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                <strong>AIMS</strong> — the ASSET Integrated Management System — streamlines 
                bursary management, donor engagement, and analytics in one unified platform.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 py-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-medium">Streamlined Process</h3>
                <p className="text-sm text-gray-600">
                  From application to approval in one seamless flow
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-medium">Real-time Analytics</h3>
                <p className="text-sm text-gray-600">
                  Data-driven insights for better decision making
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-medium">POPIA Compliant</h3>
                <p className="text-sm text-gray-600">
                  Secure and compliant with South African regulations
                </p>
              </div>
            </div>

            {/* Impact Numbers */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
              <h3 className="text-center mb-6">Our Impact</h3>
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-3xl text-blue-600 mb-1">1,254</div>
                  <div className="text-sm text-gray-600">Applications</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl text-purple-600 mb-1">785</div>
                  <div className="text-sm text-gray-600">Approved</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl text-green-600 mb-1">87%</div>
                  <div className="text-sm text-gray-600">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl text-orange-600 mb-1">R12.5M</div>
                  <div className="text-sm text-gray-600">Funding</div>
                </div>
              </div>
            </div>

            {/* Credits */}
            <div className="text-center space-y-4 py-6">
              <div className="p-6 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">
                  Designed and prototyped in Figma by
                </p>
                <p className="font-medium text-lg text-gray-900">
                  Tomorrow Engineering Technology (T@E²)
                </p>
              </div>

              <div className="aspect-video w-full max-w-2xl mx-auto rounded-lg overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1521656958087-ed26dfcf5a30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwc3VjY2Vzc3xlbnwxfHx8fDE3NjE4MDk3NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Graduation success"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* CTA */}
            <div className="text-center space-y-4">
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => onNavigate('landing')}
              >
                Return to Home
              </Button>
              <p className="text-sm text-gray-600">
                Ready to transform education? Get started with AIMS today.
              </p>
            </div>

            {/* Footer */}
            <div className="text-center pt-6 border-t">
              <p className="text-sm text-gray-600">
                © 2025 ASSET | Powered by Tomorrow Engineering Technology (T@E²)
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
