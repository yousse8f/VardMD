import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { 
  FileText, 
  FlaskConical, 
  Scan, 
  Pill,
  ArrowRight,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { EncountersList } from "./health/EncountersList";
import { LabsList } from "./health/LabsList";
import { ImagingList } from "./health/ImagingList";
import { PrescriptionsList } from "./health/PrescriptionsList";

type HealthSection = 'overview' | 'encounters' | 'labs' | 'imaging' | 'prescriptions';

export function MyHealth() {
  const [activeSection, setActiveSection] = useState<HealthSection>('overview');

  // Mock data for overview cards
  const healthSummary = {
    lastConsultation: {
      date: "15 Aug 2025",
      provider: "Dr. Adebayo Okafor",
      specialty: "Cardiology",
      summary: "Routine cardiac check-up. Blood pressure stable."
    },
    pendingResults: {
      labs: 1,
      imaging: 0
    },
    activeRx: 3,
    notifications: [
      { type: "lab", message: "CBC results available", urgent: false },
      { type: "prescription", message: "Lisinopril ready for pickup", urgent: true }
    ]
  };

  if (activeSection !== 'overview') {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={() => setActiveSection('overview')}
            className="gap-2"
          >
            ← Back to My Health
          </Button>
        </div>
        
        {activeSection === 'encounters' && <EncountersList />}
        {activeSection === 'labs' && <LabsList />}
        {activeSection === 'imaging' && <ImagingList />}
        {activeSection === 'prescriptions' && <PrescriptionsList />}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1>My Health</h1>
        <p className="text-muted-foreground">Your medical records and results, all in one place.</p>
      </div>

      {/* Notifications Bar */}
      {healthSummary.notifications.length > 0 && (
        <div className="space-y-2">
          {healthSummary.notifications.map((notification, index) => (
            <div 
              key={index}
              className={`flex items-center gap-3 p-3 rounded-lg border ${
                notification.urgent ? 'bg-orange-50 border-orange-200' : 'bg-blue-50 border-blue-200'
              }`}
            >
              {notification.urgent ? (
                <AlertCircle className="h-4 w-4 text-orange-600" />
              ) : (
                <CheckCircle className="h-4 w-4 text-blue-600" />
              )}
              <span className="flex-1">{notification.message}</span>
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-1"
                onClick={() => {
                  if (notification.type === 'lab') {
                    setActiveSection('labs');
                  } else if (notification.type === 'prescription') {
                    setActiveSection('prescriptions');
                  }
                }}
              >
                View <ArrowRight className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Last Consultation Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Recent Consultation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-medium">{healthSummary.lastConsultation.provider}</p>
              <p className="text-sm text-muted-foreground">{healthSummary.lastConsultation.specialty}</p>
            </div>
            <Badge variant="secondary">{healthSummary.lastConsultation.date}</Badge>
          </div>
          <p className="text-sm">{healthSummary.lastConsultation.summary}</p>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setActiveSection('encounters')}
            className="gap-2"
          >
            View All Consultations <ArrowRight className="h-3 w-3" />
          </Button>
        </CardContent>
      </Card>

      {/* Health Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Encounters Card */}
        <Card className="cursor-pointer hover:shadow-lg transition-all border border-teal-200 bg-gradient-to-br from-teal-50/80 to-cyan-50/50" onClick={() => setActiveSection('encounters')}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-teal-900">
              <FileText className="h-5 w-5 text-teal-600" />
              Encounters
            </CardTitle>
            <CardDescription className="text-teal-700">Consultation summaries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-semibold text-teal-900">12</p>
                <p className="text-xs text-teal-600 font-medium">Total visits</p>
              </div>
              <ArrowRight className="h-4 w-4 text-teal-600" />
            </div>
          </CardContent>
        </Card>

        {/* Labs Card */}
        <Card className="cursor-pointer hover:shadow-lg transition-all border border-emerald-200 bg-gradient-to-br from-emerald-50/80 to-green-50/50" onClick={() => setActiveSection('labs')}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-emerald-900">
              <FlaskConical className="h-5 w-5 text-emerald-600" />
              Labs
            </CardTitle>
            <CardDescription className="text-emerald-700">Test results & orders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-semibold text-emerald-900">8</p>
                  {healthSummary.pendingResults.labs > 0 && (
                    <Badge variant="secondary" className="bg-orange-100 text-orange-700 border border-orange-300">
                      {healthSummary.pendingResults.labs} new
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-emerald-600 font-medium">Lab tests</p>
              </div>
              <ArrowRight className="h-4 w-4 text-emerald-600" />
            </div>
          </CardContent>
        </Card>

        {/* Imaging Card */}
        <Card className="cursor-pointer hover:shadow-lg transition-all border border-violet-200 bg-gradient-to-br from-violet-50/80 to-purple-50/50" onClick={() => setActiveSection('imaging')}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-violet-900">
              <Scan className="h-5 w-5 text-violet-600" />
              Imaging
            </CardTitle>
            <CardDescription className="text-violet-700">Scans & radiology</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-semibold text-violet-900">5</p>
                <p className="text-xs text-violet-600 font-medium">Imaging studies</p>
              </div>
              <ArrowRight className="h-4 w-4 text-violet-600" />
            </div>
          </CardContent>
        </Card>

        {/* Prescriptions Card */}
        <Card className="cursor-pointer hover:shadow-lg transition-all border border-amber-200 bg-gradient-to-br from-amber-50/80 to-orange-50/50" onClick={() => setActiveSection('prescriptions')}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-amber-900">
              <Pill className="h-5 w-5 text-amber-600" />
              Prescriptions
            </CardTitle>
            <CardDescription className="text-amber-700">Medications & refills</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-semibold text-amber-900">{healthSummary.activeRx}</p>
                  <Badge variant="secondary" className="bg-green-100 text-green-700 border border-green-300">
                    Active
                  </Badge>
                </div>
                <p className="text-xs text-amber-600 font-medium">Prescriptions</p>
              </div>
              <ArrowRight className="h-4 w-4 text-amber-600" />
            </div>
          </CardContent>
        </Card>

      </div>

    </div>
  );
}