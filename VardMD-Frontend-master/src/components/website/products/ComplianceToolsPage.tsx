import { ArrowLeft, Shield, FileCheck, AlertTriangle, BarChart3, Users, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";

interface ComplianceToolsPageProps {
  onBack: () => void;
}

export function ComplianceToolsPage({ onBack }: ComplianceToolsPageProps) {
  const complianceAreas = [
    {
      icon: Shield,
      title: "NHIS Compliance",
      description: "Automated National Health Insurance Scheme reporting and claim processing",
      coverage: 95,
      features: ["Automated claim submissions", "Real-time eligibility verification", "Payment reconciliation", "Audit trail maintenance"]
    },
    {
      icon: FileCheck,
      title: "MDCN Regulations",
      description: "Medical and Dental Council of Nigeria regulatory compliance monitoring",
      coverage: 90,
      features: ["License verification", "Continuing education tracking", "Professional standards monitoring", "Disciplinary compliance"]
    },
    {
      icon: AlertTriangle,
      title: "Patient Safety",
      description: "Comprehensive patient safety incident reporting and management system",
      coverage: 88,
      features: ["Incident reporting", "Root cause analysis", "Safety alerts", "Quality improvement tracking"]
    },
    {
      icon: BarChart3,
      title: "Quality Metrics",
      description: "Healthcare quality indicators and performance measurement tools",
      coverage: 92,
      features: ["Clinical quality metrics", "Patient satisfaction scores", "Outcome measurements", "Benchmark comparisons"]
    }
  ];

  const regulations = [
    {
      name: "National Health Insurance Scheme (NHIS)",
      status: "Fully Compliant",
      lastUpdate: "December 2024",
      coverage: "100%"
    },
    {
      name: "Nigeria Data Protection Regulation (NDPR)",
      status: "Fully Compliant",
      lastUpdate: "November 2024",
      coverage: "100%"
    },
    {
      name: "Federal Ministry of Health Guidelines",
      status: "Fully Compliant",
      lastUpdate: "December 2024",
      coverage: "98%"
    },
    {
      name: "Medical and Dental Council Regulations",
      status: "Fully Compliant",
      lastUpdate: "October 2024",
      coverage: "95%"
    }
  ];

  const auditFeatures = [
    "Real-time compliance monitoring",
    "Automated report generation",
    "Risk assessment tools",
    "Corrective action tracking",
    "Regulatory change alerts",
    "Third-party audit support"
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
                Regulatory Compliance Suite
              </Badge>
            </div>
            <h1 className="mb-6 text-purple-600">
              Healthcare Compliance Tools
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Comprehensive compliance management system ensuring your healthcare facility 
              meets all Nigerian regulatory requirements and international standards.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white">
                Start Compliance Audit
              </Button>
              <Button size="lg" variant="outline">
                View Compliance Report
              </Button>
            </div>
          </div>

          {/* Compliance Overview */}
          <div className="mb-16">
            <h2 className="mb-8 text-center">Compliance Areas Coverage</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {complianceAreas.map((area, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                          <area.icon className="h-6 w-6 text-purple-600" />
                        </div>
                        <CardTitle className="text-lg">{area.title}</CardTitle>
                      </div>
                      <Badge variant="outline" className="text-purple-600 border-purple-200">
                        {area.coverage}%
                      </Badge>
                    </div>
                    <CardDescription className="text-base mt-3">
                      {area.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span>Compliance Level</span>
                        <span>{area.coverage}%</span>
                      </div>
                      <Progress value={area.coverage} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      {area.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <CheckCircle2 className="h-3 w-3 text-green-600 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Regulatory Status */}
          <div className="mb-16">
            <h2 className="mb-8">Current Regulatory Status</h2>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="mr-2 h-5 w-5 text-green-600" />
                  Compliance Dashboard
                </CardTitle>
                <CardDescription>
                  Real-time status of key Nigerian healthcare regulations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {regulations.map((regulation, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium">{regulation.name}</h4>
                        <p className="text-sm text-muted-foreground">Last updated: {regulation.lastUpdate}</p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm font-medium">{regulation.coverage}</p>
                          <p className="text-xs text-muted-foreground">Coverage</p>
                        </div>
                        <Badge 
                          variant={regulation.status === "Fully Compliant" ? "default" : "secondary"}
                          className={regulation.status === "Fully Compliant" ? "bg-green-600 hover:bg-green-700" : ""}
                        >
                          {regulation.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Features Grid */}
          <div className="mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="mb-6">Audit & Monitoring Features</h2>
                <div className="space-y-4">
                  {auditFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="h-2 w-2 bg-purple-600 rounded-full"></div>
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button className="mt-6 bg-purple-600 hover:bg-purple-700">
                  Schedule Compliance Review
                </Button>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 p-8 rounded-xl">
                <h3 className="mb-6">Compliance Benefits</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <Clock className="h-5 w-5 text-purple-600" />
                      <h4 className="font-medium">Time Savings</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Reduce compliance management time by up to 80% with automated monitoring and reporting.
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <Shield className="h-5 w-5 text-green-600" />
                      <h4 className="font-medium">Risk Reduction</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Minimize regulatory risks with proactive compliance monitoring and early warning systems.
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <BarChart3 className="h-5 w-5 text-blue-600" />
                      <h4 className="font-medium">Improved Outcomes</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Enhance patient safety and care quality through continuous compliance improvement.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Integration Section */}
          <Card className="mb-16">
            <CardHeader>
              <CardTitle>System Integration</CardTitle>
              <CardDescription>
                Seamlessly integrate with your existing healthcare systems
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h4 className="mb-3 flex items-center">
                    <Users className="h-4 w-4 mr-2 text-purple-600" />
                    EMR Integration
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Patient record compliance checks</li>
                    <li>• Clinical workflow integration</li>
                    <li>• Automated compliance scoring</li>
                    <li>• Real-time alerts and notifications</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-3 flex items-center">
                    <FileCheck className="h-4 w-4 mr-2 text-blue-600" />
                    Reporting Systems
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• NHIS automated reporting</li>
                    <li>• Ministry of Health submissions</li>
                    <li>• Custom compliance dashboards</li>
                    <li>• Regulatory change tracking</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-3 flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-2 text-orange-600" />
                    Quality Assurance
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Patient safety monitoring</li>
                    <li>• Incident management</li>
                    <li>• Quality metric tracking</li>
                    <li>• Continuous improvement tools</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-purple-600 to-blue-600 text-white p-12 rounded-xl">
            <h2 className="mb-4 text-white">Ensure Full Regulatory Compliance</h2>
            <p className="text-xl mb-8 text-purple-100">
              Protect your healthcare facility with comprehensive compliance management
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Get Compliance Assessment
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-purple-600">
                Contact Compliance Expert
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}