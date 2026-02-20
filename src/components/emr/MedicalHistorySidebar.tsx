import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { ScrollArea } from "../ui/scroll-area";
import { Badge } from "../ui/badge";
import {
  X,
  Activity,
  FileText,
  TestTube,
  Pill,
  Stethoscope,
  AlertTriangle,
  FileBarChart,
  Receipt,
  Heart,
  ChevronRight,
  ChevronDown,
  Clipboard,
  Bed,
  LogOut,
  ArrowRightLeft,
  Navigation,
  ArrowLeft
} from "lucide-react";
import { cn } from "../ui/utils";

interface MedicalHistorySidebarProps {
  onExit?: () => void; // Optional now since toggle is in parent
  activeSection?: string;
  onSectionClick: (sectionId: string) => void;
  onBack?: () => void; // Back button handler
}

const medicalHistorySections = [
  { id: 'latest-vitals', label: 'Latest Vitals', icon: Activity, description: 'Current vital signs', shortcut: '1', category: 'clinical' },
  { id: 'allergies', label: 'Allergies', icon: AlertTriangle, description: 'Known allergies', shortcut: '2', category: 'clinical' },
  { id: 'diagnosis', label: 'Diagnosis', icon: FileBarChart, description: 'Medical diagnoses', shortcut: '3', category: 'clinical' },
  { id: 'treatment-plans', label: 'Treatment Plans', icon: Heart, description: 'Care plans', shortcut: '4', category: 'clinical' }
];

const investigationsSections = [
  { id: 'medical-reports', label: 'Medical Reports', icon: FileText, description: 'Lab and test reports' },
  { id: 'investigations', label: 'Investigations', icon: TestTube, description: 'Diagnostic tests' },
  { id: 'vitals', label: 'Vitals History', icon: Activity, description: 'Vitals over time' }
];

const medicationsSections = [
  { id: 'prescriptions', label: 'Prescriptions', icon: Pill, description: 'Drug orders' }
];

const proceduresSections = [
  { id: 'procedures', label: 'Procedures', icon: Clipboard, description: 'Medical procedures' },
  { id: 'clinical-notes', label: 'Clinical Notes (CEAPA)', icon: Stethoscope, description: 'CEAPA format notes' }
];

const documentsSections = [
  { id: 'medical-documents', label: 'Medical Documents', icon: FileText, description: 'Uploaded documents' },
  { id: 'invoices', label: 'Invoices', icon: Receipt, description: 'Billing records' }
];

const navigatorSections = [
  { id: 'admissions', label: 'Admissions', icon: Bed, description: 'Admission records' },
  { id: 'discharge', label: 'Discharge', icon: LogOut, description: 'Discharge summaries' },
  { id: 'transfer', label: 'Transfer', icon: ArrowRightLeft, description: 'Ward transfers' }
];

