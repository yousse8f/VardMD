import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  Video, 
  Users,
  Stethoscope,
  FileText,
  Calendar,
  MessageSquare,
  CheckCircle,
  ArrowRight,
  Play
} from 'lucide-react';

interface StepItem {
  step: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
  color: string;
}

export function TelemedicineGuide() {
  const telemedicineSteps: StepItem[] = [
    {
      step: 1,
      title: "Patient Registration & Booking",
      description: "Patients create accounts and book consultations",
      icon: <Users className="h-6 w-6" />,
      color: "bg-blue-500",
      details: [
        "Patient creates account on your VardMD portal",
        "Completes medical history and profile information",
        "Browses available providers and specialties",
        "Selects preferred consultation time",
        "Makes payment via Paystack integration",
        "Receives confirmation and reminder notifications"
      ]
    },
    {
      step: 2,
      title: "Provider Preparation",
      description: "Healthcare providers prepare for the consultation",
      icon: <Stethoscope className="h-6 w-6" />,
      color: "bg-green-500",
      details: [
        "Provider reviews patient's medical history",
        "Checks consultation schedule and patient details",
        "Prepares necessary documents or resources",
        "Tests video/audio equipment if needed",
        "Sets status to 'available' for consultation",
        "Accesses patient records from EMR dashboard"
      ]
    },
    {
      step: 3,
      title: "Video Consultation",
      description: "Conduct the telemedicine consultation",
      icon: <Video className="h-6 w-6" />,
      color: "bg-purple-500",
      details: [
        "Both parties join the secure video call",
        "Provider conducts virtual examination",
        "Patient shares symptoms and concerns",
        "Documents are shared if needed (lab results, images)",
        "Provider takes consultation notes in real-time",
        "Screen sharing for educational purposes"
      ]
    },
    {
      step: 4,
      title: "Prescription & Orders",
      description: "Create prescriptions and medical orders",
      icon: <FileText className="h-6 w-6" />,
      color: "bg-orange-500",
      details: [
        "Provider creates digital prescription",
        "Orders lab tests or imaging if required",
        "Prescription sent to preferred pharmacy",
        "Lab orders routed to integrated facilities",
        "Patient receives digital copies",
        "Insurance/HMO billing processed automatically"
      ]
    },
    {
      step: 5,
      title: "Follow-up & Care Plan",
      description: "Schedule follow-ups and create care plans",
      icon: <Calendar className="h-6 w-6" />,
      color: "bg-indigo-500",
      details: [
        "Provider schedules follow-up appointments",
        "Care plan documented in patient's EMR",
        "Patient receives care instructions",
        "Medication reminders set up",
        "Next appointment reminders scheduled",
        "Secure messaging for questions"
      ]
    },
    {
      step: 6,
      title: "Post-Consultation Support",
      description: "Ongoing patient support and monitoring",
      icon: <MessageSquare className="h-6 w-6" />,
      color: "bg-pink-500",
      details: [
        "Patient can message provider with questions",
        "Medication adherence tracking",
        "Symptom monitoring through patient portal",
        "Automated check-in reminders",
        "Access to consultation recordings/notes",
        "Integration with wearable devices (optional)"
      ]
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-300 dark:border-green-800 mb-4">
            <Play className="h-4 w-4 mr-2" />
            Step-by-Step Guide
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            How to Use VardMD Telemedicine
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive guide to conducting successful telemedicine consultations on the VardMD platform.
          </p>
        </div>

        {/* Desktop View - Grid Layout */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {telemedicineSteps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="h-full hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-4 mb-3">
                      <div className={`w-12 h-12 ${step.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                        {step.step}
                      </div>
                      <div className="text-primary">{step.icon}</div>
                    </div>
                    <CardTitle className="text-lg">{step.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      {step.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-start gap-3 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground leading-relaxed">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                {/* Connector Arrow */}
                {index < telemedicineSteps.length - 1 && index % 3 !== 2 && (
                  <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <div className="w-8 h-8 bg-background border-2 border-primary/20 rounded-full flex items-center justify-center">
                      <ArrowRight className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile View - Timeline Layout */}
        <div className="lg:hidden space-y-6">
          {telemedicineSteps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className={`w-12 h-12 ${step.color} rounded-full flex items-center justify-center text-white font-bold shadow-lg`}>
                        {step.step}
                      </div>
                      {index < telemedicineSteps.length - 1 && (
                        <div className="w-0.5 h-16 bg-primary/20 mt-4"></div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="text-primary">{step.icon}</div>
                        <h3 className="font-semibold text-foreground">{step.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{step.description}</p>
                      
                      <div className="space-y-3">
                        {step.details.map((detail, detailIndex) => (
                          <div key={detailIndex} className="flex items-start gap-3 text-sm">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground leading-relaxed">{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Key Benefits */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Why Choose VardMD Telemedicine?
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Video className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">HD Video Quality</h4>
                <p className="text-sm text-muted-foreground">
                  Crystal clear video consultations with automatic quality adjustment based on connection speed.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Integrated EMR</h4>
                <p className="text-sm text-muted-foreground">
                  All consultation notes, prescriptions, and patient records automatically saved to EMR.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Secure Messaging</h4>
                <p className="text-sm text-muted-foreground">
                  NDPR-compliant secure messaging for follow-up questions and care coordination.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}