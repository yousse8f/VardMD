import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import {
  AlertTriangle,
  User,
  Clock,
  MapPin,
  Activity,
  Heart,
  Thermometer,
  Wind,
  Droplets,
  Brain,
  Phone,
  FileText,
  Stethoscope,
  Siren,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  Users
} from "lucide-react";
import { format } from "date-fns";

interface EmergencyRecordDetailViewProps {
  emergencyCase: {
    emergency: any;
    triage: any;
    status?: string;
    location?: string;
    assignedDoctor?: string;
  };
  onConvert: () => void;
  onClose: () => void;
}

export function EmergencyRecordDetailView({ 
  emergencyCase, 
  onConvert,
  onClose 
}: EmergencyRecordDetailViewProps) {
  const { emergency, triage, status, location } = emergencyCase;

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'bg-red-500 text-white border-red-600';
      case 'Urgent':
        return 'bg-amber-500 text-white border-amber-600';
      case 'Stable':
        return 'bg-green-500 text-white border-green-600';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getTimeElapsed = (arrivalTime: string) => {
    const arrival = new Date(arrivalTime);
    const now = new Date();
    const diff = Math.floor((now.getTime() - arrival.getTime()) / 1000 / 60);
    if (diff < 60) return `${diff} mins ago`;
    const hours = Math.floor(diff / 60);
    const mins = diff % 60;
    return `${hours}h ${mins}m ago`;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Critical Alert Banner */}
      {triage.severity === 'Critical' && (
        <Card className="border-2 border-red-500 dark:border-red-600 bg-red-50 dark:bg-red-950/30 animate-pulse">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
              <div>
                <p className="font-medium text-red-700 dark:text-red-300">
                  🚨 CRITICAL EMERGENCY - Immediate Attention Required
                </p>
                <p className="text-sm text-red-600 dark:text-red-400">
                  This patient requires urgent medical intervention
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Patient Overview Header */}
      <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10">
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            {/* Patient Photo */}
            <div className="flex-shrink-0">
              {emergency.photo ? (
                <img
                  src={emergency.photo}
                  alt={emergency.name}
                  className="h-28 w-28 rounded-full object-cover border-4 border-primary/20 shadow-lg"
                />
              ) : (
                <div className="h-28 w-28 rounded-full bg-muted flex items-center justify-center border-4 border-primary/20">
                  <User className="h-14 w-14 text-muted-foreground" />
                </div>
              )}
            </div>

            {/* Patient Info */}
            <div className="flex-1 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-medium mb-1">{emergency.name}</h2>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span className="font-mono text-sm">{emergency.tempId}</span>
                    <Badge variant="outline">Temporary Record</Badge>
                  </div>
                </div>
                <Badge className={`text-base px-4 py-2 ${getSeverityColor(triage.severity)}`}>
                  {triage.severity} Priority
                </Badge>
              </div>

              {/* Key Details Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <User className="h-3 w-3" />
                    Demographics
                  </div>
                  <p className="text-sm font-medium">
                    {emergency.sex} • ~{emergency.estimatedAge} years
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    Arrival Time
                  </div>
                  <p className="text-sm font-medium">
                    {format(new Date(emergency.arrivalTime), 'hh:mm a')}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {getTimeElapsed(emergency.arrivalTime)}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Siren className="h-3 w-3" />
                    Arrival Mode
                  </div>
                  <p className="text-sm font-medium">{emergency.arrivalMode}</p>
                </div>

                {location && (
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      Current Location
                    </div>
                    <p className="text-sm font-medium">{location}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Details & Vitals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Incident Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-500" />
              Incident Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Incident Type</label>
              <p className="font-medium mt-1">{emergency.incidentType}</p>
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Location of Incident</label>
              <p className="font-medium mt-1">{emergency.incidentLocation}</p>
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Chief Complaint</label>
              <p className="font-medium mt-1 text-red-600 dark:text-red-400">
                {emergency.chiefComplaint}
              </p>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Consciousness</label>
                <Badge variant="outline" className="mt-1 block w-fit">
                  {emergency.consciousnessLevel}
                </Badge>
              </div>

              <div>
                <label className="text-sm text-muted-foreground">Breathing</label>
                <Badge variant="outline" className="mt-1 block w-fit">
                  {emergency.breathingStatus}
                </Badge>
              </div>
            </div>

            {emergency.guardianContact && (
              <div>
                <label className="text-sm text-muted-foreground flex items-center gap-1">
                  <Phone className="h-3 w-3" />
                  Emergency Contact
                </label>
                <p className="font-medium mt-1">{emergency.guardianContact}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Vital Signs */}
        <Card className={
          triage.severity === 'Critical' 
            ? 'border-2 border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/20' 
            : triage.severity === 'Urgent'
            ? 'border-2 border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20'
            : 'border-2 border-green-300 dark:border-green-800 bg-green-50 dark:bg-green-950/20'
        }>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-red-500" />
              Vital Signs
              <Badge variant="outline" className="ml-auto text-xs">
                {format(new Date(triage.triageTime), 'hh:mm a')}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {/* Blood Pressure */}
              <div className="p-3 bg-background rounded-lg border">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Heart className="h-4 w-4 text-red-500" />
                  <span className="text-xs">Blood Pressure</span>
                </div>
                <p className="text-xl font-medium">{triage.vitals.bloodPressure}</p>
                <p className="text-xs text-muted-foreground">mmHg</p>
              </div>

              {/* Heart Rate */}
              <div className="p-3 bg-background rounded-lg border">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Activity className="h-4 w-4 text-pink-500" />
                  <span className="text-xs">Heart Rate</span>
                </div>
                <p className="text-xl font-medium">{triage.vitals.heartRate}</p>
                <p className="text-xs text-muted-foreground">bpm</p>
              </div>

              {/* Temperature */}
              <div className="p-3 bg-background rounded-lg border">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Thermometer className="h-4 w-4 text-orange-500" />
                  <span className="text-xs">Temperature</span>
                </div>
                <p className="text-xl font-medium">{triage.vitals.temperature}</p>
                <p className="text-xs text-muted-foreground">°C</p>
              </div>

              {/* SpO2 */}
              <div className="p-3 bg-background rounded-lg border">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Droplets className="h-4 w-4 text-blue-500" />
                  <span className="text-xs">SpO₂</span>
                </div>
                <p className="text-xl font-medium">{triage.vitals.spo2}</p>
                <p className="text-xs text-muted-foreground">%</p>
              </div>

              {/* Respiratory Rate */}
              <div className="p-3 bg-background rounded-lg border">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Wind className="h-4 w-4 text-cyan-500" />
                  <span className="text-xs">Respiratory Rate</span>
                </div>
                <p className="text-xl font-medium">{triage.vitals.respiratoryRate}</p>
                <p className="text-xs text-muted-foreground">/min</p>
              </div>

              {/* GCS */}
              {triage.vitals.gcs && (
                <div className="p-3 bg-background rounded-lg border">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Brain className="h-4 w-4 text-purple-500" />
                    <span className="text-xs">GCS</span>
                  </div>
                  <p className="text-xl font-medium">{triage.vitals.gcs}</p>
                  <p className="text-xs text-muted-foreground">/15</p>
                </div>
              )}
            </div>

            {/* Pain Level */}
            <div className="mt-4 p-3 bg-background rounded-lg border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Pain Level</span>
                <Badge variant="destructive">{triage.painLevel}/10</Badge>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-red-500 transition-all duration-500"
                  style={{ width: `${(parseInt(triage.painLevel) / 10) * 100}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Clinical Assessment */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Stethoscope className="h-5 w-5 text-primary" />
            Triage Assessment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Symptoms */}
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Presenting Symptoms</label>
            <div className="flex flex-wrap gap-2">
              {triage.symptoms.map((symptom: string, index: number) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {symptom}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          {/* Nurse Assessment */}
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Nurse Assessment</label>
            <p className="text-sm leading-relaxed p-3 bg-muted/50 rounded-lg border">
              {triage.nurseAssessment}
            </p>
          </div>

          {/* Immediate Actions */}
          {triage.immediateActions && triage.immediateActions.length > 0 && (
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">
                Immediate Actions Taken
              </label>
              <div className="space-y-2">
                {triage.immediateActions.map((action: string, index: number) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>{action}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Triage Nurse */}
          <div className="flex items-center gap-2 p-3 bg-primary/5 rounded-lg border border-primary/20">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm">
              <span className="text-muted-foreground">Assessed by:</span>{' '}
              <span className="font-medium">{triage.nurseName}</span>
              {' • '}
              <span className="text-xs text-muted-foreground">
                {format(new Date(triage.triageTime), 'PPp')}
              </span>
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3 sticky bottom-0 bg-background p-4 border-t shadow-lg rounded-t-lg">
        <Button
          onClick={onConvert}
          className="flex-1 bg-primary hover:bg-primary-hover"
          size="lg"
        >
          <FileText className="h-5 w-5 mr-2" />
          Convert to Permanent MRN
        </Button>
        <Button
          onClick={onClose}
          variant="outline"
          size="lg"
        >
          Close
        </Button>
      </div>
    </div>
  );
}
