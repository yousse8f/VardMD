import { createContext, useContext, useState, ReactNode } from 'react';
import { EmergencyPatientData } from './EmergencyIntakeModal';
import { TriageData } from './EmergencyTriageScreen';

interface EmergencyCase {
  emergency: EmergencyPatientData;
  triage: TriageData;
  assignedDoctor?: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Admitted';
  location?: string;
  startTime?: string;
}

interface EmergencyContextType {
  emergencyCases: EmergencyCase[];
  addEmergencyCase: (emergencyCase: EmergencyCase) => void;
  updateEmergencyCase: (tempId: string, updates: Partial<EmergencyCase>) => void;
  removeEmergencyCase: (tempId: string) => void;
  getEmergencyCase: (tempId: string) => EmergencyCase | undefined;
}

const EmergencyContext = createContext<EmergencyContextType | undefined>(undefined);

export function EmergencyProvider({ children }: { children: ReactNode }) {
  const [emergencyCases, setEmergencyCases] = useState<EmergencyCase[]>([
    // Mock emergency cases for demonstration
    {
      emergency: {
        tempId: 'TEMP-2025-00034',
        name: 'Unknown Male Patient',
        estimatedAge: 35,
        sex: 'Male',
        arrivalMode: 'Ambulance',
        arrivalTime: new Date(Date.now() - 45 * 60000).toISOString(),
        incidentType: 'Road Traffic Accident',
        incidentLocation: 'Third Mainland Bridge, Lagos',
        chiefComplaint: 'Multiple injuries from motorcycle accident',
        consciousnessLevel: 'Unconscious',
        breathingStatus: 'Labored',
        guardianContact: 'Contact found: +234 805 123 4567',
        photo: 'https://images.unsplash.com/photo-1623261887327-c1d2d2ad0137?w=400'
      },
      triage: {
        tempId: 'TEMP-2025-00034',
        severity: 'Critical',
        vitals: {
          bloodPressure: '90/60',
          heartRate: '115',
          respiratoryRate: '28',
          temperature: '36.2',
          spo2: '89',
          gcs: '8'
        },
        painLevel: '9',
        symptoms: ['Severe head trauma', 'Multiple lacerations', 'Possible internal bleeding'],
        nurseAssessment: 'Patient requires immediate surgical intervention. Glasgow Coma Scale 8/15. Multiple contusions visible. Possible rib fractures.',
        nurseName: 'Nurse Grace Obi',
        triageTime: new Date(Date.now() - 40 * 60000).toISOString(),
        immediateActions: ['Oxygen therapy', 'IV line established', 'Cervical spine immobilization']
      },
      status: 'Pending',
      location: 'Emergency Bay 1'
    },
    {
      emergency: {
        tempId: 'TEMP-2025-00035',
        name: 'Aisha Mohammed',
        estimatedAge: 28,
        sex: 'Female',
        arrivalMode: 'Walk-in',
        arrivalTime: new Date(Date.now() - 25 * 60000).toISOString(),
        incidentType: 'Medical Emergency',
        incidentLocation: 'Home - Surulere, Lagos',
        chiefComplaint: 'Severe chest pain and difficulty breathing',
        consciousnessLevel: 'Alert',
        breathingStatus: 'Labored',
        guardianContact: 'Husband: Ibrahim Mohammed +234 803 987 6543',
        photo: 'https://images.unsplash.com/photo-1631558554226-fb65b25aa939?w=400'
      },
      triage: {
        tempId: 'TEMP-2025-00035',
        severity: 'Urgent',
        vitals: {
          bloodPressure: '165/105',
          heartRate: '98',
          respiratoryRate: '24',
          temperature: '37.1',
          spo2: '92',
          gcs: '15'
        },
        painLevel: '8',
        symptoms: ['Chest pain', 'Dyspnea', 'Diaphoresis', 'Nausea'],
        nurseAssessment: 'Patient presents with acute chest pain radiating to left arm. Elevated BP. Possible cardiac event - ECG ordered.',
        nurseName: 'Nurse Joy Adekunle',
        triageTime: new Date(Date.now() - 20 * 60000).toISOString(),
        immediateActions: ['ECG performed', 'Aspirin 300mg given', 'Cardiac monitoring']
      },
      status: 'Pending',
      location: 'Emergency Bay 2'
    },
    {
      emergency: {
        tempId: 'TEMP-2025-00036',
        name: 'Chidi Okafor',
        estimatedAge: 42,
        sex: 'Male',
        arrivalMode: 'Private Vehicle',
        arrivalTime: new Date(Date.now() - 15 * 60000).toISOString(),
        incidentType: 'Trauma',
        incidentLocation: 'Construction Site - Lekki',
        chiefComplaint: 'Fall from height with leg injury',
        consciousnessLevel: 'Alert',
        breathingStatus: 'Normal',
        guardianContact: 'Wife: Ngozi Okafor +234 807 654 3210',
        photo: 'https://images.unsplash.com/photo-1631558554184-319c88f4f8a4?w=400'
      },
      triage: {
        tempId: 'TEMP-2025-00036',
        severity: 'Stable',
        vitals: {
          bloodPressure: '130/85',
          heartRate: '88',
          respiratoryRate: '18',
          temperature: '36.8',
          spo2: '97',
          gcs: '15'
        },
        painLevel: '7',
        symptoms: ['Right leg pain', 'Swelling', 'Unable to bear weight'],
        nurseAssessment: 'Obvious deformity right lower leg. Possible fracture. Neurovascular status intact distally. X-ray ordered.',
        nurseName: 'Nurse Blessing Nwosu',
        triageTime: new Date(Date.now() - 10 * 60000).toISOString(),
        immediateActions: ['Leg immobilized', 'Pain medication given', 'X-ray ordered']
      },
      status: 'Pending',
      location: 'Emergency Bay 3'
    }
  ]);

  const addEmergencyCase = (emergencyCase: EmergencyCase) => {
    setEmergencyCases(prev => [...prev, emergencyCase]);
  };

  const updateEmergencyCase = (tempId: string, updates: Partial<EmergencyCase>) => {
    setEmergencyCases(prev => 
      prev.map(ec => ec.emergency.tempId === tempId ? { ...ec, ...updates } : ec)
    );
  };

  const removeEmergencyCase = (tempId: string) => {
    setEmergencyCases(prev => prev.filter(ec => ec.emergency.tempId !== tempId));
  };

  const getEmergencyCase = (tempId: string) => {
    return emergencyCases.find(ec => ec.emergency.tempId === tempId);
  };

  return (
    <EmergencyContext.Provider 
      value={{ 
        emergencyCases, 
        addEmergencyCase, 
        updateEmergencyCase, 
        removeEmergencyCase,
        getEmergencyCase 
      }}
    >
      {children}
    </EmergencyContext.Provider>
  );
}

export function useEmergency() {
  const context = useContext(EmergencyContext);
  if (context === undefined) {
    throw new Error('useEmergency must be used within an EmergencyProvider');
  }
  return context;
}
