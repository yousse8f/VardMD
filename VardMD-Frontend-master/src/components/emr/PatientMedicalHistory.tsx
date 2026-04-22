import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Users,
  Building2,
  AlertTriangle,
  Plus,
  ChevronDown,
  ChevronUp,
  User,
  Calendar,
  Clock,
  LayoutGrid,
  LayoutList,
  Activity,
  FileText,
  TestTube,
  Pill,
  Stethoscope,
  FileBarChart,
  Receipt
} from "lucide-react";
import { AllergiesSection } from "./medical-history/AllergiesSection";
import { DiagnosisSection } from "./medical-history/DiagnosisSection";
import { TreatmentPlanSection } from "./medical-history/TreatmentPlanSection";
import { ProceduresSection } from "./medical-history/ProceduresSection";
import { VitalsSection } from "./medical-history/VitalsSection";
import { MedicalDocumentsSection } from "./medical-history/MedicalDocumentsSection";
import { LatestVitalsSection } from "./medical-history/LatestVitalsSection";
import { MedicalReportsSection } from "./medical-history/MedicalReportsSection";
import { InvestigationsSection } from "./medical-history/InvestigationsSection";
import { PresentationsSection } from "./medical-history/PresentationsSection";
import { ClinicalNotesSection } from "./medical-history/ClinicalNotesSection";
import { InvoicesSection } from "./medical-history/InvoicesSection";
import { AdmissionsSection } from "./medical-history/AdmissionsSection";
import { DischargeSection } from "./medical-history/DischargeSection";
import { TransferSection } from "./medical-history/TransferSection";
import { MedicalHistoryBreadcrumb } from "./MedicalHistoryBreadcrumb";
import { ScrollToTopButton } from "./ScrollToTopButton";

interface Patient {
  id: string;
  mrn: string;
  name: string;
  age: number;
  gender: 'M' | 'F';
  photo: string;
  lastVisit: string;
  allergies: string[];
  familyId?: string;
  organizationId?: string;
}

interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  mrn: string;
}

interface Organization {
  id: string;
  name: string;
  memberCount: number;
}

interface PatientMedicalHistoryProps {
  onEnableMedicalHistorySidebar?: () => void;
  activeSection?: string;
  patientData?: {
    id: string;
    mrn: string;
    name: string;
    age: number;
    sex: 'Male' | 'Female';
    dateOfBirth: string;
    phone: string;
    email: string;
    address: string;
    bloodGroup: string;
    lastEncounter: string;
    totalEncounters: number;
    status: 'Active' | 'Inactive';
  };
  showBackButton?: boolean;
  onBack?: () => void;
}

// Helper function to add active section class
const getSectionClassName = (sectionId: string, activeSection?: string) => {
  return sectionId === activeSection ? 'transition-all duration-300' : '';
};

