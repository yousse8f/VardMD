import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { 
  ChevronDown, 
  ChevronUp, 
  HelpCircle, 
  Video, 
  FileText, 
  Settings,
  Phone,
  Calendar,
  CreditCard,
  Users,
  Shield,
  Clock,
  Monitor,
  Stethoscope,
  Building,
  MessageSquare
} from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  icon?: React.ReactNode;
}



export function FAQSection() {
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({});

  const toggleItem = (category: string, index: number) => {
    const key = `${category}-${index}`;
    setOpenItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // VardMD General FAQs
  const vardmdFAQs: FAQItem[] = [
    {
      question: "What is VardMD?",
      answer: "VardMD is a comprehensive, unified healthcare platform that combines lightweight telemedicine capabilities with a full hospital EMR system. Designed specifically for Nigerian healthcare providers, it streamlines consultations, patient record management, and healthcare delivery in one integrated solution.",
      icon: <Building className="h-5 w-5" />
    },
    {
      question: "Who can use VardMD?",
      answer: "VardMD is designed for various healthcare stakeholders including individual practitioners, clinics, hospitals, laboratories, imaging centers, and pharmacies. It serves patients, healthcare providers, administrative staff, and healthcare facility management.",
      icon: <Users className="h-5 w-5" />
    },
    {
      question: "Is VardMD compliant with Nigerian healthcare regulations?",
      answer: "Yes, VardMD is fully NDPR (Nigeria Data Protection Regulation) compliant. It includes comprehensive audit trails, role-based access control, data encryption, and all necessary compliance features required for Nigerian healthcare operations.",
      icon: <Shield className="h-5 w-5" />
    },
    {
      question: "What is the pricing model for VardMD?",
      answer: "VardMD offers flexible pricing plans including Basic, Professional, and Enterprise tiers. Pricing is based on the number of users, features included, and usage volume. We also offer a 14-day free trial to help you evaluate the platform.",
      icon: <CreditCard className="h-5 w-5" />
    },
    {
      question: "How secure is VardMD?",
      answer: "VardMD implements enterprise-grade security with AES-256 encryption, multi-factor authentication, role-based access control, comprehensive audit logging, and regular security audits. All data is stored securely with backup and disaster recovery protocols.",
      icon: <Shield className="h-5 w-5" />
    },
    {
      question: "Can VardMD integrate with existing systems?",
      answer: "Yes, VardMD provides APIs and integration capabilities to connect with existing hospital information systems, laboratory equipment, imaging systems, and other healthcare technologies. Our technical team assists with custom integrations.",
      icon: <Settings className="h-5 w-5" />
    },
    {
      question: "What support is available?",
      answer: "VardMD provides 24/7 customer support via phone, email, and chat. We also offer comprehensive training programs, documentation, video tutorials, and dedicated account management for enterprise clients.",
      icon: <Phone className="h-5 w-5" />
    },
    {
      question: "How long does implementation take?",
      answer: "Basic implementation can be completed in 24-48 hours for small practices. Larger hospitals typically require 1-2 weeks for full implementation, including staff training and data migration. Our implementation team guides you through the entire process.",
      icon: <Clock className="h-5 w-5" />
    }
  ];

  // Telemedicine FAQs
  const telemedicineFAQs: FAQItem[] = [
    {
      question: "How do I start a video consultation?",
      answer: "Patients can book consultations through the patient portal, and providers can start video calls directly from their dashboard. The system supports HD video, screen sharing, and secure messaging during consultations.",
      icon: <Video className="h-5 w-5" />
    },
    {
      question: "What devices are supported for telemedicine?",
      answer: "VardMD works on computers, tablets, and smartphones with modern web browsers (Chrome, Safari, Firefox, Edge). No additional software downloads are required - everything runs in your browser.",
      icon: <Monitor className="h-5 w-5" />
    },
    {
      question: "Can I prescribe medications during video consultations?",
      answer: "Yes, healthcare providers can create digital prescriptions during telemedicine consultations. These prescriptions are automatically integrated with pharmacy partners and can be sent directly to the patient's preferred pharmacy.",
      icon: <Stethoscope className="h-5 w-5" />
    },
    {
      question: "How do patients pay for telemedicine consultations?",
      answer: "VardMD integrates with Paystack for secure payments. Patients can pay via debit/credit cards, bank transfers, or mobile money. The system also supports insurance billing and HMO integration for covered services.",
      icon: <CreditCard className="h-5 w-5" />
    },
    {
      question: "Can I share documents during video calls?",
      answer: "Yes, both patients and providers can share documents, images, and files during video consultations. The system also supports screen sharing for reviewing test results, X-rays, or educational materials.",
      icon: <FileText className="h-5 w-5" />
    },
    {
      question: "What happens if the internet connection is poor?",
      answer: "VardMD automatically adjusts video quality based on connection strength. If video fails, the consultation can continue via audio or secure chat. All consultation notes and prescriptions are saved regardless of connection issues.",
      icon: <MessageSquare className="h-5 w-5" />
    },
    {
      question: "How are consultation records stored?",
      answer: "All telemedicine consultations are automatically recorded in the patient's EMR. This includes consultation notes, prescriptions, shared files, and follow-up plans. Records are encrypted and comply with NDPR requirements.",
      icon: <FileText className="h-5 w-5" />
    },
    {
      question: "Can I schedule follow-up appointments?",
      answer: "Yes, providers can schedule follow-up appointments directly during or after consultations. Patients receive automatic reminders via SMS and email. The scheduling system integrates with provider calendars.",
      icon: <Calendar className="h-5 w-5" />
    }
  ];

  // EMR FAQs
  const emrFAQs: FAQItem[] = [
    {
      question: "What EMR features does VardMD include?",
      answer: "VardMD includes complete EMR functionality: patient records management, ward/bed management, nursing station, pharmacy integration, lab/imaging integration, admissions/discharges, appointment scheduling, and comprehensive reporting.",
      icon: <FileText className="h-5 w-5" />
    },
    {
      question: "How does ward management work?",
      answer: "The EMR includes real-time ward and bed management with visual bed status tracking, patient assignment, transfer management, and occupancy reporting. Nursing staff can update patient status and care plans in real-time.",
      icon: <Building className="h-5 w-5" />
    },
    {
      question: "Can multiple hospitals share the same EMR?",
      answer: "Yes, VardMD supports multi-tenant architecture where each hospital/clinic operates independently while sharing the same platform infrastructure. Data is completely isolated between tenants with proper access controls.",
      icon: <Users className="h-5 w-5" />
    },
    {
      question: "How does pharmacy integration work?",
      answer: "Prescriptions from consultations automatically flow to the pharmacy module. Pharmacists can validate prescriptions, check drug interactions, manage inventory, dispense medications, and track patient adherence.",
      icon: <Stethoscope className="h-5 w-5" />
    },
    {
      question: "What about lab and imaging integration?",
      answer: "Lab and imaging orders can be placed directly from patient records. Results are automatically uploaded to patient files. The system supports DICOM imaging and integrates with common lab equipment and information systems.",
      icon: <Monitor className="h-5 w-5" />
    },
    {
      question: "How are patient records organized?",
      answer: "Patient records include demographics, medical history, allergies, medications, lab results, imaging, vital signs, progress notes, and care plans. Everything is chronologically organized and easily searchable.",
      icon: <FileText className="h-5 w-5" />
    },
    {
      question: "Can I customize the EMR workflow?",
      answer: "Yes, VardMD allows customization of workflows, forms, templates, and user interfaces to match your facility's specific processes. Our settings portal provides extensive configuration options.",
      icon: <Settings className="h-5 w-5" />
    },
    {
      question: "What reporting capabilities are available?",
      answer: "The EMR includes comprehensive reporting: patient statistics, financial reports, clinical outcomes, quality metrics, regulatory reports, and custom dashboards. Reports can be scheduled and automatically delivered.",
      icon: <FileText className="h-5 w-5" />
    }
  ];



  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800 mb-4">
            <HelpCircle className="h-4 w-4 mr-2" />
            Frequently Asked Questions
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Know About VardMD
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get answers to common questions about our platform, telemedicine features, and EMR capabilities.
          </p>
        </div>

        <Tabs defaultValue="vardmd" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="vardmd" className="flex items-center gap-2">
              <Building className="h-4 w-4" />
              VardMD Platform
            </TabsTrigger>
            <TabsTrigger value="telemedicine" className="flex items-center gap-2">
              <Video className="h-4 w-4" />
              Telemedicine
            </TabsTrigger>
            <TabsTrigger value="emr" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              EMR System
            </TabsTrigger>
          </TabsList>

          {/* VardMD FAQs */}
          <TabsContent value="vardmd" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5 text-primary" />
                  VardMD Platform Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {vardmdFAQs.map((faq, index) => (
                  <div key={index} className="border border-border rounded-lg">
                    <button
                      onClick={() => toggleItem('vardmd', index)}
                      className="w-full p-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-primary">{faq.icon}</div>
                        <span className="font-medium text-foreground">{faq.question}</span>
                      </div>
                      {openItems[`vardmd-${index}`] ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                      )}
                    </button>
                    {openItems[`vardmd-${index}`] && (
                      <div className="p-4 pt-0 text-muted-foreground border-t border-border">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Telemedicine FAQs */}
          <TabsContent value="telemedicine" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-primary" />
                  Telemedicine Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {telemedicineFAQs.map((faq, index) => (
                  <div key={index} className="border border-border rounded-lg">
                    <button
                      onClick={() => toggleItem('telemedicine', index)}
                      className="w-full p-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-primary">{faq.icon}</div>
                        <span className="font-medium text-foreground">{faq.question}</span>
                      </div>
                      {openItems[`telemedicine-${index}`] ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                      )}
                    </button>
                    {openItems[`telemedicine-${index}`] && (
                      <div className="p-4 pt-0 text-muted-foreground border-t border-border">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* EMR FAQs */}
          <TabsContent value="emr" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  EMR & Hospital Operations Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {emrFAQs.map((faq, index) => (
                  <div key={index} className="border border-border rounded-lg">
                    <button
                      onClick={() => toggleItem('emr', index)}
                      className="w-full p-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-primary">{faq.icon}</div>
                        <span className="font-medium text-foreground">{faq.question}</span>
                      </div>
                      {openItems[`emr-${index}`] ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                      )}
                    </button>
                    {openItems[`emr-${index}`] && (
                      <div className="p-4 pt-0 text-muted-foreground border-t border-border">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Contact Support CTA */}
        <div className="mt-16 text-center">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Still have questions?
              </h3>
              <p className="text-muted-foreground mb-6">
                Our support team is available 24/7 to help you get the most out of VardMD.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-primary" />
                  <span>+234 800 VARDMD (827363)</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MessageSquare className="h-4 w-4 text-primary" />
                  <span>support@vardmd.com</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}