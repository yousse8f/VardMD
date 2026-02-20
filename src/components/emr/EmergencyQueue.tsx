import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  AlertTriangle, 
  Clock, 
  Activity,
  ArrowRight,
  User
} from "lucide-react";
import { EmergencyPatientData } from "./EmergencyIntakeModal";
import { TriageData } from "./EmergencyTriageScreen";
import { format } from "date-fns";

interface EmergencyCase {
  emergency: EmergencyPatientData;
  triage: TriageData;
}

interface EmergencyQueueProps {
  emergencyCases: EmergencyCase[];
  onStartConsultation: (emergencyCase: EmergencyCase) => void;
}

export function EmergencyQueue({ emergencyCases, onStartConsultation }: EmergencyQueueProps) {
  const criticalCases = emergencyCases.filter(c => c.triage.severity === 'Critical');
  const urgentCases = emergencyCases.filter(c => c.triage.severity === 'Urgent');
  const stableCases = emergencyCases.filter(c => c.triage.severity === 'Stable');

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return <Badge className="bg-red-500 hover:bg-red-600 text-white">🟥 Critical</Badge>;
      case 'Urgent':
        return <Badge className="bg-amber-500 hover:bg-amber-600 text-white">🟨 Urgent</Badge>;
      case 'Stable':
        return <Badge className="bg-green-500 hover:bg-green-600 text-white">🟩 Stable</Badge>;
      default:
        return <Badge variant="outline">{severity}</Badge>;
    }
  };

  const getTimeElapsed = (arrivalTime: string) => {
    const arrival = new Date(arrivalTime);
    const now = new Date();
    const diff = Math.floor((now.getTime() - arrival.getTime()) / 1000 / 60);
    return `${diff} mins ago`;
  };

  const EmergencyCaseRow = ({ emergencyCase }: { emergencyCase: EmergencyCase }) => {
    const { emergency, triage } = emergencyCase;
    
    return (
      <div 
        className={`p-4 border-2 rounded-lg hover:shadow-md transition-all ${
          triage.severity === 'Critical' 
            ? 'border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/20 animate-pulse' 
            : triage.severity === 'Urgent'
            ? 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20'
            : 'border-green-300 dark:border-green-800 bg-green-50 dark:bg-green-950/20'
        }`}
      >
        <div className="flex items-center gap-4">
          {/* Patient Photo */}
          <div className="flex-shrink-0">
            {emergency.photo ? (
              <img
                src={emergency.photo}
                alt={emergency.name}
                className="h-16 w-16 rounded-full object-cover border-2 border-background"
              />
            ) : (
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                <User className="h-8 w-8 text-muted-foreground" />
              </div>
            )}
          </div>

          {/* Patient Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <h4 className="font-medium">{emergency.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {emergency.tempId} • {emergency.sex} • ~{emergency.estimatedAge} years
                </p>
              </div>
              {getSeverityBadge(triage.severity)}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
              <div>
                <span className="text-muted-foreground">Arrival:</span>
                <p className="font-medium">{getTimeElapsed(emergency.arrivalTime)}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Mode:</span>
                <p className="font-medium">{emergency.arrivalMode}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Incident:</span>
                <p className="font-medium">{emergency.incidentType}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Assigned Nurse:</span>
                <p className="font-medium">{triage.nurseName}</p>
              </div>
            </div>

            {/* Vitals Summary */}
            <div className="flex flex-wrap gap-2 mt-2">
              {triage.vitals.bloodPressure && (
                <Badge variant="outline" className="text-xs">
                  BP: {triage.vitals.bloodPressure}
                </Badge>
              )}
              {triage.vitals.heartRate && (
                <Badge variant="outline" className="text-xs">
                  HR: {triage.vitals.heartRate} bpm
                </Badge>
              )}
              {triage.vitals.temperature && (
                <Badge variant="outline" className="text-xs">
                  Temp: {triage.vitals.temperature}°C
                </Badge>
              )}
              {triage.vitals.spo2 && (
                <Badge variant="outline" className="text-xs">
                  SpO₂: {triage.vitals.spo2}%
                </Badge>
              )}
            </div>
          </div>

          {/* Action Button */}
          <div className="flex-shrink-0">
            <Button
              onClick={() => onStartConsultation(emergencyCase)}
              className={
                triage.severity === 'Critical'
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-primary hover:bg-primary-hover'
              }
            >
              Start Consultation
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header with Critical Alert */}
      {criticalCases.length > 0 && (
        <Card className="border-2 border-red-500 dark:border-red-600 bg-red-50 dark:bg-red-950/30 animate-pulse">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-red-700 dark:text-red-300">
              <AlertTriangle className="h-5 w-5" />
              {criticalCases.length} Critical Case{criticalCases.length !== 1 ? 's' : ''} Require Immediate Attention
            </CardTitle>
          </CardHeader>
        </Card>
      )}

      {/* No Emergency Cases */}
      {emergencyCases.length === 0 && (
        <Card>
          <CardContent className="py-12">
            <div className="text-center text-muted-foreground">
              <Activity className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No emergency cases in queue</p>
              <p className="text-sm mt-1">All clear - no active emergencies</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Critical Cases */}
      {criticalCases.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500 animate-pulse" />
            <h3 className="font-medium text-red-700 dark:text-red-300">
              Critical ({criticalCases.length})
            </h3>
          </div>
          {criticalCases.map((emergencyCase, index) => (
            <EmergencyCaseRow key={index} emergencyCase={emergencyCase} />
          ))}
        </div>
      )}

      {/* Urgent Cases */}
      {urgentCases.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-amber-500" />
            <h3 className="font-medium text-amber-700 dark:text-amber-300">
              Urgent ({urgentCases.length})
            </h3>
          </div>
          {urgentCases.map((emergencyCase, index) => (
            <EmergencyCaseRow key={index} emergencyCase={emergencyCase} />
          ))}
        </div>
      )}

      {/* Stable Cases */}
      {stableCases.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-green-500" />
            <h3 className="font-medium text-green-700 dark:text-green-300">
              Stable ({stableCases.length})
            </h3>
          </div>
          {stableCases.map((emergencyCase, index) => (
            <EmergencyCaseRow key={index} emergencyCase={emergencyCase} />
          ))}
        </div>
      )}
    </div>
  );
}
