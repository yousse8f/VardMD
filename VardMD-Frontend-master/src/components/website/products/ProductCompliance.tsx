import {
  ArrowLeft,
  ChartColumn,
  CircleCheck,
  Clock,
  FileCheck,
  Shield,
  TriangleAlert,
  Users,
} from "lucide-react";
import React from "react";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Progress } from "../../ui/progress";

interface ProductComplianceProps {
  onBack?: () => void;
}

export function ProductCompliance({ onBack }: ProductComplianceProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {onBack && (
          <Button
            onClick={onBack}
            variant="ghost"
            className="mb-6 hover:bg-accent"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Button>
        )}
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <Badge className="bg-secondary text-secondary-foreground text-sm px-3 py-1">
                Regulatory Compliance Suite
              </Badge>
            </div>
            <h1 className="mb-6 text-purple-600 text-3xl md:text-4xl font-bold">
              Healthcare Compliance Tools
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Comprehensive compliance management system ensuring your
              healthcare facility meets all Nigerian regulatory requirements and
              international standards.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white h-10 px-6">
                Start Compliance Audit
              </Button>
              <Button variant="outline" className="h-10 px-6">
                View Compliance Report
              </Button>
            </div>
          </div>

          {/* Compliance Areas Coverage Section */}
          <div className="mb-16">
            <h2 className="mb-8 text-center text-3xl md:text-4xl font-bold">
              Compliance Areas Coverage
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* NHIS Compliance */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                        <Shield className="h-6 w-6 text-purple-600" />
                      </div>
                      <CardTitle className="text-lg">NHIS Compliance</CardTitle>
                    </div>
                    <Badge className="text-purple-600 border-purple-200">
                      95%
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-base mt-3">
                    Automated National Health Insurance Scheme reporting and
                    claim processing
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Compliance Level</span>
                      <span>95%</span>
                    </div>
                    <Progress value={95} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Automated claim submissions
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Real-time eligibility verification
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Payment reconciliation
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Audit trail maintenance
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* MDCN Regulations */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                        <FileCheck className="h-6 w-6 text-purple-600" />
                      </div>
                      <CardTitle className="text-lg">
                        MDCN Regulations
                      </CardTitle>
                    </div>
                    <Badge className="text-purple-600 border-purple-200">
                      90%
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-base mt-3">
                    Medical and Dental Council of Nigeria regulatory compliance
                    monitoring
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Compliance Level</span>
                      <span>90%</span>
                    </div>
                    <Progress value={90} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        License verification
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Continuing education tracking
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Professional standards monitoring
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Disciplinary compliance
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Patient Safety */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                        <TriangleAlert className="h-6 w-6 text-purple-600" />
                      </div>
                      <CardTitle className="text-lg">Patient Safety</CardTitle>
                    </div>
                    <Badge className="text-purple-600 border-purple-200">
                      88%
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-base mt-3">
                    Comprehensive patient safety incident reporting and
                    management system
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Compliance Level</span>
                      <span>88%</span>
                    </div>
                    <Progress value={88} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Incident reporting
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Root cause analysis
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Safety alerts
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Quality improvement tracking
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quality Metrics */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                        <ChartColumn className="h-6 w-6 text-purple-600" />
                      </div>
                      <CardTitle className="text-lg">Quality Metrics</CardTitle>
                    </div>
                    <Badge className="text-purple-600 border-purple-200">
                      92%
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-base mt-3">
                    Healthcare quality indicators and performance measurement
                    tools
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Compliance Level</span>
                      <span>92%</span>
                    </div>
                    <Progress value={92} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Clinical quality metrics
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Patient satisfaction scores
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Outcome measurements
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CircleCheck className="h-3 w-3 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Benchmark comparisons
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Current Regulatory Status Section */}
          <div className="mb-16">
            <h2 className="mb-8 text-center text-3xl md:text-4xl font-bold">
              Current Regulatory Status
            </h2>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="mr-2 h-5 w-5 text-green-600" />
                  Compliance Dashboard
                </CardTitle>
                <p className="text-muted-foreground">
                  Real-time status of key Nigerian healthcare regulations
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium">
                        National Health Insurance Scheme (NHIS)
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Last updated: December 2024
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">100%</p>
                        <p className="text-xs text-muted-foreground">
                          Coverage
                        </p>
                      </div>
                      <Badge className="bg-green-600 hover:bg-green-700 text-white border-transparent">
                        Fully Compliant
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium">
                        Nigeria Data Protection Regulation (NDPR)
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Last updated: November 2024
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">100%</p>
                        <p className="text-xs text-muted-foreground">
                          Coverage
                        </p>
                      </div>
                      <Badge className="bg-green-600 hover:bg-green-700 text-white border-transparent">
                        Fully Compliant
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium">
                        Federal Ministry of Health Guidelines
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Last updated: December 2024
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">98%</p>
                        <p className="text-xs text-muted-foreground">
                          Coverage
                        </p>
                      </div>
                      <Badge className="bg-green-600 hover:bg-green-700 text-white border-transparent">
                        Fully Compliant
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium">
                        Medical and Dental Council Regulations
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Last updated: October 2024
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">95%</p>
                        <p className="text-xs text-muted-foreground">
                          Coverage
                        </p>
                      </div>
                      <Badge className="bg-green-600 hover:bg-green-700 text-white border-transparent">
                        Fully Compliant
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Audit & Monitoring Features and Compliance Benefits Section */}
          <div className="mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Audit & Monitoring Features */}
              <div>
                <h2 className="mb-6 text-3xl md:text-4xl font-bold">
                  Audit & Monitoring Features
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 bg-purple-600 rounded-full"></div>
                    <span className="text-muted-foreground">
                      Real-time compliance monitoring
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 bg-purple-600 rounded-full"></div>
                    <span className="text-muted-foreground">
                      Automated report generation
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 bg-purple-600 rounded-full"></div>
                    <span className="text-muted-foreground">
                      Risk assessment tools
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 bg-purple-600 rounded-full"></div>
                    <span className="text-muted-foreground">
                      Corrective action tracking
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 bg-purple-600 rounded-full"></div>
                    <span className="text-muted-foreground">
                      Regulatory change alerts
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 bg-purple-600 rounded-full"></div>
                    <span className="text-muted-foreground">
                      Third-party audit support
                    </span>
                  </div>
                </div>
                <Button className="mt-6 bg-purple-600 hover:bg-purple-700 text-white">
                  Schedule Compliance Review
                </Button>
              </div>

              {/* Compliance Benefits */}
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 p-8 rounded-xl">
                <h3 className="mb-6 text-2xl font-bold">Compliance Benefits</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <Clock className="h-5 w-5 text-purple-600" />
                      <h4 className="font-medium">Time Savings</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Reduce compliance management time by up to 80% with
                      automated monitoring and reporting.
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <Shield className="h-5 w-5 text-green-600" />
                      <h4 className="font-medium">Risk Reduction</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Minimize regulatory risks with proactive compliance
                      monitoring and early warning systems.
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <ChartColumn className="h-5 w-5 text-blue-600" />
                      <h4 className="font-medium">Improved Outcomes</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Enhance patient safety and care quality through continuous
                      compliance improvement.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* System Integration Section */}
          <Card className="mb-16">
            <CardHeader>
              <CardTitle>System Integration</CardTitle>
              <p className="text-muted-foreground">
                Seamlessly integrate with your existing healthcare systems
              </p>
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
                    <TriangleAlert className="h-4 w-4 mr-2 text-orange-600" />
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

          {/* Final CTA Section */}
          <div className="text-center bg-gradient-to-r from-purple-600 to-blue-600 text-white p-12 rounded-xl">
            <h2 className="mb-4 text-white text-3xl md:text-4xl font-bold">
              Ensure Full Regulatory Compliance
            </h2>
            <p className="text-xl mb-8 text-purple-100">
              Protect your healthcare facility with comprehensive compliance
              management
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-secondary hover:bg-secondary/80 h-10 px-6">
                Get Compliance Assessment
              </Button>
              <Button
                variant="outline"
                className="h-10 px-6 text-white border-white hover:bg-white hover:text-purple-600"
              >
                Contact Compliance Expert
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
