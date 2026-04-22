import React from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  Video,
  FileText,
  Shield,
  CheckCircle,
  ArrowRight,
  Stethoscope,
  Hospital,
  Users,
  Clock,
  MessageSquare,
  Pill,
  Activity,
  Heart,
  Zap,
  Globe,
  Lock,
  TrendingUp,
  BookOpen,
  Building
} from 'lucide-react';

interface ProductsPageProps {
  onGetStarted: () => void;
  onRequestDemo: () => void;
}

export function ProductsPage({ onGetStarted, onRequestDemo }: ProductsPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950/30 dark:to-green-950/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="secondary" className="mb-6 bg-blue-100 text-blue-700">
            🏥 Complete Healthcare Suite
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            One Platform, Multiple Healthcare Workflows
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            From telemedicine consultations to full hospital operations, VardMD provides 
            everything you need to deliver exceptional healthcare in Nigeria.
          </p>
        </div>
      </section>

      {/* Product Modules */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            
            {/* Telemedicine Module */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                      <Video className="h-6 w-6 text-blue-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">Telemedicine</h2>
                  </div>
                  <p className="text-lg text-gray-600">
                    Complete virtual care platform enabling remote consultations, patient engagement, 
                    and digital health delivery across Nigeria.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <Video className="h-5 w-5 text-blue-600 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">HD Video Consultations</div>
                      <div className="text-sm text-gray-600">Crystal clear video calls with screen sharing</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MessageSquare className="h-5 w-5 text-blue-600 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Secure Chat</div>
                      <div className="text-sm text-gray-600">Encrypted messaging with patients</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Pill className="h-5 w-5 text-blue-600 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">E-Prescriptions</div>
                      <div className="text-sm text-gray-600">Digital prescription management</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-blue-600 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Smart Reminders</div>
                      <div className="text-sm text-gray-600">Automated appointment notifications</div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Includes:</h3>
                  <div className="text-sm text-gray-700">
                    Patient mobile app + Provider portal for comprehensive virtual care delivery
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-900">Active Consultation</h4>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Live</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Stethoscope className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Dr. Adebayo Ogundimu</div>
                        <div className="text-sm text-gray-600">Cardiology Specialist</div>
                      </div>
                    </div>
                    <div className="bg-gray-900 rounded-lg p-4 text-white">
                      <div className="text-center text-sm">Video Call Active - 12:34</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* EMR/Hospital Operations Module */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 order-2 lg:order-1">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-900">Ward Management</h4>
                    <Badge className="bg-green-100 text-green-700">Live Updates</Badge>
                  </div>
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-green-50 p-2 rounded text-center">
                        <div className="text-sm font-medium text-green-700">Bed 1A</div>
                        <div className="text-xs text-green-600">Occupied</div>
                      </div>
                      <div className="bg-blue-50 p-2 rounded text-center">
                        <div className="text-sm font-medium text-blue-700">Bed 1B</div>
                        <div className="text-xs text-blue-600">Available</div>
                      </div>
                      <div className="bg-orange-50 p-2 rounded text-center">
                        <div className="text-sm font-medium text-orange-700">Bed 1C</div>
                        <div className="text-xs text-orange-600">Cleaning</div>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <div className="text-sm font-medium text-gray-900">Recent Activity</div>
                      <div className="text-xs text-gray-600 mt-1">
                        • Patient admitted to Ward A<br/>
                        • Medication dispensed - Room 12<br/>
                        • Vitals recorded - Bed 3B
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-8 order-1 lg:order-2">
                <div>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                      <Hospital className="h-6 w-6 text-green-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">EMR / Hospital Operations</h2>
                  </div>
                  <p className="text-lg text-gray-600">
                    Comprehensive hospital management system with integrated patient records, 
                    ward management, and clinical workflows.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <Building className="h-5 w-5 text-green-600 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Admissions/Discharges</div>
                      <div className="text-sm text-gray-600">Streamlined patient flow management</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Activity className="h-5 w-5 text-green-600 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Ward & Bed Management</div>
                      <div className="text-sm text-gray-600">Real-time bed availability tracking</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Heart className="h-5 w-5 text-green-600 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Nursing Station</div>
                      <div className="text-sm text-gray-600">Centralized nursing workflows</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Pill className="h-5 w-5 text-green-600 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Pharmacy Integration</div>
                      <div className="text-sm text-gray-600">Seamless medication management</div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Perfect for:</h3>
                  <div className="text-sm text-gray-700">
                    Hospitals, clinics, and healthcare facilities requiring comprehensive patient management and clinical operations
                  </div>
                </div>
              </div>
            </div>

            {/* Compliance & Governance Module */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                      <Shield className="h-6 w-6 text-purple-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">Compliance & Governance</h2>
                  </div>
                  <p className="text-lg text-gray-600">
                    Enterprise-grade security, compliance, and governance tools designed to meet 
                    Nigerian healthcare regulations and international standards.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <Lock className="h-5 w-5 text-purple-600 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Role-Based Access Control</div>
                      <div className="text-sm text-gray-600">Granular permissions management</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <BookOpen className="h-5 w-5 text-purple-600 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Comprehensive Audit Trails</div>
                      <div className="text-sm text-gray-600">Complete activity logging</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <TrendingUp className="h-5 w-5 text-purple-600 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Billing & Insurance</div>
                      <div className="text-sm text-gray-600">HMO integration and claims processing</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Globe className="h-5 w-5 text-purple-600 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Multi-Tenant Security</div>
                      <div className="text-sm text-gray-600">Isolated data environments</div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Compliance Standards:</h3>
                  <div className="text-sm text-gray-700">
                    NDPR (Nigeria Data Protection Regulation) compliant with international healthcare security standards
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-900">Security Dashboard</h4>
                    <Badge className="bg-green-100 text-green-700">All Systems Secure</Badge>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Data Encryption</span>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Access Control</span>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Audit Logging</span>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">NDPR Compliance</span>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Comparison Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Feature Comparison
            </h2>
            <p className="text-xl text-gray-600">
              Choose the right module for your healthcare needs
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold text-gray-900">Feature</th>
                    <th className="px-6 py-4 text-center font-semibold text-blue-700">Telemedicine</th>
                    <th className="px-6 py-4 text-center font-semibold text-green-700">EMR System</th>
                    <th className="px-6 py-4 text-center font-semibold text-purple-700">Compliance Tools</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900">Video Consultations</td>
                    <td className="px-6 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-6 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-6 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">Patient Records</td>
                    <td className="px-6 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-6 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-6 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900">Ward Management</td>
                    <td className="px-6 py-4 text-center">-</td>
                    <td className="px-6 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-6 py-4 text-center">-</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">Pharmacy Integration</td>
                    <td className="px-6 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-6 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                    <td className="px-6 py-4 text-center">-</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900">Audit Trails</td>
                    <td className="px-6 py-4 text-center">Basic</td>
                    <td className="px-6 py-4 text-center">Advanced</td>
                    <td className="px-6 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">Role-Based Access</td>
                    <td className="px-6 py-4 text-center">Basic</td>
                    <td className="px-6 py-4 text-center">Advanced</td>
                    <td className="px-6 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900">Multi-Tenant Security</td>
                    <td className="px-6 py-4 text-center">-</td>
                    <td className="px-6 py-4 text-center">-</td>
                    <td className="px-6 py-4 text-center"><CheckCircle className="h-5 w-5 text-green-500 mx-auto" /></td>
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
            Choose the modules that fit your healthcare organization and start transforming patient care today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={onGetStarted}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg"
            >
              Start Free Trial
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={onRequestDemo}
              className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg"
            >
              Request Demo
              <Zap className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}