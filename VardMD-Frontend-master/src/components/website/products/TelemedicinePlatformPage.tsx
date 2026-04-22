import { ArrowLeft, Video, MessageCircle, Calendar, Users, Shield, Clock, CheckCircle } from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";

interface TelemedicinePlatformPageProps {
  onBack: () => void;
}

export function TelemedicinePlatformPage({ onBack }: TelemedicinePlatformPageProps) {
  const features = [
    {
      icon: Video,
      title: "HD Video Consultations",
      description: "Crystal-clear video calls with Nigerian patients across all network conditions"
    },
    {
      icon: MessageCircle,
      title: "Secure Chat & Messaging",
      description: "HIPAA-compliant messaging with file sharing and prescription delivery"
    },
    {
      icon: Calendar,
      title: "Intelligent Scheduling",
      description: "Automated booking system with Nigerian timezone support and SMS reminders"
    },
    {
      icon: Users,
      title: "Multi-Provider Network",
      description: "Connect with specialists across Lagos, Abuja, Port Harcourt, and other major cities"
    },
    {
      icon: Shield,
      title: "Data Security",
      description: "Bank-grade encryption with full compliance to Nigerian data protection laws"
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Round-the-clock access to healthcare with emergency consultation features"
    }
  ];

  const benefits = [
    "Reduce patient travel costs by up to 80%",
    "Increase consultation capacity by 300%",
    "Serve rural communities across Nigeria",
    "Support for English, Yoruba, Hausa, and Igbo languages",
    "Integration with Nigerian HMO providers",
    "Mobile-first design for smartphone consultations"
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button 
          onClick={onBack}
          variant="ghost" 
          className="mb-6 hover:bg-accent"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Button>

        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="mb-6 text-green-600">
              Telemedicine Platform
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Connect Nigerian patients with healthcare providers through our comprehensive telemedicine 
              platform designed specifically for Africa's largest healthcare market.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline">
                Schedule Demo
              </Button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mb-16">
            <h2 className="mb-8 text-center">Core Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                        <feature.icon className="h-6 w-6 text-green-600" />
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Benefits Section */}
          <div className="mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="mb-6">Platform Benefits</h2>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <p className="text-muted-foreground">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 p-8 rounded-xl">
                <h3 className="mb-4">Nigerian Healthcare Statistics</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-2xl font-bold text-green-600">200M+</p>
                    <p className="text-sm text-muted-foreground">People served across Nigeria</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-600">85%</p>
                    <p className="text-sm text-muted-foreground">Reduction in travel time</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-purple-600">₦50B</p>
                    <p className="text-sm text-muted-foreground">Healthcare cost savings annually</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Specifications */}
          <Card className="mb-16">
            <CardHeader>
              <CardTitle>Technical Specifications</CardTitle>
              <CardDescription>
                Built for Nigerian infrastructure and healthcare requirements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div>
                  <h4 className="mb-3">Platform Support</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• iOS and Android mobile apps</li>
                    <li>• Web-based dashboard</li>
                    <li>• WhatsApp Business integration</li>
                    <li>• SMS appointment reminders</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-3">Network Optimization</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Low-bandwidth video compression</li>
                    <li>• 2G/3G network compatibility</li>
                    <li>• Offline consultation notes</li>
                    <li>• Data usage optimization</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-3">Integration</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Nigerian HMO systems</li>
                    <li>• Paystack payment gateway</li>
                    <li>• Hospital EMR systems</li>
                    <li>• Pharmacy networks</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-green-600 to-blue-600 text-white p-12 rounded-xl">
            <h2 className="mb-4 text-white">Ready to Transform Healthcare Delivery?</h2>
            <p className="text-xl mb-8 text-green-100">
              Join over 500+ Nigerian healthcare providers already using our platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Get Started Today
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-green-600">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}