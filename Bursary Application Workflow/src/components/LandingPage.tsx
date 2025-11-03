import { Button } from './ui/button';
import { GraduationCap, Shield, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-blue-600" />
            <span className="font-bold text-blue-900">AIMS</span>
          </div>
          <Button variant="ghost" onClick={() => onNavigate('login')}>
            Login
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl text-blue-900">
              ASSET Integrated Management System (AIMS)
            </h1>
            <p className="text-xl text-gray-600">
              Empowering education through digital transformation.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => onNavigate('application')}
              >
                Apply for Bursary
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => onNavigate('login')}
              >
                Login
              </Button>
              <Button 
                size="lg" 
                variant="ghost"
                onClick={() => onNavigate('about')}
              >
                Learn More
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1589395937658-0557e7d89fad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBzdHVkZW50cyUyMGxlYXJuaW5nfGVufDF8fHx8MTc2MTc3NzQ2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Students learning"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl text-gray-900 mb-12">
            Why Choose AIMS?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <GraduationCap className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl">Streamlined Applications</h3>
              <p className="text-gray-600">
                Easy-to-use digital application process that saves time and reduces paperwork.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl">Secure & Compliant</h3>
              <p className="text-gray-600">
                POPIA compliant system ensuring your data is protected and secure.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl">Real-time Tracking</h3>
              <p className="text-gray-600">
                Track your application status and receive updates in real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl mb-2">1,254</div>
              <div className="text-blue-100">Total Applications</div>
            </div>
            <div>
              <div className="text-4xl mb-2">785</div>
              <div className="text-blue-100">Students Funded</div>
            </div>
            <div>
              <div className="text-4xl mb-2">R12.5M</div>
              <div className="text-blue-100">Total Funding</div>
            </div>
            <div>
              <div className="text-4xl mb-2">87%</div>
              <div className="text-blue-100">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="container mx-auto px-4 text-center">
          <p>© 2025 ASSET | Powered by Tomorrow Engineering Technology (T@E²)</p>
        </div>
      </footer>
    </div>
  );
}
