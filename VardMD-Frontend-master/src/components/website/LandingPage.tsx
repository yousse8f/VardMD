import React from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  Heart,
  Shield,
  Activity,
  Clock,
  Users,
  Star,
  CheckCircle,
  ArrowRight,
  Stethoscope,
  Video,
  FileText,
  TrendingUp,
  Zap,
  Globe,
  Award,
  Play,
  Building,
  UserPlus,
  Settings
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { TelemedicineGuide } from './TelemedicineGuide';
import { FAQSection } from './FAQSection';

interface LandingPageProps {
  onGetStarted: () => void;
  onBookDemo: () => void;
  onViewPricing: () => void;
  onSignUp: () => void;
}

export function LandingPage({ onGetStarted, onBookDemo, onViewPricing, onSignUp }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-background to-lime-50/20 dark:from-blue-950/20 dark:via-background dark:to-lime-950/10" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800">
                  🚀 Unified Healthcare Platform
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                  Unified Telemedicine & EMR Platform for{' '}
                  <span className="text-primary">Modern Healthcare</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Lightweight telemedicine + full hospital EMR in one platform. 
                  Streamline consultations, manage patient records, and deliver exceptional care across Nigeria.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={onGetStarted}
                  className="bg-secondary hover:bg-secondary/80 text-white px-8 py-4 text-lg"
                >
                  Get Started
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  onClick={onBookDemo}
                  className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 text-lg"
                >
                  Book a Demo
                  <Play className="h-5 w-5 ml-2" />
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="flex items-center space-x-8 pt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">500+</div>
                  <div className="text-sm text-muted-foreground">Healthcare Providers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">50K+</div>
                  <div className="text-sm text-muted-foreground">Patient Consultations</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">99.9%</div>
                  <div className="text-sm text-muted-foreground">Uptime</div>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative">
              <div className="bg-card rounded-2xl shadow-2xl p-8 relative z-10">
                {/* Dashboard Preview */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-foreground">VardMD Dashboard</h3>
                    <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">Live</Badge>
                  </div>
                  
                  {/* Mock Dashboard Elements */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 dark:bg-blue-950/50 p-4 rounded-lg">
                      <Video className="h-8 w-8 text-blue-600 dark:text-blue-400 mb-2" />
                      <div className="text-sm font-medium text-foreground">Video Consults</div>
                      <div className="text-xs text-muted-foreground">12 active sessions</div>
                    </div>
                    <div className="bg-green-50 dark:bg-green-950/50 p-4 rounded-lg">
                      <FileText className="h-8 w-8 text-green-600 dark:text-green-400 mb-2" />
                      <div className="text-sm font-medium text-foreground">Patient Records</div>
                      <div className="text-xs text-muted-foreground">1,247 total</div>
                    </div>
                  </div>
                  
                  {/* Video Call Preview */}
                  <div className="bg-gray-900 dark:bg-gray-800 rounded-lg p-4 text-white relative overflow-hidden">
                    <div className="absolute top-2 right-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    </div>
                    <div className="text-sm mb-2">Dr. Adebayo - Cardiology</div>
                    <div className="text-xs text-gray-300">Consultation in progress...</div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <Stethoscope className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <Heart className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Everything You Need for Modern Healthcare
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive telemedicine, EMR, and compliance tools designed specifically for Nigerian healthcare providers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Telemedicine */}
            <Card className="border-2 border-blue-100 dark:border-blue-900 hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                  <Video className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-xl">Telemedicine</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Complete virtual care platform with video consultations, chat, and e-prescriptions.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    HD video consultations
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Secure messaging
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Digital prescriptions
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Appointment reminders
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* EMR/Hospital Ops */}
            <Card className="border-2 border-green-100 dark:border-green-900 hover:border-green-200 dark:hover:border-green-800 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="text-xl">EMR / Hospital Operations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Complete hospital management with wards, pharmacy, and nursing station integration.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Ward & bed management
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Nursing station
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Pharmacy integration
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Admissions/discharges
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Compliance */}
            <Card className="border-2 border-purple-100 dark:border-purple-900 hover:border-purple-200 dark:hover:border-purple-800 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="text-xl">Compliance & Governance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  NDPR compliant with comprehensive audit trails and insurance integration.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Role-based access control
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Comprehensive audit trails
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Billing & insurance
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Multi-tenant security
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Get Started in 3 Simple Steps
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Launch your healthcare practice or hospital on VardMD in minutes, not months.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="relative mb-8">
                <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto">
                  <Building className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  1
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Create Your Tenant</h3>
              <p className="text-muted-foreground">
                Set up your clinic, hospital, or telemedicine practice. Choose your configuration and get instant access.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="relative mb-8">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto">
                  <UserPlus className="h-10 w-10 text-green-600 dark:text-green-400" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                  2
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Add Staff & Patients</h3>
              <p className="text-muted-foreground">
                Invite healthcare providers, administrative staff, and onboard patients to your platform.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="relative mb-8">
                <div className="w-20 h-20 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto">
                  <Settings className="h-10 w-10 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  3
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Manage Everything</h3>
              <p className="text-muted-foreground">
                Handle consultations, patient records, billing, and compliance from one unified dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use Telemedicine Guide */}
      <TelemedicineGuide />

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Trusted by Healthcare Leaders Across Nigeria
            </h2>
            <p className="text-xl text-muted-foreground">
              See how VardMD is transforming healthcare delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <Card className="bg-card border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">
                  "VardMD has revolutionized our patient care delivery. The integrated telemedicine and EMR features have increased our efficiency by 40%."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mr-4">
                    <span className="text-blue-600 dark:text-blue-400 font-semibold">DA</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Dr. Adebayo Ogundimu</div>
                    <div className="text-sm text-muted-foreground">Chief Medical Officer, Lagos General Hospital</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 2 */}
            <Card className="bg-card border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">
                  "The compliance features and audit trails have made our regulatory reporting seamless. Highly recommended for any serious healthcare facility."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mr-4">
                    <span className="text-green-600 dark:text-green-400 font-semibold">FN</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Fatima Nasir</div>
                    <div className="text-sm text-muted-foreground">Hospital Administrator, Abuja Medical Centre</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 3 */}
            <Card className="bg-card border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">
                  "Our pharmacy operations are now fully integrated with prescriptions flowing seamlessly from consultations to dispensing. Game changer!"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mr-4">
                    <span className="text-purple-600 dark:text-purple-400 font-semibold">CO</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Chinedu Okwu</div>
                    <div className="text-sm text-muted-foreground">Chief Pharmacist, Port Harcourt Specialist Hospital</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Bottom CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary to-secondary dark:from-primary/90 dark:via-primary/80 dark:to-secondary/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Healthcare Practice?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join hundreds of healthcare providers already using VardMD to deliver exceptional patient care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={onSignUp}
                className="bg-secondary hover:bg-secondary/80 text-white px-8 py-4 text-lg"
              >
                Sign Up Today
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={onBookDemo}
                className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg"
              >
                Contact Sales
                <TrendingUp className="h-5 w-5 ml-2" />
              </Button>
            </div>

            <div className="mt-8 text-white/80">
              <p className="text-sm">
                🔒 NDPR Compliant • 🏥 Used by 500+ Healthcare Providers • ⚡ 99.9% Uptime
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}