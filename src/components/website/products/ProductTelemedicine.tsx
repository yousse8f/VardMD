import {
  ArrowLeft,
  ArrowRight,
  Building,
  Building2,
  Calendar,
  Check,
  CircleCheck,
  FileText,
  Globe,
  Heart,
  Laptop,
  Link2,
  Pill,
  Shield,
  Stethoscope,
  Video,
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

interface ProductTelemedicineProps {
  onBack?: () => void;
}

export function ProductTelemedicine({ onBack }: ProductTelemedicineProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-purple-600 text-white py-16 md:py-24">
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
            <Badge className="bg-white/20 text-white border-white/30 inline-flex items-center gap-1">
              <Video className="h-4 w-4" />
              VardMD Telemedicine - Virtual Care. Real Impact.
            </Badge>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Deliver Secure, Scalable, and Connected Virtual Healthcare
            </h1>
            <p className="text-lg md:text-xl text-purple-100 max-w-3xl mx-auto">
              VardMD Telemedicine is a modern virtual care platform built for
              doctors, clinics, hospitals, and healthcare networks. Conduct
              video, audio, and chat consultations, issue prescriptions, request
              labs, and seamlessly continue care — all from one secure system.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-6 text-base"
              >
                Get Started with VardMD Telemedicine
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 h-10 px-6"
              >
                Request a Demo
              </Button>
            </div>
            <div className="flex flex-wrap gap-4 justify-center pt-6 text-sm">
              <div className="flex items-center gap-2">
                <CircleCheck className="h-5 w-5 text-green-300" />
                <span>Secure video, voice & chat consultations</span>
              </div>
              <div className="flex items-center gap-2">
                <CircleCheck className="h-5 w-5 text-green-300" />
                <span>Guest consultation links (no signup required)</span>
              </div>
              <div className="flex items-center gap-2">
                <CircleCheck className="h-5 w-5 text-green-300" />
                <span>Integrated with EMR, Labs & Pharmacy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is VardMD Telemedicine Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              What is VardMD Telemedicine?
            </h2>
            <p className="text-lg text-muted-foreground">
              VardMD Telemedicine is a complete virtual care solution that
              enables healthcare providers to consult with patients remotely
              while maintaining full clinical continuity.
            </p>
            <p className="text-lg text-muted-foreground">
              It supports registered patients and guest patients, ensuring fast
              access to care while automatically linking consultations,
              prescriptions, lab orders, and follow-ups into a unified medical
              record.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether used independently or as part of the VardMD ecosystem,
              Telemedicine fits seamlessly into modern clinical workflows.
            </p>
          </div>
        </div>
      </section>

      {/* Unified Telemedicine Dashboard Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              A Unified Telemedicine Dashboard
            </h2>
            <p className="text-lg text-muted-foreground">
              From a single interface, providers can manage upcoming and ongoing
              consultations, start sessions, create guest links, view patient
              chat history, issue prescriptions and lab requests, and schedule
              follow-ups. Everything is organized, secure, and audit-ready.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
            <Card className="card-green">
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl md:text-3xl">156</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs md:text-sm">Scheduled Today</p>
              </CardContent>
            </Card>
            <Card className="card-blue">
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl md:text-3xl">23</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs md:text-sm">Active Sessions</p>
              </CardContent>
            </Card>
            <Card className="card-purple">
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl md:text-3xl">89</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs md:text-sm">Prescriptions Issued</p>
              </CardContent>
            </Card>
            <Card className="card-orange">
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl md:text-3xl">12</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs md:text-sm">Guest Consults</p>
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
              Everything you need to deliver modern, secure, and effective
              virtual healthcare.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Video, Audio & Chat */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <Video className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-lg">Video, Audio & Chat</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>High-quality video and audio calls</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Secure real-time chat</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Session switching (video ↔ audio ↔ chat)</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Works on web and mobile</span>
                </div>
              </CardContent>
            </Card>

            {/* Instant Consult Links */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <Link2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <CardTitle className="text-lg">
                    Instant Consult Links
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Generate secure consultation links</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Patients join without signing up</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Ideal for emergency care & referrals</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Time-bound and encrypted</span>
                </div>
              </CardContent>
            </Card>

            {/* Clinical Documentation */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-purple-600 dark:text-purple-400" />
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
                  <span>Consultation summaries</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Session history & transcripts</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Follow-up planning</span>
                </div>
              </CardContent>
            </Card>

            {/* Prescriptions & Orders */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                    <Pill className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <CardTitle className="text-lg">
                    Prescriptions & Orders
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Issue digital prescriptions</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Send lab & imaging requests</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Route prescriptions to pharmacies</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Syncs with VardRx & VardLabs</span>
                </div>
              </CardContent>
            </Card>

            {/* Scheduling & Follow-Ups */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <CardTitle className="text-lg">
                    Scheduling & Follow-Ups
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Appointment scheduling</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Automated reminders</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Follow-up session planning</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Recurring care support</span>
                </div>
              </CardContent>
            </Card>

            {/* Security & Compliance */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                    <Shield className="h-5 w-5 text-red-600 dark:text-red-400" />
                  </div>
                  <CardTitle className="text-lg">
                    Security & Compliance
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Encrypted sessions</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Role-based access control</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Audit logs</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Consent & privacy controls</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Standalone or Fully Integrated Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Standalone or Fully Integrated
            </h2>
            <p className="text-lg text-muted-foreground">
              One platform. Flexible deployment.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            <Card className="border-2 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <Laptop className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-xl">
                    Standalone Telemedicine
                  </CardTitle>
                </div>
                <p className="text-muted-foreground">
                  Ideal for independent practitioners
                </p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">No EMR required</p>
                    <p className="text-sm text-muted-foreground">
                      Perfect for solo practitioners
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">
                      Lightweight and fast to deploy
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Start seeing patients in minutes
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200 dark:border-purple-800">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-12 w-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <CardTitle className="text-xl">
                    Integrated Telemedicine
                  </CardTitle>
                </div>
                <p className="text-muted-foreground">
                  Works seamlessly with VardEMR
                </p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">
                      Automatically updates patient records
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Full EMR continuity
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">
                      Connected to Labs, Pharmacy & Billing
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Complete healthcare ecosystem
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Who VardMD Telemedicine Is For Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Who VardMD Telemedicine Is For
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
                  <Stethoscope className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-lg">Doctors & Specialists</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Offer virtual care and expand patient reach beyond physical
                  location.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-4">
                  <Building className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="text-lg">Clinics & Hospitals</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Extend services beyond physical locations and reduce patient
                  wait times.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mb-4">
                  <Globe className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="text-lg">
                  Healthcare Networks & HMOs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Centralized virtual care with scalable multi-provider
                  operations.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mb-4">
                  <Heart className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                </div>
                <CardTitle className="text-lg">
                  Caregivers & Allied Professionals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Remote consultations, follow-up, and patient monitoring.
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
            <h2 className="text-3xl md:text-4xl font-bold">
              VardMD Telemedicine Pricing
            </h2>
            <p className="text-lg text-muted-foreground">
              Transparent pricing in Nigerian Naira. No hidden fees. Cancel
              anytime.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {/* Starter Plan */}
            <Card className="relative border-2">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-green-600 text-white border-transparent">
                  Starter Telemedicine
                </Badge>
              </div>
              <CardHeader className="pt-8 text-center">
                <CardTitle className="text-3xl">
                  ₦25,000
                  <span className="text-lg text-muted-foreground">/month</span>
                </CardTitle>
                <p className="text-muted-foreground text-sm">
                  Individual doctors & solo practitioners
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3 text-sm">
                  <p className="font-semibold">Includes:</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Video, audio & chat consultations</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Appointment scheduling</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Guest consultation links</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Basic clinical notes</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Prescription & lab requests</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Session history</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Email & SMS notifications</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="font-semibold mb-2">Limits:</p>
                    <p className="text-muted-foreground">1 provider account</p>
                    <p className="text-muted-foreground">Single facility</p>
                  </div>
                </div>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Get Started
                </Button>
              </CardContent>
            </Card>

            {/* Professional Plan */}
            <Card className="relative border-2 border-blue-500 shadow-lg scale-105">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-blue-600 text-white border-transparent">
                  Professional Telemedicine
                </Badge>
              </div>
              <CardHeader className="pt-8 text-center">
                <CardTitle className="text-3xl">
                  ₦85,000
                  <span className="text-lg text-muted-foreground">/month</span>
                </CardTitle>
                <p className="text-muted-foreground text-sm">
                  Clinics & group practices
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3 text-sm">
                  <p className="font-semibold">Everything in Starter, plus:</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Up to 10 providers</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Telemedicine → EMR sync</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Follow-up scheduling</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Patient chat history</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Lab & pharmacy routing</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Session recording (limited storage)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Analytics & reports</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="font-semibold mb-2">Limits:</p>
                    <p className="text-muted-foreground">Up to 2 facilities</p>
                  </div>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Start Free Trial
                </Button>
              </CardContent>
            </Card>

            {/* Enterprise Plan */}
            <Card className="relative border-2">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-purple-600 text-white border-transparent">
                  Enterprise Telemedicine
                </Badge>
              </div>
              <CardHeader className="pt-8 text-center">
                <CardTitle className="text-3xl">
                  ₦250,000+
                  <span className="text-lg text-muted-foreground">/month</span>
                </CardTitle>
                <p className="text-muted-foreground text-sm">
                  Hospitals, HMOs & networks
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
                      <span>Unlimited providers</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Unlimited facilities</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Large-scale guest consultations</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Advanced session recording</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Quality control tools</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Custom workflows</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Full ecosystem integration</span>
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
                <Button className="w-full border bg-background hover:bg-accent">
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Optional Add-ons */}
          <Card className="mt-8 max-w-4xl mx-auto bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="leading-none text-center">
                Optional Add-ons
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                  <span>Extended session recording storage</span>
                  <Badge>₦10,000 - ₦50,000/mo</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                  <span>Custom branding & white-labeling</span>
                  <Badge>₦50,000+/mo</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                  <span>Advanced analytics & reporting</span>
                  <Badge>₦30,000+/mo</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                  <span>Insurance & billing integration</span>
                  <Badge>₦40,000+/mo</Badge>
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
                <AccordionTrigger className="text-left">
                  Can patients join without creating an account?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, VardMD Telemedicine supports guest consultations.
                  Patients can join consultations using instant links without
                  needing to create an account, making it ideal for emergency
                  care and walk-in appointments.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  Does VardMD Telemedicine support prescriptions and lab
                  requests?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, healthcare providers can issue digital prescriptions and
                  send lab orders directly from the platform. Prescriptions can
                  be sent to pharmacies, and lab orders integrate with VardLabs
                  and other lab systems.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  Are telemedicine sessions recorded?
                </AccordionTrigger>
                <AccordionContent>
                  Session recording is available as an optional add-on for
                  Professional and Enterprise plans. All consultations are
                  documented in the patient's medical record, including notes,
                  prescriptions, and follow-up plans.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  Can it work without an EMR?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, VardMD Telemedicine can be used as a standalone solution
                  without requiring an EMR system. It works perfectly for
                  independent practitioners who want a lightweight telemedicine
                  solution.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  Is the platform secure and compliant?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, VardMD Telemedicine implements end-to-end encryption,
                  HIPAA/GDPR compliance, comprehensive audit logs, and data
                  privacy controls. The platform follows healthcare data
                  protection best practices and is NDPR compliant.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-24 bg-purple-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Start Delivering Virtual Care Today
            </h2>
            <p className="text-lg md:text-xl text-purple-100">
              Join healthcare providers using VardMD Telemedicine to deliver
              fast, secure, and connected virtual care.
            </p>
            <p className="text-base text-purple-200">Get started in minutes.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-6 text-base"
              >
                Create an Account
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 h-10 px-6"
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
