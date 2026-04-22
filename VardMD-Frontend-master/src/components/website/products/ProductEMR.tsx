import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleAlert,
  CircleCheck,
  FileText,
  FlaskConical,
  Globe,
  Hospital,
  Pill,
  Shield,
  UserCheck,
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

interface ProductEMRProps {
  onBack?: () => void;
}

export function ProductEMR({ onBack }: ProductEMRProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-emerald-600 text-white py-16 md:py-24">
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
              <FileText className="mr-2 h-4 w-4" />
              VardEMR - Intelligent Records. Connected Care.
            </Badge>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
              A Modern EMR Built for Real-World Healthcare Operations
            </h1>
            <p className="text-lg md:text-xl text-emerald-100 max-w-3xl mx-auto">
              VardEMR is a comprehensive electronic medical records system
              designed for clinics, hospitals, labs, pharmacies, and healthcare
              networks. Manage patient records, clinical workflows, diagnostics,
              pharmacy, and emergency care — all from one unified platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/80 text-base"
              >
                Get Started with VardEMR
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
            <div className="flex flex-wrap gap-4 justify-center pt-6 text-sm">
              <div className="flex items-center gap-2">
                <CircleCheck className="h-5 w-5 text-green-300" />
                <span>
                  Full multi-role EMR (Doctors, Nurses, Labs, Pharmacy,
                  Radiology, Admin)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CircleCheck className="h-5 w-5 text-green-300" />
                <span>Emergency & triage workflows</span>
              </div>
              <div className="flex items-center gap-2">
                <CircleCheck className="h-5 w-5 text-green-300" />
                <span>Seamless Telemedicine, Lab & Pharmacy integration</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is VardEMR Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">What is VardEMR?</h2>
            <p className="text-lg text-muted-foreground">
              VardEMR is a modular, role-based electronic medical records
              platform built to reflect how healthcare actually works — across
              departments, facilities, and care journeys.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left mt-8">
              <div className="flex items-start gap-3">
                <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">
                    Outpatient & inpatient workflows
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">
                    Emergency intake & temporary patient records
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">
                    Integrated diagnostics and pharmacy
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Telemedicine-to-EMR continuity</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Check className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">
                    Centralized governance and compliance
                  </p>
                </div>
              </div>
            </div>
            <p className="text-lg text-muted-foreground pt-6">
              VardEMR can operate independently or as the clinical backbone of
              the entire VardMD ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* One Dashboard Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              One Dashboard. Every Department.
            </h2>
            <p className="text-lg text-muted-foreground">
              From a single system, healthcare teams can access complete patient
              medical history, document consultations and procedures, manage
              labs, imaging, and pharmacy orders, monitor tasks, alerts, and
              emergencies, and review audit logs and compliance reports.
              Everything is searchable, permission-controlled, and audit-ready.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
            <Card className="card-blue">
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl md:text-3xl">2,847</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs md:text-sm">Active Patients</p>
              </CardContent>
            </Card>
            <Card className="card-green">
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl md:text-3xl">124</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs md:text-sm">Today's Visits</p>
              </CardContent>
            </Card>
            <Card className="card-purple">
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl md:text-3xl">67</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs md:text-sm">Pending Lab Results</p>
              </CardContent>
            </Card>
            <Card className="card-red">
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl md:text-3xl">8</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs md:text-sm">Critical Alerts</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Features & Capabilities Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Key Features & Capabilities
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to run modern, efficient, and compliant
              healthcare operations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-lg">
                    Clinical Documentation
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Structured clinical notes (SOAP)</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Diagnoses & treatment plans</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Visit summaries</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Follow-up scheduling</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Longitudinal patient history</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                    <CircleAlert className="h-5 w-5 text-red-600 dark:text-red-400" />
                  </div>
                  <CardTitle className="text-lg">Emergency & Triage</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Emergency intake with temporary IDs</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Rapid triage & vitals capture</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Emergency doctor assignment</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Post-stabilization record merging</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Full emergency audit trail</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center">
                    <FlaskConical className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                  </div>
                  <CardTitle className="text-lg">Labs & Imaging</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Digital lab & imaging orders</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Result uploads & reports</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Result flagging (Normal, Abnormal, Critical)</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Critical alerts with visual & audible indicators</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Full diagnostic history per patient</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                    <Pill className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <CardTitle className="text-lg">
                    Pharmacy Integration
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Digital prescriptions</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Dispensing records</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Medication history</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Drug interaction enforcement</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Syncs with VardRx (hospital & retail)</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center">
                    <UserCheck className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <CardTitle className="text-lg">Multi-Role Access</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Doctors</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Nurses</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Pharmacists</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Lab Scientists & Radiologists</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>EMR Admin & Super Admin</span>
                </div>
                <p className="text-xs pt-2 italic">
                  Each role sees only what they are permitted to see.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <Shield className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <CardTitle className="text-lg">
                    Security & Compliance
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Role-based access control</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Full audit logs</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Access history & activity tracking</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Consent & data governance</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Compliance-ready reporting</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Flexible Deployment Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Flexible Deployment
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            <Card className="border-2 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <Hospital className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-xl">Standalone EMR</CardTitle>
                </div>
                <p className="text-muted-foreground">
                  Ideal for clinics and hospitals
                </p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">No Telemedicine required</p>
                    <p className="text-sm text-muted-foreground">
                      Complete EMR solution on its own
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Comprehensive patient records</p>
                    <p className="text-sm text-muted-foreground">
                      All clinical data in one place
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2 border-emerald-200 dark:border-emerald-800">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-12 w-12 bg-emerald-100 dark:bg-emerald-900 rounded-lg flex items-center justify-center">
                    <Globe className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <CardTitle className="text-xl">
                    Fully Integrated EMR
                  </CardTitle>
                </div>
                <p className="text-muted-foreground">
                  Complete VardMD ecosystem
                </p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">
                      Connects with VardMD Telemedicine, VardLabs, VardRx
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Unified patient journey
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">
                      Seamless data flow across all care points
                    </p>
                    <p className="text-sm text-muted-foreground">
                      No duplicate systems or fragmented data
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Who VardEMR Is For Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Who VardEMR Is For
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
                  <Hospital className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-lg">Clinics & Hospitals</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Manage outpatient & inpatient care with centralized records
                  and workflows.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center mb-4">
                  <FlaskConical className="h-8 w-8 text-teal-600 dark:text-teal-400" />
                </div>
                <CardTitle className="text-lg">Diagnostic Centers</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Integrated lab & imaging operations with result management.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mb-4">
                  <Pill className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="text-lg">Hospital Pharmacies</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Prescription & dispensing visibility integrated with patient
                  records.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center mb-4">
                  <Globe className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                </div>
                <CardTitle className="text-lg">
                  Healthcare Networks & HMOs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Multi-facility governance with standardized care delivery.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">VardEMR Pricing</h2>
            <p className="text-lg text-muted-foreground">
              Transparent pricing in Nigerian Naira. Scale as you grow.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {/* Starter EMR */}
            <Card className="relative border-2">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-green-600 text-white border-transparent">
                  Starter EMR
                </Badge>
              </div>
              <CardHeader className="pt-8 text-center">
                <CardTitle className="text-3xl">
                  ₦60,000
                  <span className="text-lg text-muted-foreground">/month</span>
                </CardTitle>
                <p className="text-muted-foreground text-sm">Small clinics</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3 text-sm">
                  <p className="font-semibold">Includes:</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Patient records & demographics</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Clinical notes (SOAP)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Appointment & visit management</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Basic prescriptions</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Lab & imaging requests</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Doctor & Nurse roles</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Medical history storage</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="font-semibold mb-2">Limits:</p>
                    <p className="text-muted-foreground">Up to 5 users</p>
                    <p className="text-muted-foreground">1 facility</p>
                  </div>
                </div>
                <Button className="w-full">Get Started</Button>
              </CardContent>
            </Card>

            {/* Professional EMR */}
            <Card className="relative border-2 border-emerald-500 shadow-lg scale-105">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-emerald-600 text-white border-transparent">
                  Professional EMR
                </Badge>
              </div>
              <CardHeader className="pt-8 text-center">
                <CardTitle className="text-3xl">
                  ₦180,000
                  <span className="text-lg text-muted-foreground">/month</span>
                </CardTitle>
                <p className="text-muted-foreground text-sm">
                  Clinics & hospitals
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3 text-sm">
                  <p className="font-semibold">Everything in Starter, plus:</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>
                        Full role access (Doctor, Nurse, Pharmacy, Lab,
                        Radiology)
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>Telemedicine integration</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>Pharmacy, lab & imaging modules</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>Critical result alerts</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>Task & workflow management</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>Audit logs & advanced reports</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>Multi-department support</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="font-semibold mb-2">Limits:</p>
                    <p className="text-muted-foreground">Up to 50 users</p>
                    <p className="text-muted-foreground">Up to 3 facilities</p>
                  </div>
                </div>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                  Start Free Trial
                </Button>
              </CardContent>
            </Card>

            {/* Enterprise EMR */}
            <Card className="relative border-2">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-purple-600 text-white border-transparent">
                  Enterprise EMR
                </Badge>
              </div>
              <CardHeader className="pt-8 text-center">
                <CardTitle className="text-3xl">
                  ₦500,000+
                  <span className="text-lg text-muted-foreground">/month</span>
                </CardTitle>
                <p className="text-muted-foreground text-sm">
                  Large hospitals & networks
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
                      <span>Unlimited users & facilities</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Emergency & triage workflows</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Central admin & governance dashboards</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Compliance & regulatory tools</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>API & third-party integrations</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Custom workflows & modules</span>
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
                    <p className="text-muted-foreground">
                      Custom pricing based on scale
                    </p>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Optional Add-ons */}
          <Card className="mt-8 max-w-4xl mx-auto bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800">
            <CardHeader>
              <CardTitle className="text-center">Optional Add-ons</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                  <span>Insurance & billing modules</span>
                  <Badge variant="outline">₦40,000+/mo</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                  <span>Advanced analytics & reporting</span>
                  <Badge variant="outline">₦30,000+/mo</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                  <span>On-premise deployment</span>
                  <Badge variant="outline">Contact us</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                  <span>Research & population health exports</span>
                  <Badge variant="outline">₦50,000+/mo</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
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
                  Can VardEMR work without Telemedicine?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, VardEMR can operate as a standalone EMR system without
                  requiring VardMD Telemedicine. It's a complete EMR solution
                  that can function independently for clinics and hospitals.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border rounded-lg px-6">
                <AccordionTrigger>
                  Does VardEMR support emergency care?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, VardEMR includes comprehensive emergency and triage
                  workflows, including emergency intake with temporary patient
                  IDs, rapid triage and vitals capture, emergency doctor
                  assignment, and post-stabilization record merging.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border rounded-lg px-6">
                <AccordionTrigger>
                  Can labs and pharmacy work independently inside the EMR?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, labs and pharmacy modules within VardEMR can operate
                  independently while still being integrated with the main EMR
                  system. This allows for specialized workflows while
                  maintaining unified patient records.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4" className="border rounded-lg px-6">
                <AccordionTrigger>Is patient data secure?</AccordionTrigger>
                <AccordionContent>
                  Yes, VardEMR includes comprehensive security features
                  including role-based access control, full audit logs, access
                  history and activity tracking, consent and data governance,
                  and compliance-ready reporting to ensure patient data security
                  and privacy.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5" className="border rounded-lg px-6">
                <AccordionTrigger>
                  Can it scale across multiple hospitals?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, VardEMR Enterprise plan supports unlimited users and
                  facilities, making it ideal for healthcare networks and HMOs
                  that need to scale across multiple hospitals and facilities
                  with centralized governance and standardized care delivery.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-24 bg-emerald-600  text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Upgrade to a Smarter EMR
            </h2>
            <p className="text-lg md:text-xl text-emerald-100">
              Join healthcare providers using VardEMR to deliver connected,
              compliant, and high-quality care.
            </p>
            <p className="text-base text-emerald-200">
              Start using VardEMR today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/80 text-base"
              >
                Create an Account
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
