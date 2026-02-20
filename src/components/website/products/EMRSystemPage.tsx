import { ArrowLeft, FileText, Users, BarChart3, Shield, Database, Clock } from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";

interface EMRSystemPageProps {
  onBack: () => void;
}

export function EMRSystemPage({ onBack }: EMRSystemPageProps) {
  const modules = [
    {
      icon: FileText,
      title: "Patient Records Management",
      description: "Comprehensive digital records with Nigerian healthcare templates and forms",
      features: ["Digital health cards", "Medical history tracking", "Document scanning", "Multi-language support"]
    },
    {
      icon: Users,
      title: "Provider Management",
      description: "Multi-disciplinary team coordination with role-based access controls",
      features: ["Doctor schedules", "Nurse station integration", "Specialist referrals", "Team messaging"]
    },
    {
      icon: BarChart3,
      title: "Clinical Analytics",
      description: "Advanced reporting for Nigerian healthcare compliance and quality metrics",
      features: ["NHIS reporting", "Disease surveillance", "Quality indicators", "Custom dashboards"]
    },
    {
      icon: Database,
      title: "Inventory Management",
      description: "Track medications, supplies, and equipment with automated reordering",
      features: ["Drug inventory", "Equipment tracking", "Supply chain alerts", "Vendor management"]
    }
  ];

  const compliance = [
    "Nigerian Healthcare Quality Framework",
    "NHIS Electronic Claims Processing",
    "Medical and Dental Council regulations",
    "Data Protection Regulation (NDPR)",
    "FDA Nigeria pharmaceutical tracking",
    "International Classification of Diseases (ICD-10)"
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
            <div className="flex justify-center mb-4">
              <Badge variant="secondary" className="text-sm px-3 py-1">
                Nigerian Healthcare Certified
              </Badge>
            </div>
            <h1 className="mb-6 text-blue-600">
              Electronic Medical Records System
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Complete EMR solution designed for Nigerian hospitals, clinics, and healthcare facilities 
              with full regulatory compliance and local language support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                Request Demo
              </Button>
              <Button size="lg" variant="outline">
                View Pricing
              </Button>
            </div>
          </div>

          {/* Key Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">1000+</div>
                <div className="text-sm text-muted-foreground">Healthcare Facilities</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-green-600 mb-2">5M+</div>
                <div className="text-sm text-muted-foreground">Patient Records</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-purple-600 mb-2">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime Guarantee</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
                <div className="text-sm text-muted-foreground">Local Support</div>
              </CardContent>
            </Card>
          </div>

          {/* Core Modules */}
          <div className="mb-16">
            <h2 className="mb-8 text-center">Core EMR Modules</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {modules.map((module, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                        <module.icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{module.title}</CardTitle>
                      </div>
                    </div>
                    <CardDescription className="text-base mt-3">
                      {module.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {module.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="h-1.5 w-1.5 bg-blue-600 rounded-full"></div>
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Compliance Section */}
          <div className="mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="mb-6">Regulatory Compliance</h2>
                <p className="text-muted-foreground mb-6">
                  Our EMR system is built to meet all Nigerian healthcare regulatory requirements 
                  and international standards for medical data management.
                </p>
                <div className="space-y-3">
                  {compliance.map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Shield className="h-4 w-4 text-green-600 flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 p-8 rounded-xl">
                <h3 className="mb-6">Implementation Timeline</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="h-8 w-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">1</div>
                    </div>
                    <div>
                      <h4 className="font-medium">System Setup</h4>
                      <p className="text-sm text-muted-foreground">Initial configuration and data migration (2-4 weeks)</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="h-8 w-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">2</div>
                    </div>
                    <div>
                      <h4 className="font-medium">Staff Training</h4>
                      <p className="text-sm text-muted-foreground">Comprehensive training program (1-2 weeks)</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="h-8 w-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">3</div>
                    </div>
                    <div>
                      <h4 className="font-medium">Go Live</h4>
                      <p className="text-sm text-muted-foreground">Full deployment with ongoing support</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Integration Features */}
          <Card className="mb-16">
            <CardHeader>
              <CardTitle>System Integrations</CardTitle>
              <CardDescription>
                Seamlessly connect with existing healthcare infrastructure
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h4 className="mb-3 flex items-center">
                    <Clock className="h-4 w-4 mr-2 text-blue-600" />
                    Real-time Integration
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Laboratory information systems (LIS)</li>
                    <li>• Radiology information systems (RIS)</li>
                    <li>• Pharmacy management systems</li>
                    <li>• Hospital information systems (HIS)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-3 flex items-center">
                    <Database className="h-4 w-4 mr-2 text-green-600" />
                    Data Exchange
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• HL7 FHIR standard compliance</li>
                    <li>• Nigerian health information exchange</li>
                    <li>• Insurance provider connections</li>
                    <li>• Government reporting systems</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-3 flex items-center">
                    <Shield className="h-4 w-4 mr-2 text-purple-600" />
                    Security Features
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• End-to-end encryption</li>
                    <li>• Role-based access control</li>
                    <li>• Audit trail logging</li>
                    <li>• Secure cloud hosting in Nigeria</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white p-12 rounded-xl">
            <h2 className="mb-4 text-white">Transform Your Healthcare Practice</h2>
            <p className="text-xl mb-8 text-blue-100">
              Join leading Nigerian hospitals using our EMR system to improve patient care
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Schedule Consultation
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-600">
                Download Brochure
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}