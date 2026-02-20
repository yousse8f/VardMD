import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bell,
  Building2,
  Check,
  CircleAlert,
  CircleCheck,
  Clock,
  Database,
  FileCheck,
  FileText,
  FlaskConical,
  Hospital,
  Image,
  MessageSquare,
  Microscope,
  Shield,
  Stethoscope,
  TrendingUp,
  Upload,
  Users,
  Zap,
} from "lucide-react";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";

interface ProductLabsProps {
  onBack?: () => void;
}

export function ProductLabs({ onBack }: ProductLabsProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-teal-600 text-white py-16 md:py-24">
        <div className="absolute inset-0 bg-grid-white/10"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          {onBack && (
        <Button
          onClick={onBack}
          variant="ghost"
              className="mb-8 text-white hover:bg-white/10"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Button>
          )}
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge className="bg-white/20 text-white border-white/30">
              <FlaskConical className="mr-2 h-4 w-4" />
              VardLabs - Laboratory & Imaging Management
            </Badge>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Powering Faster, Safer, and Connected Diagnostics
          </h1>
            <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
              VardLabs is a modern laboratory and imaging management platform
              designed for medical laboratories, diagnostic imaging centers, and
              hospital labs. Manage test orders, upload results, flag critical
              values, and collaborate seamlessly with doctors and patients — all
              in one system.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/80 text-base"
              >
                Get Started with VardLabs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                Request a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What is VardLabs Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              What is VardLabs?
            </h2>
            <p className="text-lg text-muted-foreground">
              VardLabs is an end-to-end laboratory and imaging management
              platform that connects diagnostic centers directly with doctors,
              patients, and EMR systems — without compromising speed, accuracy,
              or compliance.
            </p>
            <p className="text-lg text-muted-foreground">
              It supports standalone labs, hospital labs, and diagnostic imaging
              centers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                </div>
                <CardTitle>Faster Diagnostics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Streamlined workflows from test request to result delivery —
                  reducing turnaround time and improving patient care.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                  <MessageSquare className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle>Better Collaboration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Direct integration with doctors and EMR systems enables
                  real-time communication and coordinated care.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
                  <Database className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle>Complete Traceability</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Full audit trails, result history, and sample tracking ensure
                  compliance and quality control at every step.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Capabilities Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Key Capabilities</h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to run a modern, efficient, and compliant
              diagnostic laboratory or imaging center.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-lg">Order Management</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Digital lab & imaging order management</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Receive orders from EMR & telemedicine</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Sample tracking & technician assignment</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <Upload className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <CardTitle className="text-lg">Result Upload</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Manual & file-based result entry</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Support for PDF, images, and documents</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Imaging report uploads & attachments</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                    <CircleAlert className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <CardTitle className="text-lg">Result Flagging</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Flag as Normal, Abnormal, or Critical</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Automatic range checking</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Configurable reference ranges</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                    <Bell className="h-5 w-5 text-red-600 dark:text-red-400" />
                  </div>
                  <CardTitle className="text-lg">Critical Alerts</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Instant notifications for critical results</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Multi-channel alerts (SMS, email, in-app)</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Acknowledgment tracking</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                    <Clock className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <CardTitle className="text-lg">History & Audit</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Complete result history per patient</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Full audit trails for compliance</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>
                    Track who performed, validated, and released results
                  </span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center">
                    <Activity className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <CardTitle className="text-lg">Workflow Dashboards</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Real-time queue visibility</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Technician performance tracking</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Turnaround time analytics</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Comprehensive Imaging Support Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Comprehensive Imaging Support
            </h2>
            <p className="text-lg text-muted-foreground">
              VardLabs supports all major imaging modalities with centralized
              report access and sharing.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-12 w-12 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center">
                    <Image className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                  </div>
                  <CardTitle className="text-xl">
                    Supported Modalities
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span>X-ray (Digital Radiography)</span>
                </div>
                <div className="flex items-center gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span>CT Scan (Computed Tomography)</span>
                </div>
                <div className="flex items-center gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span>MRI (Magnetic Resonance Imaging)</span>
                </div>
                <div className="flex items-center gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span>Ultrasound (Sonography)</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <FileCheck className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-xl">Imaging Features</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span>Report uploads & attachments</span>
                </div>
                <div className="flex items-center gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span>Centralized imaging result access</span>
                </div>
                <div className="flex items-center gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span>Integration with EMR & patient records</span>
                </div>
                <div className="flex items-center gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span>Secure sharing with referring physicians</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Seamless Integration Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Seamless Integration with VardMD Ecosystem
            </h2>
            <p className="text-lg text-muted-foreground">
              VardLabs connects directly with VardMD Telemedicine and VardEMR
              for a unified healthcare experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="border-2 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-3">
                  <Stethoscope className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle>From Telemedicine</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Doctors order lab tests during virtual consultations. Results
                  are delivered directly back to the consultation workspace.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 border-purple-200 dark:border-purple-800">
              <CardHeader>
                <div className="h-12 w-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-3">
                  <Hospital className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle>From EMR</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Hospital doctors order tests from patient charts. Results are
                  synced to the patient's medical record automatically.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 border-green-200 dark:border-green-800">
              <CardHeader>
                <div className="h-12 w-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-3">
                  <Users className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle>To Patients</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Patients can access their lab and imaging results directly
                  from their patient portal, with explanations and context.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Who VardLabs Is For Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Who VardLabs Is For
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center mb-4">
                  <Microscope className="h-8 w-8 text-teal-600 dark:text-teal-400" />
                </div>
                <CardTitle className="text-lg">Medical Laboratories</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Clinical pathology, microbiology, hematology, biochemistry,
                  and more.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
                  <Image className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-lg">
                  Diagnostic Imaging Centers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  X-ray, CT, MRI, ultrasound facilities operating independently
                  or within hospitals.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mb-4">
                  <Building2 className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="text-lg">Hospital Labs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Integrated with EMR for seamless hospital workflows and
                  patient care.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mb-4">
                  <FlaskConical className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                </div>
                <CardTitle className="text-lg">
                  Research & Testing Facilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Specialized testing, research labs, and diagnostic research
                  centers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why VardLabs Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Why VardLabs</h2>
            <p className="text-lg text-muted-foreground">
              VardLabs ensures faster diagnostics, better collaboration, and
              complete traceability — from test request to result review.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle>Faster Turnaround</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Reduce result delivery time with streamlined workflows and
                  instant notifications to ordering physicians.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle>Quality & Compliance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Complete audit trails, validation workflows, and regulatory
                  reporting ensure laboratory accreditation standards.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle>Better Patient Care</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Critical result alerts, result history access, and EMR
                  integration enable better clinical decisions and patient
                  outcomes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              VardLabs Pricing Plans
            </h2>
            <p className="text-lg text-muted-foreground">
              Designed for medical labs, imaging centers, and hospital
              diagnostics. Works standalone or fully integrated with EMR.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {/* Starter Lab */}
            <Card className="relative border-2">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-green-600 text-white border-transparent">
                  Starter Lab
                </Badge>
              </div>
              <CardHeader className="pt-8 text-center">
                <CardTitle className="text-2xl">Best for Small Labs</CardTitle>
                <p className="text-muted-foreground text-sm">
                  Small labs & diagnostic centers
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3 text-sm">
                  <p className="font-semibold">Includes:</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Lab order intake</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Manual result entry</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Result upload (PDF, image)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>
                        Basic result flags (Normal / Abnormal / Critical)
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Result history</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Single lab location</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Standard support</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="font-semibold mb-2">Limits:</p>
                    <p className="text-muted-foreground">Up to 3 lab staff</p>
                    <p className="text-muted-foreground">Limited reports</p>
                  </div>
                </div>
                <Button className="w-full">Get Started</Button>
              </CardContent>
            </Card>

            {/* Professional Lab */}
            <Card className="relative border-2 border-blue-500 shadow-lg scale-105">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-blue-600 text-white border-transparent">
                  Professional Lab
                </Badge>
              </div>
              <CardHeader className="pt-8 text-center">
                <CardTitle className="text-2xl">Best for Medium Labs</CardTitle>
                <p className="text-muted-foreground text-sm">
                  Medium labs & hospital labs
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3 text-sm">
                  <p className="font-semibold">Everything in Starter, plus:</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Full lab workflow tracking</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Technician assignment</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Turnaround time (TAT) monitoring</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Critical result alerts & notifications</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Advanced result flags</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>EMR & Telemedicine integration</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Imaging support (X-ray, CT, MRI, Ultrasound)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Role-based access</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Advanced reporting</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Priority support</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="font-semibold mb-2">Limits:</p>
                    <p className="text-muted-foreground">Up to 15 lab users</p>
                    <p className="text-muted-foreground">Up to 3 locations</p>
                  </div>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Start Free Trial
                </Button>
              </CardContent>
            </Card>

            {/* Enterprise Lab */}
            <Card className="relative border-2">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-purple-600 text-white border-transparent">
                  Enterprise Lab
                </Badge>
              </div>
              <CardHeader className="pt-8 text-center">
                <CardTitle className="text-2xl">Best for Large Labs</CardTitle>
                <p className="text-muted-foreground text-sm">
                  Large labs, imaging centers & networks
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3 text-sm">
                  <p className="font-semibold">
                    Everything in Professional, plus:
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Multi-branch lab & imaging operations</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Centralized diagnostics dashboard</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Radiology reporting workflows</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Compliance & accreditation logs</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Audit trails & QC workflows</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Custom result templates</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>API access for external systems</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Dedicated account manager</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>SLA-backed support</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="font-semibold mb-2">Limits:</p>
                    <p className="text-muted-foreground">Unlimited staff</p>
                    <p className="text-muted-foreground">Unlimited locations</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Optional Add-ons */}
          <Card className="mt-8 max-w-4xl mx-auto bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="text-center">Optional Add-ons</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm text-center">
                <Badge variant="outline" className="justify-center py-2">
                  PACS integration
                </Badge>
                <Badge variant="outline" className="justify-center py-2">
                  Advanced QC workflows
                </Badge>
                <Badge variant="outline" className="justify-center py-2">
                  Custom regulatory reports
                </Badge>
                <Badge variant="outline" className="justify-center py-2">
                  External lab integrations
                </Badge>
                <Badge variant="outline" className="justify-center py-2">
                  On-premise deployment
                </Badge>
                <Badge variant="outline" className="justify-center py-2">
                  Private cloud hosting
                </Badge>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 max-w-4xl mx-auto text-center space-y-4 text-sm text-muted-foreground">
            <p>All plans include secure data storage & encryption</p>
            <p>
              Can be deployed as: Cloud (SaaS) • Private cloud • On-premise
              (Enterprise only)
            </p>
            <p>
              Pricing: Monthly • Annually (discounted) • Country-specific
              pricing supported
          </p>
        </div>
      </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="w-full space-y-4">
              <AccordionItem value="item-1" className="border rounded-lg px-6">
                <AccordionTrigger>
                  Can VardLabs work as a standalone system?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, VardLabs can operate as a standalone laboratory
                  management system. It also integrates seamlessly with VardMD
                  Telemedicine and VardEMR for a unified healthcare experience.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border rounded-lg px-6">
                <AccordionTrigger>
                  Does VardLabs support critical result alerts?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, VardLabs includes comprehensive critical result alerting
                  with multi-channel notifications (SMS, email, in-app) and
                  acknowledgment tracking to ensure timely communication of
                  critical findings.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border rounded-lg px-6">
                <AccordionTrigger>
                  Can patients access their results directly?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, patients can access their lab and imaging results
                  directly from their patient portal with explanations and
                  context, enabling better patient engagement and care.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4" className="border rounded-lg px-6">
                <AccordionTrigger>
                  Does it support multiple imaging modalities?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, VardLabs supports all major imaging modalities including
                  X-ray (Digital Radiography), CT Scan (Computed Tomography),
                  MRI (Magnetic Resonance Imaging), and Ultrasound (Sonography).
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5" className="border rounded-lg px-6">
                <AccordionTrigger>
                  Is there an audit trail for compliance?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, VardLabs provides complete audit trails for compliance,
                  tracking who performed, validated, and released results. This
                  ensures regulatory compliance and quality control at every
                  step.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-24 bg-teal-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Transform Your Diagnostic Services
            </h2>
            <p className="text-lg md:text-xl text-teal-100">
              Join diagnostic centers using VardLabs to deliver faster, more
              accurate, and better-connected laboratory and imaging services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/80 text-base"
              >
                Get Started with VardLabs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                Talk to Sales
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
