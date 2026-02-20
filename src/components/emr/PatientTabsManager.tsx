import { useState } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { X, User, Plus, Activity } from "lucide-react";
import { PatientMedicalHistory } from "./PatientMedicalHistory";
import { MedicalHistorySidebar } from "./MedicalHistorySidebar";
import { PatientSelectionDialog } from "./PatientSelectionDialog";
import { cn } from "../ui/utils";
import { toast } from "sonner@2.0.3";

interface Patient {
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
}

interface PatientTab {
  patient: Patient;
  timestamp: number;
  color: string; // Color identifier for the tab
}

interface PatientTabsManagerProps {
  initialPatients?: Patient[];
  onBack: () => void;
}

// Tab color palette - using the vibrant colors from globals.css
const TAB_COLORS = [
  { id: 'blue', bg: 'bg-card-blue', text: 'text-card-blue-text', border: 'border-card-blue-accent', icon: 'text-card-blue-text', activeBg: 'bg-card-blue-accent', inactiveBg: 'bg-card-blue' },
  { id: 'purple', bg: 'bg-card-purple', text: 'text-card-purple-text', border: 'border-card-purple-accent', icon: 'text-card-purple-text', activeBg: 'bg-card-purple-accent', inactiveBg: 'bg-card-purple' },
  { id: 'pink', bg: 'bg-card-pink', text: 'text-card-pink-text', border: 'border-card-pink-accent', icon: 'text-card-pink-text', activeBg: 'bg-card-pink-accent', inactiveBg: 'bg-card-pink' },
  { id: 'orange', bg: 'bg-card-orange', text: 'text-card-orange-text', border: 'border-card-orange-accent', icon: 'text-card-orange-text', activeBg: 'bg-card-orange-accent', inactiveBg: 'bg-card-orange' },
  { id: 'teal', bg: 'bg-card-teal', text: 'text-card-teal-text', border: 'border-card-teal-accent', icon: 'text-card-teal-text', activeBg: 'bg-card-teal-accent', inactiveBg: 'bg-card-teal' },
  { id: 'indigo', bg: 'bg-card-indigo', text: 'text-card-indigo-text', border: 'border-card-indigo-accent', icon: 'text-card-indigo-text', activeBg: 'bg-card-indigo-accent', inactiveBg: 'bg-card-indigo' },
  { id: 'green', bg: 'bg-card-green', text: 'text-card-green-text', border: 'border-card-green-accent', icon: 'text-card-green-text', activeBg: 'bg-card-green-accent', inactiveBg: 'bg-card-green' },
  { id: 'red', bg: 'bg-card-red', text: 'text-card-red-text', border: 'border-card-red-accent', icon: 'text-card-red-text', activeBg: 'bg-card-red-accent', inactiveBg: 'bg-card-red' },
  { id: 'amber', bg: 'bg-card-amber', text: 'text-card-amber-text', border: 'border-card-amber-accent', icon: 'text-card-amber-text', activeBg: 'bg-card-amber-accent', inactiveBg: 'bg-card-amber' },
  { id: 'cyan', bg: 'bg-card-cyan', text: 'text-card-cyan-text', border: 'border-card-cyan-accent', icon: 'text-card-cyan-text', activeBg: 'bg-card-cyan-accent', inactiveBg: 'bg-card-cyan' },
  { id: 'emerald', bg: 'bg-card-emerald', text: 'text-card-emerald-text', border: 'border-card-emerald-accent', icon: 'text-card-emerald-text', activeBg: 'bg-card-emerald-accent', inactiveBg: 'bg-card-emerald' },
  { id: 'violet', bg: 'bg-card-violet', text: 'text-card-violet-text', border: 'border-card-violet-accent', icon: 'text-card-violet-text', activeBg: 'bg-card-violet-accent', inactiveBg: 'bg-card-violet' },
];

