import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Building2,
  ChartColumn,
  Check,
  CircleCheck,
  Database,
  FileText,
  Globe,
  Package,
  Pill,
  Printer,
  Shield,
  ShoppingCart,
  Store,
  Users,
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

interface ProductPharmacyProps {
  onBack?: () => void;
}

export function ProductPharmacy({ onBack }: ProductPharmacyProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-blue-600 text-white py-16 md:py-24">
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
              <Pill className="h-4 w-4" />
              VardRx - Pharmacy Management System
            </Badge>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Run a Smarter Pharmacy — Independently or Fully Integrated with
              Your Hospital EMR
          </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
              VardRx is a full-featured pharmacy management platform designed
              for hospital pharmacies, retail pharmacies, and pharmacy chains.
              Manage prescriptions, inventory, dispensing, sales, and accounting
              — all in one powerful system.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-6 text-base"
              >
                Get Started with VardRx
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
                <span>Works as a standalone pharmacy system</span>
              </div>
              <div className="flex items-center gap-2">
                <CircleCheck className="h-5 w-5 text-green-300" />
                <span>Seamlessly integrates with VardEMR & Telemedicine</span>
              </div>
              <div className="flex items-center gap-2">
                <CircleCheck className="h-5 w-5 text-green-300" />
                <span>Built for compliance, scale, and accuracy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is VardRx Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">What is VardRx?</h2>
            <p className="text-lg text-muted-foreground">
              VardRx is a modern pharmacy operating system that combines
              clinical safety, inventory intelligence, sales & accounting, and
              dispensing records into a single, unified platform.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether you're running a hospital pharmacy that receives
              prescriptions from doctors, or a retail pharmacy serving walk-in
              customers, VardRx adapts to your workflow — without compromise.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                  <Activity className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="leading-none">Clinical Safety</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Built-in drug interaction checks, allergy alerts, and
                  prescription validation ensure patient safety at every step.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
                  <Database className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="leading-none">
                  Inventory Intelligence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Real-time stock tracking, expiry alerts, batch management, and
                  automated reorder levels keep your pharmacy running smoothly.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
                  <ChartColumn className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="leading-none">
                  Sales & Accounting
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Integrated POS, multi-payment support, profit tracking, and
                  comprehensive financial reports — all audit-ready.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Dashboard Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              A Single Dashboard for Your Entire Pharmacy
            </h2>
            <p className="text-lg text-muted-foreground">
              From one screen, pharmacy teams can view pending prescriptions,
              track today's sales, monitor low stock & expiring drugs, see
              dispensing activity, and access financial summaries. Everything is
              real-time, searchable, and audit-ready.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
            <Card className="card-green">
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl md:text-3xl">247</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs md:text-sm">Pending Prescriptions</p>
              </CardContent>
            </Card>
            <Card className="card-blue">
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl md:text-3xl">₦2.8M</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs md:text-sm">Today's Sales</p>
              </CardContent>
            </Card>
            <Card className="card-orange">
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl md:text-3xl">34</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs md:text-sm">Low Stock Items</p>
              </CardContent>
            </Card>
            <Card className="card-red">
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl md:text-3xl">12</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs md:text-sm">Expiring Soon</p>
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
              Everything you need to run a modern, efficient, and compliant
              pharmacy operation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Prescription Management */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-lg">
                    Prescription Management
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>
                    Receive prescriptions from VardEMR, Telemedicine & external
                    providers
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>
                    Validate, approve, substitute, or reject prescriptions
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>
                    Track status: pending, dispensed, partial, cancelled
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Full patient medication history</span>
                </div>
              </CardContent>
            </Card>

            {/* Dispensing & Records */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                    <Pill className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <CardTitle className="text-lg">
                    Dispensing & Records
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Accurate dispensing logs per patient</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Batch & lot tracking</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Expiry-aware dispensing</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Pharmacist signature & audit trail</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Supports partial dispensing</span>
                </div>
              </CardContent>
            </Card>

            {/* Inventory & Stock */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <Package className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <CardTitle className="text-lg">Inventory & Stock</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Real-time stock tracking</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Batch, lot & expiry date management</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Expiry alerts (30/60/90 days)</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Reorder level configuration</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Internal stock movement tracking</span>
                </div>
              </CardContent>
            </Card>

            {/* Sales, POS & Accounting */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                    <ShoppingCart className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <CardTitle className="text-lg">
                    Sales, POS & Accounting
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Prescription & OTC sales</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Integrated POS system</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Multi-payment: Cash, Card, Wallet, Insurance</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Supplier & purchase tracking</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Sales, profit & inventory reports</span>
                </div>
              </CardContent>
            </Card>

            {/* Hardware Integration */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center">
                    <Printer className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <CardTitle className="text-lg">
                    Hardware Integration
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Thermal receipt printers</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Barcode scanners</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Barcode printers</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Drug label printers</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Fast checkout for retail environments</span>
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
                  <span>Full audit logs</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Role-based access control</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Prescription-only drug enforcement</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Data encryption</span>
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

      {/* Standalone or EMR-Integrated Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Standalone or EMR-Integrated — Your Choice
            </h2>
            <p className="text-lg text-muted-foreground">
              No duplicate systems. No fragmented data. VardRx works the way you
              work.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            <Card className="border-2 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <Store className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-xl">Standalone Mode</CardTitle>
                </div>
                <p className="text-muted-foreground">
                  Ideal for retail and chain pharmacies
                </p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Walk-in customers & OTC sales</p>
                    <p className="text-sm text-muted-foreground">
                      Complete retail pharmacy solution
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">
                      Full POS, inventory, and accounting
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Everything you need in one system
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">No EMR required</p>
                    <p className="text-sm text-muted-foreground">
                      Works independently from day one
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
                  <CardTitle className="text-xl">Integrated Mode</CardTitle>
                </div>
                <p className="text-muted-foreground">
                  Embedded within hospitals and clinics
                </p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Prescriptions from doctors</p>
                    <p className="text-sm text-muted-foreground">
                      Direct integration with VardEMR
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">
                      Patient medication history synced
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Complete clinical context
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">
                      Inpatient & outpatient workflows
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Supports full hospital operations
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Who VardRx Is For Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Who VardRx Is For
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4">
                  <Building2 className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-lg">Hospital Pharmacies</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Integrated with doctors, labs, and billing. Supports inpatient
                  and outpatient dispensing.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-4">
                  <Store className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="text-lg">
                  Retail & Chain Pharmacies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Full POS & inventory control. Fast dispensing and sales
                  reporting.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mb-4">
                  <Globe className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="text-lg">
                  Telemedicine Pharmacies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Dispense medications prescribed during virtual consultations.
                  Home delivery workflows supported.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-16 w-16 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                </div>
                <CardTitle className="text-lg">Healthcare Networks</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Multi-branch inventory visibility. Centralized reporting &
                  control.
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
              VardRx Pricing Plans
            </h2>
            <p className="text-lg text-muted-foreground">
              Designed for retail pharmacies, hospital pharmacies, and pharmacy
              chains. Works standalone or integrated with VardEMR &
              Telemedicine.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {/* Starter Plan */}
            <Card className="relative border-2">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-green-600 text-white border-transparent">
                  Starter Pharmacy
                </Badge>
              </div>
              <CardHeader className="pt-8 text-center">
                <CardTitle className="text-2xl">
                  Best for Small Pharmacies
                </CardTitle>
                <p className="text-muted-foreground text-sm">
                  Small retail & single-location pharmacies
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3 text-sm">
                  <p className="font-semibold">Includes:</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Prescription management</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>OTC & prescription sales (POS)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Basic inventory management</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Batch & expiry tracking</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Manual reorder alerts</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Basic dispensing records</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Thermal printer & barcode scanner support</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Single location</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Standard support</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="font-semibold mb-2">Limits:</p>
                    <p className="text-muted-foreground">
                      Up to 3 staff accounts
                    </p>
                    <p className="text-muted-foreground">Single store</p>
                    <p className="text-muted-foreground">
                      No advanced accounting
                    </p>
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
                  Professional Pharmacy
                </Badge>
              </div>
              <CardHeader className="pt-8 text-center">
                <CardTitle className="text-2xl">
                  Best for Growing Pharmacies
                </CardTitle>
                <p className="text-muted-foreground text-sm">
                  Growing & hospital outpatient pharmacies
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3 text-sm">
                  <p className="font-semibold">Everything in Starter, plus:</p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Full inventory intelligence</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Reorder level automation</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Expiry alerts (30 / 60 / 90 days)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Integrated accounting (sales & purchases)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Supplier & purchase order management</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Partial dispensing</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>EMR & Telemedicine prescription sync</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Role-based access control</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Advanced reports (sales, stock, profit)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Priority support</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="font-semibold mb-2">Limits:</p>
                    <p className="text-muted-foreground">
                      Up to 10 staff accounts
                    </p>
                    <p className="text-muted-foreground">Up to 3 locations</p>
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
                  Enterprise Pharmacy
                </Badge>
              </div>
              <CardHeader className="pt-8 text-center">
                <CardTitle className="text-2xl">
                  Best for Hospitals & Chains
                </CardTitle>
                <p className="text-muted-foreground text-sm">
                  Hospital pharmacies, chains & networks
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
                      <span>Multi-branch pharmacy management</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Central inventory & reporting</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Inpatient & outpatient workflows</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Insurance & billing integration</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Drug interaction & safety enforcement</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Hardware: Barcode & label printers</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Audit-ready compliance logs</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Custom workflows</span>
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
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm text-center">
                <Badge className="justify-center py-2">
                  Home delivery module
                </Badge>
                <Badge className="justify-center py-2">
                  Advanced insurance claims
                </Badge>
                <Badge className="justify-center py-2">
                  External accounting integrations
                </Badge>
                <Badge className="justify-center py-2">Custom reports</Badge>
                <Badge className="justify-center py-2">
                  On-premise deployment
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
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="w-full space-y-4">
              <AccordionItem value="item-1" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  Can VardRx work without a hospital EMR?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, VardRx can operate as a standalone pharmacy management
                  system without requiring a hospital EMR. It's perfect for
                  retail pharmacies and chain pharmacies that need a complete
                  POS, inventory, and accounting solution.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  Does VardRx support retail sales and OTC drugs?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, VardRx fully supports both prescription and
                  over-the-counter (OTC) sales. The integrated POS system
                  handles walk-in customers, prescription dispensing, and retail
                  sales seamlessly.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  Can it integrate with existing hospital systems?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, VardRx can integrate with existing hospital systems
                  through APIs. It also offers seamless integration with VardEMR
                  and VardMD Telemedicine for a complete healthcare ecosystem.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  Does it support multiple branches?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, VardRx Enterprise plan supports multi-branch pharmacy
                  management with centralized inventory visibility, reporting,
                  and control across all locations.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left">
                  What hardware is supported?
                </AccordionTrigger>
                <AccordionContent>
                  VardRx supports thermal receipt printers, barcode scanners,
                  barcode printers, and drug label printers. The system is
                  designed for fast checkout in retail pharmacy environments.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-24 bg-blue-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Modernize Your Pharmacy?
            </h2>
            <p className="text-lg md:text-xl text-blue-100">
              Join hospitals and pharmacies using VardRx to deliver safer,
              faster, and more efficient pharmaceutical services.
            </p>
            <p className="text-base text-blue-200">Start using VardRx today.</p>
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
