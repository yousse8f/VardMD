import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { 
  CheckCircle,
  X,
  Star,
  Heart,
  Video,
  FileText,
  Shield,
  Crown,
  Zap,
  Phone,
  Mail,
  ArrowRight,
  Users
} from 'lucide-react';

interface PricingPageProps {
  onGetStarted: () => void;
  onBookDemo: () => void;
}

export function PricingPage({ onGetStarted, onBookDemo }: PricingPageProps) {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      id: 'patient-free',
      name: 'Patient Access',
      category: 'For Patients',
      price: { monthly: 0, annual: 0 },
      description: 'Basic telemedicine access for patients',
      features: [
        'Basic telemedicine booking',
        'Video consultations',
        'Chat with providers',
        'Basic health records',
        'Appointment reminders'
      ],
      limitations: [
        'Limited consultation history',
        'No advanced reports',
        'Basic support only'
      ],
      popular: false,
      cta: 'Get Started Free'
    },
    {
      id: 'patient-premium',
      name: 'Patient Premium',
      category: 'For Patients',
      price: { monthly: 2000, annual: 20000 },
      description: 'Enhanced patient experience with full features',
      features: [
        'Everything in Free',
        'Complete consultation history',
        'Health reports & analytics',
        'Follow-up scheduling',
        'Priority support',
        'Family member accounts'
      ],
      limitations: [],
      popular: false,
      cta: 'Upgrade to Premium'
    },
    {
      id: 'telemed-basic',
      name: 'Telemedicine Basic',
      category: 'For Clinics & Doctors',
      price: { monthly: 15000, annual: 150000 },
      description: 'Essential telemedicine tools for healthcare providers',
      features: [
        'HD video consultations',
        'Digital prescriptions',
        'Secure chat',
        'Basic patient records',
        'Appointment scheduling',
        'Email support'
      ],
      limitations: [
        'Single provider only',
        'Basic reporting',
        'Standard support'
      ],
      popular: false,
      cta: 'Start Free Trial'
    },
    {
      id: 'telemed-pro',
      name: 'Telemedicine Pro',
      category: 'For Clinics & Doctors',
      price: { monthly: 35000, annual: 350000 },
      description: 'Advanced telemedicine with multi-provider support',
      features: [
        'Everything in Basic',
        'Multi-provider support',
        'Lab order management',
        'Session recordings',
        'Advanced analytics',
        'Priority support',
        'Custom branding'
      ],
      limitations: [],
      popular: true,
      cta: 'Start Free Trial'
    },
    {
      id: 'emr-basic',
      name: 'EMR Basic',
      category: 'For Hospitals',
      price: { monthly: 50000, annual: 500000 },
      description: 'Essential hospital management system',
      features: [
        'Patient records management',
        'Billing & invoicing',
        'Basic encounters',
        'Prescription management',
        'Basic reporting',
        'Email support'
      ],
      limitations: [
        'Limited to 50 beds',
        'Basic ward management',
        'Standard reporting'
      ],
      popular: false,
      cta: 'Contact Sales'
    },
    {
      id: 'emr-enterprise',
      name: 'EMR Enterprise',
      category: 'For Hospitals',
      price: { monthly: 150000, annual: 1500000 },
      description: 'Complete hospital operations suite',
      features: [
        'Everything in Basic',
        'Unlimited beds & wards',
        'Advanced nursing station',
        'Pharmacy integration',
        'Advanced compliance tools',
        'Dedicated support',
        'Custom integrations'
      ],
      limitations: [],
      popular: true,
      cta: 'Contact Sales'
    }
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(price);
  };

  const getDiscountedPrice = (plan: any) => {
    const price = isAnnual ? plan.price.annual : plan.price.monthly;
    return price;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="secondary" className="mb-6 bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            💳 Transparent Pricing
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Choose Your Healthcare Plan
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Flexible subscription options for patients, healthcare providers, and hospitals. 
            Start free and scale as you grow.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-12">
            <span className={`text-lg ${!isAnnual ? 'text-foreground font-semibold' : 'text-muted-foreground'}`}>
              Monthly
            </span>
            <Switch
              checked={isAnnual}
              onCheckedChange={setIsAnnual}
              className="data-[state=checked]:bg-primary"
            />
            <span className={`text-lg ${isAnnual ? 'text-gray-900 font-semibold' : 'text-gray-600'}`}>
              Annual
            </span>
            {isAnnual && (
              <Badge className="bg-green-100 text-green-700 ml-2">
                Save 17%
              </Badge>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Patient Plans */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Patient Plans</h2>
              <p className="text-lg text-gray-600">Access quality healthcare from anywhere in Nigeria</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {plans.filter(plan => plan.category === 'For Patients').map((plan) => (
                <Card key={plan.id} className={`relative ${plan.popular ? 'border-2 border-primary shadow-lg' : 'border border-gray-200'}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-primary text-white">Most Popular</Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center pb-4">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Heart className="h-6 w-6 text-red-600" />
                    </div>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="text-sm text-gray-600 mb-4">{plan.category}</div>
                    <div className="text-4xl font-bold text-gray-900">
                      {plan.price.monthly === 0 ? 'Free' : formatPrice(getDiscountedPrice(plan))}
                      {plan.price.monthly > 0 && (
                        <span className="text-lg font-normal text-gray-600">
                          /{isAnnual ? 'year' : 'month'}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 mt-2">{plan.description}</p>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="space-y-4 mb-8">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">What's included:</h4>
                        <ul className="space-y-2">
                          {plan.features.map((feature, index) => (
                            <li key={index} className="flex items-center text-sm text-gray-600">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {plan.limitations.length > 0 && (
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">Limitations:</h4>
                          <ul className="space-y-2">
                            {plan.limitations.map((limitation, index) => (
                              <li key={index} className="flex items-center text-sm text-gray-500">
                                <X className="h-4 w-4 text-gray-400 mr-3 flex-shrink-0" />
                                {limitation}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <Button 
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                      onClick={onGetStarted}
                    >
                      {plan.cta}
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Provider Plans */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Healthcare Provider Plans</h2>
              <p className="text-lg text-gray-600">Professional telemedicine solutions for doctors and clinics</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {plans.filter(plan => plan.category === 'For Clinics & Doctors').map((plan) => (
                <Card key={plan.id} className={`relative ${plan.popular ? 'border-2 border-primary shadow-lg' : 'border border-gray-200'}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-primary text-white">
                        <Star className="h-3 w-3 mr-1" />
                        Recommended
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center pb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Video className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="text-sm text-gray-600 mb-4">{plan.category}</div>
                    <div className="text-4xl font-bold text-gray-900">
                      {formatPrice(getDiscountedPrice(plan))}
                      <span className="text-lg font-normal text-gray-600">
                        /{isAnnual ? 'year' : 'month'}
                      </span>
                    </div>
                    <p className="text-gray-600 mt-2">{plan.description}</p>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="space-y-4 mb-8">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">Features included:</h4>
                        <ul className="space-y-2">
                          {plan.features.map((feature, index) => (
                            <li key={index} className="flex items-center text-sm text-gray-600">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {plan.limitations.length > 0 && (
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">Limitations:</h4>
                          <ul className="space-y-2">
                            {plan.limitations.map((limitation, index) => (
                              <li key={index} className="flex items-center text-sm text-gray-500">
                                <X className="h-4 w-4 text-gray-400 mr-3 flex-shrink-0" />
                                {limitation}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <Button 
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                      onClick={onGetStarted}
                    >
                      {plan.cta}
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Hospital Plans */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Hospital & EMR Plans</h2>
              <p className="text-lg text-gray-600">Complete hospital management systems for healthcare facilities</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {plans.filter(plan => plan.category === 'For Hospitals').map((plan) => (
                <Card key={plan.id} className={`relative ${plan.popular ? 'border-2 border-primary shadow-lg' : 'border border-gray-200'}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-primary text-white">
                        <Crown className="h-3 w-3 mr-1" />
                        Enterprise
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center pb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <FileText className="h-6 w-6 text-green-600" />
                    </div>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="text-sm text-gray-600 mb-4">{plan.category}</div>
                    <div className="text-4xl font-bold text-gray-900">
                      {formatPrice(getDiscountedPrice(plan))}
                      <span className="text-lg font-normal text-gray-600">
                        /{isAnnual ? 'year' : 'month'}
                      </span>
                    </div>
                    <p className="text-gray-600 mt-2">{plan.description}</p>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="space-y-4 mb-8">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">Enterprise features:</h4>
                        <ul className="space-y-2">
                          {plan.features.map((feature, index) => (
                            <li key={index} className="flex items-center text-sm text-gray-600">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {plan.limitations.length > 0 && (
                        <div>
                          <h4 className="font-medium text-gray-900 mb-3">Limitations:</h4>
                          <ul className="space-y-2">
                            {plan.limitations.map((limitation, index) => (
                              <li key={index} className="flex items-center text-sm text-gray-500">
                                <X className="h-4 w-4 text-gray-400 mr-3 flex-shrink-0" />
                                {limitation}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <Button 
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                      onClick={onBookDemo}
                    >
                      {plan.cta}
                      <Phone className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Feature Comparison Table */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Feature Comparison</h2>
              <p className="text-gray-600">Compare features across all plans</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-lg shadow">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold text-gray-900">Feature</th>
                    <th className="px-4 py-4 text-center font-semibold text-gray-700">Patient</th>
                    <th className="px-4 py-4 text-center font-semibold text-gray-700">Telemed Basic</th>
                    <th className="px-4 py-4 text-center font-semibold text-gray-700">Telemed Pro</th>
                    <th className="px-4 py-4 text-center font-semibold text-gray-700">EMR Basic</th>
                    <th className="px-4 py-4 text-center font-semibold text-gray-700">EMR Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900">Video Consultations</td>
                    <td className="px-4 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-4 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-4 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-4 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-4 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">Lab Orders</td>
                    <td className="px-4 py-4 text-center">-</td>
                    <td className="px-4 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-4 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-4 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-4 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900">Wards & Beds</td>
                    <td className="px-4 py-4 text-center">-</td>
                    <td className="px-4 py-4 text-center">-</td>
                    <td className="px-4 py-4 text-center">-</td>
                    <td className="px-4 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-4 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">Compliance Tools</td>
                    <td className="px-4 py-4 text-center">-</td>
                    <td className="px-4 py-4 text-center">Limited</td>
                    <td className="px-4 py-4 text-center">Full</td>
                    <td className="px-4 py-4 text-center">Full</td>
                    <td className="px-4 py-4 text-center">Full</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Start your free trial today or speak with our sales team to find the perfect plan for your healthcare organization.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={onGetStarted}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg"
            >
              🟢 Start Free Trial
              <Zap className="h-5 w-5 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={onBookDemo}
              className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg"
            >
              🟠 Talk to Sales
              <Users className="h-5 w-5 ml-2" />
            </Button>
          </div>

          <div className="mt-8 text-blue-100">
            <p className="text-sm">
              📞 +234 800 VARDMD • ✉️ sales@vardmd.com • 🔒 30-day money-back guarantee
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}