export function PatientMedicalHistory({ 
  onEnableMedicalHistorySidebar, 
  activeSection, 
  patientData,
  showBackButton = true,
  onBack
}: PatientMedicalHistoryProps = {}) {
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'individual' | 'family' | 'organization'>('individual');
  const [displayStyle, setDisplayStyle] = useState<'cards' | 'table'>('cards');
  const [familyOrgSearchQuery, setFamilyOrgSearchQuery] = useState(''); // Search for family/org members
  const [selectedFamilyOrgPatient, setSelectedFamilyOrgPatient] = useState<Patient | null>(null); // Selected patient from family/org view

  // If patientData is provided (from Patient List), convert and set as selected patient
  useEffect(() => {
    if (patientData) {
      const convertedPatient: Patient = {
        id: patientData.id,
        mrn: patientData.mrn,
        name: patientData.name,
        age: patientData.age,
        gender: patientData.sex === 'Male' ? 'M' : 'F',
        photo: patientData.sex === 'Male' 
          ? 'https://images.unsplash.com/photo-1719257751404-1dea075324bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
          : 'https://images.unsplash.com/photo-1652471949169-9c587e8898cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        lastVisit: patientData.lastEncounter,
        allergies: [], // Would come from actual patient data
        familyId: undefined,
        organizationId: undefined
      };
      setSelectedPatient(convertedPatient);
      setSidebarVisible(false); // Hide sidebar when viewing from Patient List
    }
  }, [patientData]);

  // Mock patients data - in production this would come from API/database
  const patients: Patient[] = [
    {
      id: "PT-001",
      mrn: "009874",
      name: "Adebayo Ogunlesi",
      age: 45,
      gender: "M",
      photo: "https://images.unsplash.com/photo-1719257751404-1dea075324bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      lastVisit: "2025-09-15",
      allergies: ["Penicillin", "Aspirin"],
      familyId: "FAM-001",
      organizationId: "ORG-001"
    },
    {
      id: "PT-002",
      mrn: "009875",
      name: "Chiamaka Nwosu",
      age: 32,
      gender: "F",
      photo: "https://images.unsplash.com/photo-1652471949169-9c587e8898cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      lastVisit: "2025-09-10",
      allergies: [],
      familyId: "FAM-002",
      organizationId: "ORG-001"
    },
    {
      id: "PT-003",
      mrn: "009876",
      name: "Oluwaseun Adeyemi",
      age: 28,
      gender: "M",
      photo: "https://images.unsplash.com/photo-1668752600261-e56e7f3780b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      lastVisit: "2025-09-12",
      allergies: ["Sulfa drugs"],
      familyId: "FAM-003",
      organizationId: "ORG-002"
    },
    {
      id: "PT-004",
      mrn: "009877",
      name: "Fatima Bello",
      age: 51,
      gender: "F",
      photo: "https://images.unsplash.com/photo-1668752741330-8adc5cef7485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      lastVisit: "2025-09-08",
      allergies: ["Latex"],
      familyId: "FAM-004"
    },
    {
      id: "PT-005",
      mrn: "009878",
      name: "Emeka Okafor",
      age: 39,
      gender: "M",
      photo: "https://images.unsplash.com/photo-1716355403737-aa10ebf96f3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      lastVisit: "2025-09-14",
      allergies: ["Peanuts", "Shellfish"],
      familyId: "FAM-001",
      organizationId: "ORG-001"
    }
  ];

  // Mock family members - in production from database
  const familyMembers: FamilyMember[] = [
    { id: "PT-001", name: "Adebayo Ogunlesi", relationship: "Self", mrn: "009874" },
    { id: "PT-005", name: "Emeka Okafor", relationship: "Brother", mrn: "009878" }
  ];

  // Mock organizations
  const organizations: Organization[] = [
    { id: "ORG-001", name: "First Bank Nigeria Plc", memberCount: 234 },
    { id: "ORG-002", name: "Dangote Group", memberCount: 156 }
  ];

  // Filter patients based on search
  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.mrn.includes(searchQuery)
  );

  const handlePatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
    setSelectedFamilyOrgPatient(null); // Reset family/org patient selection
    setFamilyOrgSearchQuery(''); // Reset family/org search
    
    // Enable medical history sidebar when a patient is selected
    if (onEnableMedicalHistorySidebar) {
      onEnableMedicalHistorySidebar();
    }
  };

  const getCurrentFamilyMembers = () => {
    if (!selectedPatient || !selectedPatient.familyId) return [];
    return familyMembers;
  };

  // Get full patient data for family members
  const getFamilyMemberPatients = () => {
    if (!selectedPatient || !selectedPatient.familyId) return [];
    return patients.filter(p => p.familyId === selectedPatient.familyId);
  };

  // Get full patient data for organization members
  const getOrganizationMemberPatients = () => {
    if (!selectedPatient || !selectedPatient.organizationId) return [];
    return patients.filter(p => p.organizationId === selectedPatient.organizationId);
  };

  // Filter family/org members based on search
  const filteredFamilyOrgPatients = () => {
    const members = viewMode === 'family' ? getFamilyMemberPatients() : getOrganizationMemberPatients();
    if (!familyOrgSearchQuery) return members;
    
    return members.filter(patient =>
      patient.name.toLowerCase().includes(familyOrgSearchQuery.toLowerCase()) ||
      patient.mrn.includes(familyOrgSearchQuery)
    );
  };

  const handleFamilyOrgPatientSelect = (patient: Patient) => {
    setSelectedFamilyOrgPatient(patient);
    
    // Enable medical history sidebar when viewing family/org patient
    if (onEnableMedicalHistorySidebar) {
      onEnableMedicalHistorySidebar();
    }
  };

  const handleBackToGroupView = () => {
    setSelectedFamilyOrgPatient(null);
    setFamilyOrgSearchQuery('');
  };

  const getCurrentOrganization = () => {
    if (!selectedPatient || !selectedPatient.organizationId) return null;
    return organizations.find(org => org.id === selectedPatient.organizationId);
  };

  return (
    <div className="flex h-screen bg-muted/30 dark:bg-background">
      {/* Sidebar - Patient List */}
      {!patientData && (
        <div
          className={`bg-card border-r border-border transition-all duration-300 ${
            sidebarVisible ? 'w-80' : 'w-0'
          } overflow-hidden`}
        >
          <div className="p-4 border-b border-border">
            {/* Back Button for standalone mode */}
            {showBackButton && onBack && (
              <div className="mb-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onBack}
                  className="gap-2 hover:bg-primary/10 transition-colors w-full justify-start"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back to Dashboard
                </Button>
              </div>
            )}
            <h2 className="font-semibold mb-3">Patient List</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <ScrollArea className="h-[calc(100vh-120px)]">
            <div className="p-2 space-y-1">
              {filteredPatients.map((patient) => (
                <button
                  key={patient.id}
                  onClick={() => handlePatientSelect(patient)}
                  className={`w-full p-3 rounded-lg text-left transition-colors ${
                    selectedPatient?.id === patient.id
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={patient.photo} alt={patient.name} />
                      <AvatarFallback>{patient.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{patient.name}</p>
                      <p className="text-xs opacity-80 truncate">MRN: {patient.mrn}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>
      )}

      {/* Toggle Sidebar Button */}
      {!patientData && (
        <button
          onClick={() => setSidebarVisible(!sidebarVisible)}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-card border border-border rounded-r-lg p-2 hover:bg-muted transition-colors z-10"
          style={{ left: sidebarVisible ? '320px' : '0' }}
        >
          {sidebarVisible ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </button>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {selectedPatient ? (
          <>
            {/* Patient Header */}
            <div className="bg-card border-b border-border p-6 flex-shrink-0">
              {/* Back Button */}
              {showBackButton && patientData && (
                <div className="mb-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      if (onBack) {
                        onBack();
                      } else {
                        window.history.back();
                      }
                    }}
                    className="gap-2 hover:bg-primary/10 transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Back to Patient List
                  </Button>
                </div>
              )}
              
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={selectedPatient.photo} alt={selectedPatient.name} />
                    <AvatarFallback>{selectedPatient.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h1 className="text-2xl font-semibold mb-1">{selectedPatient.name}</h1>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>MRN: <span className="font-medium text-foreground">{selectedPatient.mrn}</span></span>
                      <Badge variant="outline">{selectedPatient.age} years • {selectedPatient.gender}</Badge>
                      <span>Last Visit: {new Date(selectedPatient.lastVisit).toLocaleDateString('en-NG', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-2">
                        <Stethoscope className="h-4 w-4 text-primary" />
                        <span className="text-sm">
                          <span className="text-muted-foreground">Attending Doctor:</span>{' '}
                          <span className="font-medium text-foreground">Dr. Adebayo Ogundimu</span>
                        </span>
                      </div>
                      {selectedPatient.allergies.length > 0 && (
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                          <span className="text-sm text-red-600 dark:text-red-400 font-medium">
                            Allergies: {selectedPatient.allergies.join(', ')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center space-x-4">
                  {/* Display Style Toggle */}
                  <div className="flex items-center space-x-2">
                    <Button
                      variant={displayStyle === 'cards' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setDisplayStyle('cards')}
                    >
                      <LayoutGrid className="h-4 w-4 mr-2" />
                      Cards
                    </Button>
                    <Button
                      variant={displayStyle === 'table' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setDisplayStyle('table')}
                    >
                      <LayoutList className="h-4 w-4 mr-2" />
                      Table
                    </Button>
                  </div>

                  {/* View Mode Selector */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">View Records By:</label>
                    <Select value={viewMode} onValueChange={(v) => setViewMode(v as any)}>
                      <SelectTrigger className="w-[200px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="individual">
                          <div className="flex items-center">
                            <User className="h-4 w-4 mr-2" />
                            Individual
                          </div>
                        </SelectItem>
                        {selectedPatient.familyId && (
                          <SelectItem value="family">
                            <div className="flex items-center">
                              <Users className="h-4 w-4 mr-2" />
                              Family ({familyMembers.length} members)
                            </div>
                          </SelectItem>
                        )}
                        {selectedPatient.organizationId && (
                          <SelectItem value="organization">
                            <div className="flex items-center">
                              <Building2 className="h-4 w-4 mr-2" />
                              Organization
                            </div>
                          </SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

            </div>

            {/* Medical History Sections or Family/Organization View */}
            <div className="flex-1 overflow-y-auto">
              {/* Breadcrumb */}
              <MedicalHistoryBreadcrumb 
                patientName={selectedFamilyOrgPatient?.name || selectedPatient.name} 
                activeSection={activeSection}
              />
              
              {viewMode === 'individual' ? (
                // Individual view - show medical history sections
                <div className="p-6 space-y-4">
                  {/* Latest Vitals - New Section */}
                  <div id="latest-vitals">
                    <LatestVitalsSection patientId={selectedPatient.id} displayStyle={displayStyle} />
                  </div>
                  
                  {/* Medical Reports - New Section */}
                  <div id="medical-reports">
                    <MedicalReportsSection patientId={selectedPatient.id} displayStyle={displayStyle} />
                  </div>
                  
                  {/* Investigations - New Section */}
                  <div id="investigations">
                    <InvestigationsSection patientId={selectedPatient.id} displayStyle={displayStyle} />
                  </div>
                  
                  {/* Presentations (Drug Orders) - New Section */}
                  <div id="prescriptions">
                    <PresentationsSection patientId={selectedPatient.id} displayStyle={displayStyle} />
                  </div>
                  
                  {/* Clinical Notes (CEAPA) - New Section */}
                  <div id="clinical-notes">
                    <ClinicalNotesSection patientId={selectedPatient.id} displayStyle={displayStyle} />
                  </div>
                  
                  {/* Navigator Section - Admissions */}
                  <div id="admissions">
                    <AdmissionsSection patientId={selectedPatient.id} displayStyle={displayStyle} />
                  </div>
                  
                  {/* Navigator Section - Discharge */}
                  <div id="discharge">
                    <DischargeSection patientId={selectedPatient.id} displayStyle={displayStyle} />
                  </div>
                  
                  {/* Navigator Section - Transfer */}
                  <div id="transfer">
                    <TransferSection patientId={selectedPatient.id} displayStyle={displayStyle} />
                  </div>
                  
                  {/* Existing Sections */}
                  <div id="allergies">
                    <AllergiesSection patientId={selectedPatient.id} />
                  </div>
                  
                  <div id="diagnosis">
                    <DiagnosisSection patientId={selectedPatient.id} />
                  </div>
                  
                  <div id="treatment-plans">
                    <TreatmentPlanSection patientId={selectedPatient.id} />
                  </div>
                  
                  <div id="procedures">
                    <ProceduresSection patientId={selectedPatient.id} />
                  </div>
                  
                  <div id="vitals">
                    <VitalsSection patientId={selectedPatient.id} />
                  </div>
                  
                  <div id="medical-documents">
                    <MedicalDocumentsSection patientId={selectedPatient.id} />
                  </div>
                  
                  {/* Invoices - New Section */}
                  <div id="invoices">
                    <InvoicesSection patientId={selectedPatient.id} displayStyle={displayStyle} />
                  </div>
                </div>
              ) : selectedFamilyOrgPatient ? (
                // Family/Organization view - showing selected patient's full medical records
                <div className="p-6 space-y-4">
                  {/* Back button */}
                  <div className="flex items-center space-x-2 mb-4">
                    <Button variant="outline" onClick={handleBackToGroupView}>
                      <ChevronLeft className="h-4 w-4 mr-2" />
                      Back to {viewMode === 'family' ? 'Family' : 'Organization'} Members
                    </Button>
                  </div>

                  {/* Selected patient header */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={selectedFamilyOrgPatient.photo} alt={selectedFamilyOrgPatient.name} />
                          <AvatarFallback>{selectedFamilyOrgPatient.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h2 className="text-xl font-semibold mb-1">{selectedFamilyOrgPatient.name}</h2>
                          <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                            <span>MRN: <span className="font-medium text-foreground">{selectedFamilyOrgPatient.mrn}</span></span>
                            <Badge variant="outline">{selectedFamilyOrgPatient.age} years • {selectedFamilyOrgPatient.gender}</Badge>
                            <span>Last Visit: {new Date(selectedFamilyOrgPatient.lastVisit).toLocaleDateString('en-NG', { 
                              year: 'numeric', 
                              month: 'short', 
                              day: 'numeric' 
                            })}</span>
                          </div>
                          {selectedFamilyOrgPatient.allergies.length > 0 && (
                            <div className="flex items-center space-x-2 mt-2">
                              <AlertTriangle className="h-4 w-4 text-red-500" />
                              <span className="text-sm text-red-600 dark:text-red-400 font-medium">
                                Allergies: {selectedFamilyOrgPatient.allergies.join(', ')}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                  </Card>

                  {/* Full medical records for selected patient */}
                  <div id="latest-vitals">
                    <LatestVitalsSection patientId={selectedFamilyOrgPatient.id} displayStyle={displayStyle} />
                  </div>
                  <div id="medical-reports">
                    <MedicalReportsSection patientId={selectedFamilyOrgPatient.id} displayStyle={displayStyle} />
                  </div>
                  <div id="investigations">
                    <InvestigationsSection patientId={selectedFamilyOrgPatient.id} displayStyle={displayStyle} />
                  </div>
                  <div id="prescriptions">
                    <PresentationsSection patientId={selectedFamilyOrgPatient.id} displayStyle={displayStyle} />
                  </div>
                  <div id="clinical-notes">
                    <ClinicalNotesSection patientId={selectedFamilyOrgPatient.id} displayStyle={displayStyle} />
                  </div>
                  <div id="allergies">
                    <AllergiesSection patientId={selectedFamilyOrgPatient.id} />
                  </div>
                  <div id="diagnosis">
                    <DiagnosisSection patientId={selectedFamilyOrgPatient.id} />
                  </div>
                  <div id="treatment-plans">
                    <TreatmentPlanSection patientId={selectedFamilyOrgPatient.id} />
                  </div>
                  <div id="procedures">
                    <ProceduresSection patientId={selectedFamilyOrgPatient.id} />
                  </div>
                  <div id="vitals">
                    <VitalsSection patientId={selectedFamilyOrgPatient.id} />
                  </div>
                  <div id="medical-documents">
                    <MedicalDocumentsSection patientId={selectedFamilyOrgPatient.id} />
                  </div>
                  <div id="invoices">
                    <InvoicesSection patientId={selectedFamilyOrgPatient.id} displayStyle={displayStyle} />
                  </div>
                </div>
              ) : (
                // Family/Organization view - show patient cards
                <div className="p-6 space-y-4">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        {viewMode === 'family' ? (
                          <>
                            <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            <h3 className="font-semibold text-blue-900 dark:text-blue-200">Family Members</h3>
                          </>
                        ) : (
                          <>
                            <Building2 className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                            <h3 className="font-semibold text-purple-900 dark:text-purple-200">
                              {getCurrentOrganization()?.name}
                            </h3>
                          </>
                        )}
                      </div>
                      <Badge variant="outline" className="bg-white dark:bg-gray-900">
                        {filteredFamilyOrgPatients().length} {viewMode === 'family' ? 'family members' : 'organization members'}
                      </Badge>
                    </div>
                    
                    {/* Search */}
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search by name or MRN..."
                        value={familyOrgSearchQuery}
                        onChange={(e) => setFamilyOrgSearchQuery(e.target.value)}
                        className="pl-9 bg-white dark:bg-gray-900"
                      />
                    </div>
                  </div>

                  {/* Patient Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredFamilyOrgPatients().map((patient) => (
                      <Card 
                        key={patient.id} 
                        className="cursor-pointer hover:shadow-lg transition-all hover:border-primary"
                        onClick={() => handleFamilyOrgPatientSelect(patient)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start space-x-3">
                            <Avatar className="h-14 w-14">
                              <AvatarImage src={patient.photo} alt={patient.name} />
                              <AvatarFallback>{patient.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold mb-1 truncate">{patient.name}</h4>
                              <div className="space-y-1 text-sm text-muted-foreground">
                                <p>MRN: <span className="font-medium text-foreground">{patient.mrn}</span></p>
                                <p>{patient.age} years • {patient.gender === 'M' ? 'Male' : 'Female'}</p>
                                <p className="flex items-center">
                                  <Calendar className="h-3 w-3 mr-1" />
                                  Last visit: {new Date(patient.lastVisit).toLocaleDateString('en-NG', { 
                                    month: 'short', 
                                    day: 'numeric',
                                    year: 'numeric'
                                  })}
                                </p>
                              </div>
                              {patient.allergies.length > 0 && (
                                <div className="flex items-center space-x-1 mt-2">
                                  <AlertTriangle className="h-3 w-3 text-red-500" />
                                  <span className="text-xs text-red-600 dark:text-red-400">
                                    {patient.allergies.length} {patient.allergies.length === 1 ? 'allergy' : 'allergies'}
                                  </span>
                                </div>
                              )}
                              {viewMode === 'family' && (
                                <Badge variant="outline" className="mt-2">
                                  {familyMembers.find(m => m.id === patient.id)?.relationship || 'Family Member'}
                                </Badge>
                              )}
                            </div>
                          </div>
                          <div className="mt-3 pt-3 border-t border-border">
                            <Button variant="outline" size="sm" className="w-full">
                              View Medical Records
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {filteredFamilyOrgPatients().length === 0 && (
                    <div className="text-center py-12">
                      <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">No patients found</h3>
                      <p className="text-muted-foreground">
                        {familyOrgSearchQuery 
                          ? 'Try adjusting your search criteria' 
                          : `No ${viewMode === 'family' ? 'family' : 'organization'} members found`
                        }
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col">
            {/* Back Button for empty state in standalone mode */}
            {!patientData && showBackButton && onBack && (
              <div className="bg-card border-b border-border p-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onBack}
                  className="gap-2 hover:bg-primary/10 transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back to Dashboard
                </Button>
              </div>
            )}
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center space-y-3">
                <Users className="h-16 w-16 text-muted-foreground mx-auto" />
                <h3 className="text-xl font-medium">Select a Patient</h3>
                <p className="text-muted-foreground max-w-md">
                  Choose a patient from the list to view their medical history and records
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Scroll to Top Button - only show when patient is selected */}
      {selectedPatient && <ScrollToTopButton />}
    </div>
  );
}