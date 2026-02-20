import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Video, 
  Stethoscope, 
  Calendar, 
  Shield, 
  Users, 
  FileText, 
  Activity, 
  Heart, 
  Pill, 
  FlaskConical,
  BedDouble,
  ClipboardList,
  Zap,
  Globe,
  Lock,
  CheckCircle,
  Star,
  ArrowRight,
  Phone,
  Smartphone,
  Monitor,
  Database,
  Cloud,
  BarChart3,
  UserCheck,
  Building2,
  CreditCard,
  Headphones
} from "lucide-react";

export function TelemedicineEMRPage() {
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'professional' | 'enterprise'>('professional');

  const telemedicineFeatures = [
    {
      icon: Video,
      title: "HD Video Consultations",
      description: "Crystal clear video calls with encrypted end-to-end communication for secure patient consultations."
    },
    {
      icon: Phone,
      title: "Voice-Only Consultations", 
      description: "High-quality voice calls for patients with limited internet or privacy preferences."
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Optimized for Nigerian mobile networks with low-bandwidth adaptive streaming."
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "AI-powered scheduling system that considers Lagos traffic, provider availability, and patient preferences."
    },
    {
      icon: FileText,
      title: "Digital Prescriptions",
      description: "Electronic prescriptions integrated with Nigerian pharmacies and HMO providers like Hygeia and NHIS."
    },
    {
      icon: CreditCard,
      title: "Paystack Integration",
      description: "Seamless payments through Paystack supporting all Nigerian banks, cards, and mobile money."
    }
  ];

  const emrFeatures = [
    {
      icon: Database,
      title: "Complete Patient Records",
      description: "Comprehensive electronic health records with Nigerian medical standards compliance."
    },
    {
      icon: BedDouble,
      title: "Ward & Bed Management",
      description: "Real-time bed tracking, patient placement, and occupancy management for Nigerian hospitals."
    },
    {
      icon: Pill,
      title: "Pharmacy Integration",
      description: "Connected to major Nigerian pharmaceutical suppliers and local pharmacy chains."
    },
    {
      icon: FlaskConical,
      title: "Lab & Imaging",
      description: "Integration with diagnostic centers across Nigeria for seamless result management."
    },
    {
      icon: ClipboardList,
      title: "Nursing Workflows",
      description: "Digital nursing stations with medication rounds, vitals tracking, and shift handovers."
    },
    {
      icon: BarChart3,
      title: "Analytics & Reports",
      description: "Comprehensive reporting for FMOH compliance, insurance claims, and operational insights."
    }
  ];

  const pricingPlans = [
    {
      id: 'basic',
      name: 'Basic Care',
      price: '₦25,000',
      period: '/month',
      description: 'Perfect for small clinics and individual practitioners',
      features: [
        'Up to 50 patients',
        'Basic video consultations',
        'Simple appointment scheduling',
        'Basic patient records',
        'Mobile app access',
        'Email support',
        'NHIS integration',
        'Basic reporting'
      ],
      recommended: false
    },
    {
      id: 'professional',
      name: 'Professional Care',
      price: '₦75,000',
      period: '/month',
      description: 'Ideal for growing practices and small hospitals',
      features: [
        'Up to 500 patients',
        'HD video + voice consultations',
        'Advanced scheduling with SMS reminders',
        'Complete EMR system',
        'Ward & bed management',
        'Pharmacy integration',
        'Lab results management',
        'Multi-provider support',
        'HMO integrations (Hygeia, AXA Mansard)',
        'Priority phone support',
        'Advanced analytics',
        'Audit trails'
      ],
      recommended: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise Care',
      price: 'Custom',
      period: 'pricing',
      description: 'For large hospitals and healthcare networks',
      features: [
        'Unlimited patients',
        'Full telemedicine platform',
        'Multi-facility management',
        'Complete hospital EMR',
        'Advanced nursing workflows',
        'Pharmacy dispensing system',
        'Lab & imaging integration',
        'Financial management',
        'Custom integrations',
        'Dedicated account manager',
        'On-site training',
        '24/7 support',
        'Custom reporting',
        'API access',
        'White-label options'
      ],
      recommended: false
    }
  ];

  const complianceFeatures = [
    {
      title: "FMOH Compliance",
      description: "Fully compliant with Federal Ministry of Health regulations and Nigerian healthcare standards"
    },
    {
      title: "Data Protection",
      description: "GDPR-compliant data handling with Nigerian data residency requirements"
    },
    {
      title: "Medical Licensing",
      description: "Integration with MDCN (Medical and Dental Council of Nigeria) licensing verification"
    },
    {
      title: "Insurance Integration",
      description: "Pre-integrated with major Nigerian HMOs and NHIS for seamless claims processing"
    }
  ];

  const successMetrics = [
    { metric: "99.9%", label: "Uptime Guarantee" },
    { metric: "2.5s", label: "Average Connection Time" },
    { metric: "500+", label: "Healthcare Providers" },
    { metric: "50,000+", label: "Patients Served" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-primary/5 to-blue-500/5">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-6" variant="secondary">
            🇳🇬 Built for Nigerian Healthcare
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Complete Telemedicine & EMR Solution
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Transform healthcare delivery in Nigeria with our integrated telemedicine platform and comprehensive EMR system. 
            Designed specifically for Nigerian healthcare providers, patients, and regulatory requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {successMetrics.map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">{item.metric}</div>
                <div className="text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Overview */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Two Powerful Platforms, One Integrated Solution</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our comprehensive healthcare technology stack covers everything from virtual consultations to complete hospital management.
            </p>
          </div>

          <Tabs value="telemedicine" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-12">
              <TabsTrigger value="telemedicine" className="text-lg py-3">
                <Video className="h-5 w-5 mr-2" />
                Telemedicine Platform
              </TabsTrigger>
              <TabsTrigger value="emr" className="text-lg py-3">
                <FileText className="h-5 w-5 mr-2" />
                EMR System
              </TabsTrigger>
            </TabsList>

            <TabsContent value="telemedicine">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {telemedicineFeatures.map((feature, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <feature.icon className="h-12 w-12 text-primary mb-4" />
                      <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="emr">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {emrFeatures.map((feature, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <feature.icon className="h-12 w-12 text-primary mb-4" />
                      <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Choose Your Healthcare Technology Plan</h2>
            <p className="text-xl text-muted-foreground">
              Transparent pricing designed for Nigerian healthcare providers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan) => (
              <Card 
                key={plan.id} 
                className={`relative hover:shadow-xl transition-all ${
                  plan.recommended ? 'ring-2 ring-primary shadow-lg scale-105' : ''
                }`}
              >
                {plan.recommended && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-primary">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <CardDescription className="mt-2">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full mt-8" 
                    variant={plan.recommended ? "default" : "outline"}
                    size="lg"
                  >
                    {plan.id === 'enterprise' ? 'Contact Sales' : 'Get Started'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance & Security */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Built for Nigerian Healthcare Compliance</h2>
            <p className="text-xl text-muted-foreground">
              Meeting all regulatory requirements while ensuring the highest security standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {complianceFeatures.map((feature, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-start space-x-4">
                  <Shield className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Nigerian Healthcare Integration */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Seamlessly Integrated with Nigerian Healthcare</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Building2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">HMO Integration</h3>
                    <p className="text-muted-foreground">Pre-connected to Hygeia, AXA Mansard, AIICO, Reliance HMO, and other major providers</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CreditCard className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Payment Integration</h3>
                    <p className="text-muted-foreground">Paystack integration supporting all Nigerian banks, USSD, and mobile money</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Globe className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Local Infrastructure</h3>
                    <p className="text-muted-foreground">Optimized for Nigerian internet speeds with data centers in Lagos and Abuja</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Headphones className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Local Support</h3>
                    <p className="text-muted-foreground">Nigerian-based support team available in English, Hausa, Yoruba, and Igbo</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-blue-500/10 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6 text-center">Ready to Transform Your Practice?</h3>
              <div className="space-y-4">
                <Button className="w-full" size="lg">
                  Start 30-Day Free Trial
                </Button>
                <Button variant="outline" className="w-full" size="lg">
                  Schedule Demo Call
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                  No credit card required • Setup in under 10 minutes • Cancel anytime
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to know about our telemedicine and EMR platform
            </p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Is the platform compliant with Nigerian healthcare regulations?</h3>
                <p className="text-muted-foreground">
                  Yes, our platform is fully compliant with FMOH regulations, MDCN requirements, and Nigerian data protection laws. 
                  We maintain all necessary certifications and undergo regular compliance audits.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">How does the HMO integration work?</h3>
                <p className="text-muted-foreground">
                  We're pre-integrated with major HMOs like Hygeia, AXA Mansard, and NHIS. Patients can verify coverage, 
                  submit claims automatically, and providers receive real-time authorization confirmations.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">What about internet connectivity issues?</h3>
                <p className="text-muted-foreground">
                  Our platform is optimized for Nigerian internet conditions with adaptive streaming, offline capabilities, 
                  and SMS backup notifications. It works reliably even on 2G/3G networks.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Can I integrate with my existing systems?</h3>
                <p className="text-muted-foreground">
                  Yes, we offer API integrations and can connect with most existing hospital management systems, 
                  laboratory equipment, and pharmacy systems commonly used in Nigeria.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}