export function MedicalHistorySidebar({ onExit, activeSection, onSectionClick, onBack }: MedicalHistorySidebarProps) {
  const activeSectionRef = useRef<HTMLButtonElement>(null);
  const [navigatorExpanded, setNavigatorExpanded] = useState(true);
  const [investigationsExpanded, setInvestigationsExpanded] = useState(true);
  const [medicationsExpanded, setMedicationsExpanded] = useState(true);
  const [proceduresExpanded, setProceduresExpanded] = useState(true);
  const [documentsExpanded, setDocumentsExpanded] = useState(true);

  // Scroll active section into view
  useEffect(() => {
    if (activeSection && activeSectionRef.current) {
      activeSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeSection]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Only handle if not typing in an input
      if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'TEXTAREA') {
        return;
      }

      if (e.key === 'Escape' && onExit) {
        onExit();
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const currentIndex = medicalHistorySections.findIndex(s => s.id === activeSection);
        if (currentIndex !== -1) {
          const nextIndex = e.key === 'ArrowDown' 
            ? Math.min(currentIndex + 1, medicalHistorySections.length - 1)
            : Math.max(currentIndex - 1, 0);
          onSectionClick(medicalHistorySections[nextIndex].id);
          e.preventDefault();
        }
      } else if (e.key >= '0' && e.key <= '9') {
        // Number key shortcuts
        const section = medicalHistorySections.find(s => s.shortcut === e.key);
        if (section) {
          onSectionClick(section.id);
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [activeSection, onExit, onSectionClick]);

  return (
    <div className="flex flex-col h-full bg-card border-r border-border">
      {/* Header */}
      <div className="p-4 border-b border-border bg-gradient-to-br from-primary/10 via-primary/5 to-transparent">
        {/* Back Button */}
        {onBack && (
          <div className="mb-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="w-full justify-start text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        )}
        
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Medical History</h3>
              <p className="text-xs text-muted-foreground">Quick Navigation</p>
            </div>
          </div>
          <Badge variant="secondary" className="text-xs">
            {medicalHistorySections.length + investigationsSections.length + medicationsSections.length + proceduresSections.length + documentsSections.length + navigatorSections.length}
          </Badge>
        </div>
        {activeSection && (
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
              <span>Progress</span>
              <span>
                {[...medicalHistorySections, ...investigationsSections, ...medicationsSections, ...proceduresSections, ...documentsSections, ...navigatorSections].findIndex(s => s.id === activeSection) + 1} of {medicalHistorySections.length + investigationsSections.length + medicationsSections.length + proceduresSections.length + documentsSections.length + navigatorSections.length}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-1.5">
              <div 
                className="bg-primary h-1.5 rounded-full transition-all duration-300"
                style={{ 
                  width: `${(([...medicalHistorySections, ...investigationsSections, ...medicationsSections, ...proceduresSections, ...documentsSections, ...navigatorSections].findIndex(s => s.id === activeSection) + 1) / (medicalHistorySections.length + investigationsSections.length + medicationsSections.length + proceduresSections.length + documentsSections.length + navigatorSections.length)) * 100}%` 
                }}
              />
            </div>
          </div>
        )}
      </div>

      <Separator />

      {/* Navigation Links */}
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {/* Clinical Section - Always Visible */}
          <div className="mb-2">
            <div className="px-2 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Clinical Overview
            </div>
            {medicalHistorySections.map((section, index) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              
              return (
                <Button
                  key={section.id}
                  ref={isActive ? activeSectionRef : null}
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start group relative overflow-hidden transition-all",
                    isActive && "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                  )}
                  onClick={() => onSectionClick(section.id)}
                  title={`${section.description}${section.shortcut ? ` (Press ${section.shortcut})` : ''}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-foreground rounded-r" />
                  )}
                  
                  <Icon className={cn(
                    "h-4 w-4 mr-3 flex-shrink-0",
                    isActive ? "animate-in fade-in duration-200" : ""
                  )} />
                  <div className="flex-1 text-left min-w-0">
                    <div className="truncate">{section.label}</div>
                    {isActive && (
                      <div className="text-xs opacity-90 truncate">{section.description}</div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 ml-auto flex-shrink-0">
                    {section.shortcut && !isActive && (
                      <kbd className="hidden group-hover:inline-block px-1.5 py-0.5 text-xs bg-muted/50 rounded">
                        {section.shortcut}
                      </kbd>
                    )}
                    {isActive && (
                      <ChevronRight className="h-4 w-4 animate-in slide-in-from-left-2 duration-200" />
                    )}
                  </div>
                </Button>
              );
            })}
          </div>

          {/* Investigations & Tests - Cascading */}
          <div className="pt-2">
            <Separator className="mb-2" />
            
            <Button
              variant="ghost"
              className="w-full justify-start group relative overflow-hidden transition-all font-semibold"
              onClick={() => setInvestigationsExpanded(!investigationsExpanded)}
            >
              <TestTube className="h-4 w-4 mr-3 flex-shrink-0 text-blue-600 dark:text-blue-400" />
              <div className="flex-1 text-left">Investigations & Tests</div>
              {investigationsExpanded ? (
                <ChevronDown className="h-4 w-4 transition-transform duration-200" />
              ) : (
                <ChevronRight className="h-4 w-4 transition-transform duration-200" />
              )}
            </Button>

            {investigationsExpanded && (
              <div className="ml-4 mt-1 space-y-1 animate-in slide-in-from-top-2 duration-200">
                {investigationsSections.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;
                  
                  return (
                    <Button
                      key={section.id}
                      ref={isActive ? activeSectionRef : null}
                      variant={isActive ? "secondary" : "ghost"}
                      className={cn(
                        "w-full justify-start group relative overflow-hidden transition-all",
                        isActive && "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                      )}
                      onClick={() => onSectionClick(section.id)}
                      title={section.description}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {isActive && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-foreground rounded-r" />
                      )}
                      
                      <Icon className={cn(
                        "h-4 w-4 mr-3 flex-shrink-0",
                        isActive ? "animate-in fade-in duration-200" : ""
                      )} />
                      <div className="flex-1 text-left min-w-0">
                        <div className="truncate">{section.label}</div>
                        {isActive && (
                          <div className="text-xs opacity-90 truncate">{section.description}</div>
                        )}
                      </div>
                      {isActive && (
                        <ChevronRight className="h-4 w-4 animate-in slide-in-from-left-2 duration-200" />
                      )}
                    </Button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Medications - Cascading */}
          <div className="pt-2">
            <Separator className="mb-2" />
            
            <Button
              variant="ghost"
              className="w-full justify-start group relative overflow-hidden transition-all font-semibold"
              onClick={() => setMedicationsExpanded(!medicationsExpanded)}
            >
              <Pill className="h-4 w-4 mr-3 flex-shrink-0 text-green-600 dark:text-green-400" />
              <div className="flex-1 text-left">Medications</div>
              {medicationsExpanded ? (
                <ChevronDown className="h-4 w-4 transition-transform duration-200" />
              ) : (
                <ChevronRight className="h-4 w-4 transition-transform duration-200" />
              )}
            </Button>

            {medicationsExpanded && (
              <div className="ml-4 mt-1 space-y-1 animate-in slide-in-from-top-2 duration-200">
                {medicationsSections.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;
                  
                  return (
                    <Button
                      key={section.id}
                      ref={isActive ? activeSectionRef : null}
                      variant={isActive ? "secondary" : "ghost"}
                      className={cn(
                        "w-full justify-start group relative overflow-hidden transition-all",
                        isActive && "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                      )}
                      onClick={() => onSectionClick(section.id)}
                      title={section.description}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {isActive && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-foreground rounded-r" />
                      )}
                      
                      <Icon className={cn(
                        "h-4 w-4 mr-3 flex-shrink-0",
                        isActive ? "animate-in fade-in duration-200" : ""
                      )} />
                      <div className="flex-1 text-left min-w-0">
                        <div className="truncate">{section.label}</div>
                        {isActive && (
                          <div className="text-xs opacity-90 truncate">{section.description}</div>
                        )}
                      </div>
                      {isActive && (
                        <ChevronRight className="h-4 w-4 animate-in slide-in-from-left-2 duration-200" />
                      )}
                    </Button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Procedures & Notes - Cascading */}
          <div className="pt-2">
            <Separator className="mb-2" />
            
            <Button
              variant="ghost"
              className="w-full justify-start group relative overflow-hidden transition-all font-semibold"
              onClick={() => setProceduresExpanded(!proceduresExpanded)}
            >
              <Clipboard className="h-4 w-4 mr-3 flex-shrink-0 text-purple-600 dark:text-purple-400" />
              <div className="flex-1 text-left">Procedures & Notes</div>
              {proceduresExpanded ? (
                <ChevronDown className="h-4 w-4 transition-transform duration-200" />
              ) : (
                <ChevronRight className="h-4 w-4 transition-transform duration-200" />
              )}
            </Button>

            {proceduresExpanded && (
              <div className="ml-4 mt-1 space-y-1 animate-in slide-in-from-top-2 duration-200">
                {proceduresSections.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;
                  
                  return (
                    <Button
                      key={section.id}
                      ref={isActive ? activeSectionRef : null}
                      variant={isActive ? "secondary" : "ghost"}
                      className={cn(
                        "w-full justify-start group relative overflow-hidden transition-all",
                        isActive && "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                      )}
                      onClick={() => onSectionClick(section.id)}
                      title={section.description}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {isActive && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-foreground rounded-r" />
                      )}
                      
                      <Icon className={cn(
                        "h-4 w-4 mr-3 flex-shrink-0",
                        isActive ? "animate-in fade-in duration-200" : ""
                      )} />
                      <div className="flex-1 text-left min-w-0">
                        <div className="truncate">{section.label}</div>
                        {isActive && (
                          <div className="text-xs opacity-90 truncate">{section.description}</div>
                        )}
                      </div>
                      {isActive && (
                        <ChevronRight className="h-4 w-4 animate-in slide-in-from-left-2 duration-200" />
                      )}
                    </Button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Documents - Cascading */}
          <div className="pt-2">
            <Separator className="mb-2" />
            
            <Button
              variant="ghost"
              className="w-full justify-start group relative overflow-hidden transition-all font-semibold"
              onClick={() => setDocumentsExpanded(!documentsExpanded)}
            >
              <FileText className="h-4 w-4 mr-3 flex-shrink-0 text-amber-600 dark:text-amber-400" />
              <div className="flex-1 text-left">Documents & Billing</div>
              {documentsExpanded ? (
                <ChevronDown className="h-4 w-4 transition-transform duration-200" />
              ) : (
                <ChevronRight className="h-4 w-4 transition-transform duration-200" />
              )}
            </Button>

            {documentsExpanded && (
              <div className="ml-4 mt-1 space-y-1 animate-in slide-in-from-top-2 duration-200">
                {documentsSections.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;
                  
                  return (
                    <Button
                      key={section.id}
                      ref={isActive ? activeSectionRef : null}
                      variant={isActive ? "secondary" : "ghost"}
                      className={cn(
                        "w-full justify-start group relative overflow-hidden transition-all",
                        isActive && "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                      )}
                      onClick={() => onSectionClick(section.id)}
                      title={section.description}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {isActive && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-foreground rounded-r" />
                      )}
                      
                      <Icon className={cn(
                        "h-4 w-4 mr-3 flex-shrink-0",
                        isActive ? "animate-in fade-in duration-200" : ""
                      )} />
                      <div className="flex-1 text-left min-w-0">
                        <div className="truncate">{section.label}</div>
                        {isActive && (
                          <div className="text-xs opacity-90 truncate">{section.description}</div>
                        )}
                      </div>
                      {isActive && (
                        <ChevronRight className="h-4 w-4 animate-in slide-in-from-left-2 duration-200" />
                      )}
                    </Button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Navigator Section - Cascading */}
          <div className="pt-2">
            <Separator className="mb-2" />
            
            {/* Navigator Header */}
            <Button
              variant="ghost"
              className="w-full justify-start group relative overflow-hidden transition-all font-semibold"
              onClick={() => setNavigatorExpanded(!navigatorExpanded)}
            >
              <Navigation className="h-4 w-4 mr-3 flex-shrink-0 text-cyan-600 dark:text-cyan-400" />
              <div className="flex-1 text-left">Navigator</div>
              {navigatorExpanded ? (
                <ChevronDown className="h-4 w-4 transition-transform duration-200" />
              ) : (
                <ChevronRight className="h-4 w-4 transition-transform duration-200" />
              )}
            </Button>

            {/* Navigator Submenus */}
            {navigatorExpanded && (
              <div className="ml-4 mt-1 space-y-1 animate-in slide-in-from-top-2 duration-200">
                {navigatorSections.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;
                  
                  return (
                    <Button
                      key={section.id}
                      ref={isActive ? activeSectionRef : null}
                      variant={isActive ? "secondary" : "ghost"}
                      className={cn(
                        "w-full justify-start group relative overflow-hidden transition-all",
                        isActive && "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                      )}
                      onClick={() => onSectionClick(section.id)}
                      title={section.description}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {isActive && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-foreground rounded-r" />
                      )}
                      
                      <Icon className={cn(
                        "h-4 w-4 mr-3 flex-shrink-0",
                        isActive ? "animate-in fade-in duration-200" : ""
                      )} />
                      <div className="flex-1 text-left min-w-0">
                        <div className="truncate">{section.label}</div>
                        {isActive && (
                          <div className="text-xs opacity-90 truncate">{section.description}</div>
                        )}
                      </div>
                      {isActive && (
                        <ChevronRight className="h-4 w-4 animate-in slide-in-from-left-2 duration-200" />
                      )}
                    </Button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </ScrollArea>

      {/* Footer Info */}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex items-start space-x-2">
          <div className="flex-shrink-0 mt-0.5">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          </div>
          <div className="text-xs text-muted-foreground">
            <p className="font-medium mb-1">Quick Navigation</p>
            <p className="leading-relaxed mb-2">Click sections or use keyboard shortcuts</p>
            <p className="text-xs opacity-75">
              <kbd className="px-1 py-0.5 bg-muted rounded text-foreground">↑</kbd>{' '}
              <kbd className="px-1 py-0.5 bg-muted rounded text-foreground">↓</kbd>{' '}
              Navigate • <kbd className="px-1 py-0.5 bg-muted rounded text-foreground">1-4</kbd> Jump to Clinical
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}