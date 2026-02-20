import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { VardMDLogo } from "../VardMDLogo";
import { 
  Heart,
  Stethoscope, 
  FlaskConical, 
  Pill, 
  Settings, 
  FileText, 
  Crown,
  ArrowRight,
  ArrowLeft,
  Users,
  Shield,
  Activity
} from "lucide-react";
import { TestCredentialsHelper } from "./TestCredentialsHelper";

interface PortalSelectionProps {
  onSelectPortal: (portal: 'patient' | 'provider' | 'lab-imaging' | 'pharmacy' | 'admin' | 'emr' | 'super-admin') => void;
  onBackToWebsite: () => void;
}

interface PortalOption {
  id: 'patient' | 'provider' | 'lab-imaging' | 'pharmacy' | 'admin' | 'emr' | 'super-admin';
  title: string;
  description: string;
  icon: any;
  iconColor: string;
  bgColor: string;
  borderColor: string;
  features: string[];
  userType: string;
}

export function PortalSelection({ onSelectPortal, onBackToWebsite }: PortalSelectionProps) {
  const portals: PortalOption[] = [
    {
      id: 'patient',
      title: 'Patient Portal',
      description: 'Access your health records, book consultations, and manage your care',
      icon: Heart,
      iconColor: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      userType: 'For Patients',
      features: [
        'Book video consultations',
        'View medical records',
        'Prescription management',
        'Health monitoring',
        'Insurance integration'
      ]
    },
    {
      id: 'provider',
      title: 'Healthcare Provider Portal',
      description: 'Conduct consultations, manage patient care, and access clinical tools',
      icon: Stethoscope,
      iconColor: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      userType: 'For Doctors & Specialists',
      features: [
        'Patient worklist management',
        'Video consultations',
        'Clinical documentation',
        'Prescription writing',
        'Lab order management'
      ]
    },
    {
      id: 'lab-imaging',
      title: 'Lab & Imaging Portal',
      description: 'Process lab orders, upload results, and manage diagnostic workflows',
      icon: FlaskConical,
      iconColor: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      userType: 'For Lab Technicians & Radiologists',
      features: [
        'Lab order processing',
        'Result validation',
        'Imaging uploads',
        'Quality control',
        'Report generation'
      ]
    },
    {
      id: 'pharmacy',
      title: 'Pharmacy Portal',
      description: 'Manage prescriptions, clinical checks, and pharmaceutical care',
      icon: Pill,
      iconColor: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      userType: 'For Pharmacists',
      features: [
        'Prescription processing',
        'Clinical medication review',
        'Inventory management',
        'Drug interaction checks',
        'Patient counseling'
      ]
    },
    {
      id: 'admin',
      title: 'Admin Portal',
      description: 'Manage your organization\'s healthcare operations and administration',
      icon: Settings,
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      userType: 'For Healthcare Administrators',
      features: [
        'Staff management',
        'Billing & finance',
        'Organization settings',
        'Security management',
        'Audit & compliance'
      ]
    },
    {
      id: 'emr',
      title: 'EMR Portal',
      description: 'Access electronic medical records, clinical workflows, and hospital systems',
      icon: FileText,
      iconColor: 'text-teal-600',
      bgColor: 'bg-teal-50',
      borderColor: 'border-teal-200',
      userType: 'For Hospital Staff',
      features: [
        'Patient monitoring',
        'Ward management',
        'Nursing station',
        'Admissions & discharges',
        'Clinical workflows'
      ]
    },
    {
      id: 'super-admin',
      title: 'Super Admin Portal',
      description: 'Platform-wide administration, tenant management, and system oversight',
      icon: Crown,
      iconColor: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      userType: 'For Platform Administrators',
      features: [
        'Tenant management',
        'Platform billing',
        'System monitoring',
        'Global settings',
        'Security oversight'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <VardMDLogo className="h-10" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Welcome to VardMD</h1>
                <p className="text-gray-600">Choose your portal to get started</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <TestCredentialsHelper />
              <Button 
                variant="outline" 
                onClick={() => {
                  console.log('Back to Website button clicked');
                  onBackToWebsite();
                }}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Website</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Portal Selection */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Select Your Portal</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Access the right tools for your role in Nigeria's leading telemedicine and healthcare management platform. 
            Each portal is designed specifically for different healthcare professionals and stakeholders.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {portals.map((portal) => {
            const IconComponent = portal.icon;
            return (
              <Card 
                key={portal.id} 
                className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer border-2 ${portal.borderColor} ${portal.bgColor}`}
                onClick={() => onSelectPortal(portal.id)}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-lg ${portal.bgColor} border ${portal.borderColor}`}>
                      <IconComponent className={`h-8 w-8 ${portal.iconColor}`} />
                    </div>
                    <span className="text-xs font-medium text-gray-500 px-2 py-1 bg-white rounded-full">
                      {portal.userType}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 mt-4">
                    {portal.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {portal.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="space-y-3 mb-6">
                    <h4 className="font-medium text-gray-900 text-sm">Key Features:</h4>
                    <ul className="space-y-2">
                      {portal.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600">
                          <div className={`w-1.5 h-1.5 rounded-full ${portal.iconColor.replace('text-', 'bg-')} mr-3`} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button 
                    className="w-full group"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPortal(portal.id);
                    }}
                  >
                    <span>Access {portal.title}</span>
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>

                {/* Decorative element */}
                <div className={`absolute top-0 right-0 w-24 h-24 opacity-10 ${portal.iconColor.replace('text-', 'text-')} transform translate-x-8 -translate-y-8`}>
                  <IconComponent className="w-full h-full" />
                </div>
              </Card>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Secure & Compliant</h3>
              <p className="text-sm text-gray-600">
                NDPR compliant with end-to-end encryption and comprehensive audit trails for all healthcare data.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Integrated Workflows</h3>
              <p className="text-sm text-gray-600">
                Seamless collaboration between patients, providers, labs, pharmacies, and administrators.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Activity className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Real-time Updates</h3>
              <p className="text-sm text-gray-600">
                Live notifications, real-time data sync, and instant communication across all portals.
              </p>
            </div>
          </div>
        </div>

        {/* Support Section */}
        <div className="mt-12 text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Need Help Getting Started?</h3>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <Button variant="outline" className="flex items-center space-x-2">
              <span>📞 Contact Support</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2">
              <span>📖 View Documentation</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2">
              <span>🎥 Watch Demo</span>
            </Button>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Available 24/7 • support@vardmd.com • +234 800 VARDMD
          </p>
        </div>
      </div>
    </div>
  );
}