export function PatientTabsManager({ initialPatients = [], onBack }: PatientTabsManagerProps) {
  const [openTabs, setOpenTabs] = useState<PatientTab[]>(
    initialPatients.map((patient, index) => ({
      patient,
      timestamp: Date.now(),
      color: TAB_COLORS[index % TAB_COLORS.length].id
    }))
  );
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [showMedicalHistorySidebar, setShowMedicalHistorySidebar] = useState(true); // Show by default
  const [activeMedicalHistorySection, setActiveMedicalHistorySection] = useState<string>('');
  const [showPatientSelection, setShowPatientSelection] = useState(false);

  const getTabColor = (colorId: string) => {
    return TAB_COLORS.find(c => c.id === colorId) || TAB_COLORS[0];
  };

  const getNextAvailableColor = () => {
    const usedColors = openTabs.map(tab => tab.color);
    const availableColor = TAB_COLORS.find(color => !usedColors.includes(color.id));
    return availableColor ? availableColor.id : TAB_COLORS[openTabs.length % TAB_COLORS.length].id;
  };

  const handleOpenTab = (patient: Patient) => {
    // Check if patient tab already exists
    const existingTabIndex = openTabs.findIndex(tab => tab.patient.id === patient.id);
    
    if (existingTabIndex !== -1) {
      // Tab exists, just switch to it
      setActiveTabIndex(existingTabIndex);
      toast.info(`Switched to ${patient.name}'s medical history`, {
        duration: 2000,
        position: 'bottom-right'
      });
    } else {
      // Create new tab with a unique color
      const newTab: PatientTab = {
        patient,
        timestamp: Date.now(),
        color: getNextAvailableColor()
      };
      setOpenTabs([...openTabs, newTab]);
      setActiveTabIndex(openTabs.length); // Switch to new tab
      
      toast.success(`Opened ${patient.name}'s medical history`, {
        duration: 2000,
        position: 'bottom-right'
      });
    }
  };

  const handleAddPatient = () => {
    setShowPatientSelection(true);
  };

  const handlePatientSelected = (patient: Patient) => {
    handleOpenTab(patient);
    setShowPatientSelection(false);
  };

  const handleCloseTab = (index: number, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent tab selection when closing
    
    const closedPatient = openTabs[index].patient;
    const newTabs = openTabs.filter((_, i) => i !== index);
    setOpenTabs(newTabs);
    
    toast.info(`Closed ${closedPatient.name}'s medical history`, {
      duration: 2000,
      position: 'bottom-right'
    });
    
    // Adjust active tab index if needed
    if (activeTabIndex >= index && activeTabIndex > 0) {
      setActiveTabIndex(activeTabIndex - 1);
    } else if (newTabs.length === 0) {
      // No tabs left, go back to patient list
      onBack();
    } else if (activeTabIndex >= newTabs.length) {
      setActiveTabIndex(newTabs.length - 1);
    }
  };

  const handleEnableMedicalHistorySidebar = () => {
    setShowMedicalHistorySidebar(true);
  };

  const handleExitMedicalHistorySidebar = () => {
    setShowMedicalHistorySidebar(false);
    setActiveMedicalHistorySection('');
  };

  const handleMedicalHistorySectionClick = (sectionId: string) => {
    setActiveMedicalHistorySection(sectionId);
    
    // Get section name for toast
    const sectionNames: Record<string, string> = {
      'latest-vitals': 'Latest Vitals',
      'medical-reports': 'Medical Reports',
      'investigations': 'Investigations',
      'prescriptions': 'Prescriptions',
      'clinical-notes': 'Clinical Notes (CEAPA)',
      'admissions': 'Admissions',
      'discharge': 'Discharge',
      'transfer': 'Transfer',
      'allergies': 'Allergies',
      'diagnosis': 'Diagnosis',
      'treatment-plans': 'Treatment Plans',
      'procedures': 'Procedures',
      'vitals': 'Vitals',
      'medical-documents': 'Medical Documents',
      'invoices': 'Invoices'
    };
    
    // Show toast notification
    toast.success(`Navigating to ${sectionNames[sectionId] || 'section'}`, {
      duration: 2000,
      position: 'bottom-right'
    });
    
    // Smooth scroll to section with proper alignment
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 100);
  };

  const activePatient = openTabs[activeTabIndex]?.patient;

  if (openTabs.length === 0) {
    return null;
  }

  return (
    <div className="flex h-full">
      {/* Medical History Sidebar (when enabled) */}
      {showMedicalHistorySidebar && (
        <div className="w-72 bg-card border-r border-border flex-shrink-0">
          <MedicalHistorySidebar 
            onExit={handleExitMedicalHistorySidebar}
            activeSection={activeMedicalHistorySection}
            onSectionClick={handleMedicalHistorySectionClick}
            onBack={() => {
              // Close all tabs and go back
              setOpenTabs([]);
              setActiveTabIndex(0);
              onBack();
            }}
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Tab Bar */}
        <div className="border-b border-border bg-card shadow-sm">
          <div className="flex items-center gap-2 px-4 py-2">
            {/* Back to Patient List Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="flex-shrink-0"
            >
              ← Back to List
            </Button>

            {/* Medical History Sidebar Toggle */}
            <Button
              variant={showMedicalHistorySidebar ? "default" : "outline"}
              size="sm"
              onClick={() => setShowMedicalHistorySidebar(!showMedicalHistorySidebar)}
              className="flex-shrink-0"
              title={showMedicalHistorySidebar ? "Hide Navigator" : "Show Navigator"}
            >
              <Activity className="h-4 w-4 mr-2" />
              {showMedicalHistorySidebar ? "Hide" : "Show"} Navigator
            </Button>

            {/* Tabs */}
            <ScrollArea className="flex-1">
              <div className="flex items-center gap-1">
                {openTabs.map((tab, index) => {
                  const tabColor = getTabColor(tab.color);
                  const isActive = activeTabIndex === index;
                  
                  return (
                    <div
                      key={tab.patient.id}
                      className={cn(
                        "flex items-center gap-2 px-3 py-2 rounded-t-lg cursor-pointer transition-all group min-w-[200px] max-w-[250px] border-2",
                        isActive
                          ? `${tabColor.activeBg} text-white border-b-transparent shadow-lg -mb-[2px] border-t-2 border-l-2 border-r-2`
                          : `${tabColor.inactiveBg} ${tabColor.text} hover:opacity-90 border-transparent shadow-sm`
                      )}
                      onClick={() => setActiveTabIndex(index)}
                    >
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <div className={cn(
                          "h-7 w-7 rounded-full flex items-center justify-center flex-shrink-0 border-2",
                          isActive 
                            ? "bg-white/30 border-white/50" 
                            : "bg-white dark:bg-background/50 border-current/30"
                        )}>
                          <User className={cn(
                            "h-4 w-4",
                            isActive ? "text-white" : tabColor.icon
                          )} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={cn(
                            "text-sm truncate font-semibold",
                            isActive ? "text-white" : tabColor.text
                          )}>
                            {tab.patient.name}
                          </p>
                          <p className={cn(
                            "text-xs truncate",
                            isActive ? "text-white/90" : "opacity-80"
                          )}>
                            {tab.patient.mrn}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={cn(
                          "h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 hover:bg-white/20",
                          isActive && "opacity-100 text-white hover:text-white"
                        )}
                        onClick={(e) => handleCloseTab(index, e)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  );
                })}
                
                {/* Add Patient Button */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleAddPatient}
                  className="flex-shrink-0 h-[60px] px-3 border-2 border-dashed hover:border-primary hover:bg-primary/5 transition-all"
                  title="Add another patient"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  <span className="text-xs font-medium">Add Patient</span>
                </Button>
              </div>
            </ScrollArea>

            {/* Tab Count Badge */}
            <Badge variant="secondary" className="flex-shrink-0">
              {openTabs.length} {openTabs.length === 1 ? 'Patient' : 'Patients'} Open
            </Badge>
          </div>
        </div>

        {/* Active Tab Content */}
        <div className="flex-1 overflow-hidden">
          {activePatient && (
            <div className="h-full">
              <PatientMedicalHistory
                patientData={{
                  id: activePatient.id,
                  mrn: activePatient.mrn,
                  name: activePatient.name,
                  age: activePatient.age,
                  sex: activePatient.sex,
                  dateOfBirth: activePatient.dateOfBirth,
                  phone: activePatient.phone,
                  email: activePatient.email,
                  address: activePatient.address,
                  bloodGroup: activePatient.bloodGroup,
                  lastEncounter: activePatient.lastEncounter,
                  totalEncounters: activePatient.totalEncounters,
                  status: activePatient.status
                }}
                onEnableMedicalHistorySidebar={handleEnableMedicalHistorySidebar}
                activeSection={activeMedicalHistorySection}
                showBackButton={false}
              />
            </div>
          )}
        </div>
      </div>

      {/* Patient Selection Dialog */}
      <PatientSelectionDialog
        open={showPatientSelection}
        onOpenChange={setShowPatientSelection}
        onPatientSelected={handlePatientSelected}
        excludePatientIds={openTabs.map(tab => tab.patient.id)}
      />
    </div>
  );
}