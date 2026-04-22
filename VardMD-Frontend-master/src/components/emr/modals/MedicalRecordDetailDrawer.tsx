import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "../../ui/sheet";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Separator } from "../../ui/separator";
import { ScrollArea } from "../../ui/scroll-area";
import {
  Edit,
  Download,
  Share2,
  Printer,
  Calendar,
  User,
  Building2,
  Stethoscope,
  Pill,
  Scissors,
  Heart,
  Paperclip,
  FileText,
  Activity,
  Thermometer,
  Clock
} from "lucide-react";

interface PatientInfo {
  id: string;
  mrn: string;
  name: string;
  dateOfBirth: string;
  age: number;
  gender: 'M' | 'F';
  photo: string;
  allergies: string[];
}

interface MedicalRecord {
  id: string;
  encounterId: string;
  encounterType: string;
  date: string;
  category: string;
  title: string;
  status: string;
  provider: string;
  diagnoses?: string[];
  medications?: string[];
  procedures?: string[];
  notes?: string;
  vitals?: {
    bp?: string;
    pulse?: number;
    temp?: number;
    o2sat?: number;
  };
  documents?: {
    id: string;
    name: string;
    type: string;
  }[];
  severity?: 'critical' | 'high' | 'moderate' | 'low';
}

interface MedicalRecordDetailDrawerProps {
  open: boolean;
  onClose: () => void;
  record: MedicalRecord;
  patient: PatientInfo;
}

export function MedicalRecordDetailDrawer({ 
  open, 
  onClose, 
  record,
  patient
}: MedicalRecordDetailDrawerProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'ongoing':
        return 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800';
      case 'chronic':
        return 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800';
      case 'resolved':
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800';
    }
  };

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-2xl p-0">
        <ScrollArea className="h-full">
          <div className="p-6 space-y-6">
            {/* Header */}
            <SheetHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <SheetTitle className="text-xl mb-2">{record.title}</SheetTitle>
                  <SheetDescription>
                    Encounter: {record.encounterId} • {new Date(record.date).toLocaleDateString('en-NG', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </SheetDescription>
                </div>
                <Badge className={getStatusColor(record.status)}>
                  {record.status}
                </Badge>
              </div>
            </SheetHeader>

            {/* Patient Info Card */}
            <div className="bg-muted/50 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={patient.photo} alt={patient.name} />
                  <AvatarFallback>{patient.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{patient.name}</p>
                  <p className="text-sm text-muted-foreground">
                    MRN: {patient.mrn} • {patient.age} {patient.gender}
                  </p>
                </div>
              </div>
            </div>

            {/* Encounter Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  Date
                </p>
                <p className="font-medium">
                  {new Date(record.date).toLocaleDateString('en-NG', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground flex items-center">
                  <Building2 className="h-3 w-3 mr-1" />
                  Encounter Type
                </p>
                <p className="font-medium">{record.encounterType}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground flex items-center">
                  <User className="h-3 w-3 mr-1" />
                  Provider
                </p>
                <p className="font-medium">{record.provider}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground flex items-center">
                  <FileText className="h-3 w-3 mr-1" />
                  Category
                </p>
                <p className="font-medium capitalize">{record.category.replace('_', ' ')}</p>
              </div>
            </div>

            <Separator />

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Edit Record
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
            </div>

            <Separator />

            {/* Tabbed Content */}
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="clinical">Clinical</TabsTrigger>
                <TabsTrigger value="vitals">Vitals</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-4">
                {record.diagnoses && record.diagnoses.length > 0 && (
                  <div>
                    <h3 className="font-medium mb-3 flex items-center">
                      <Stethoscope className="h-4 w-4 mr-2" />
                      Diagnoses
                    </h3>
                    <div className="space-y-2">
                      {record.diagnoses.map((diagnosis, index) => (
                        <div key={index} className="p-3 bg-muted/50 rounded-lg">
                          <div className="flex items-start">
                            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mr-3 mt-0.5">
                              <span className="text-xs font-medium text-primary">{index + 1}</span>
                            </div>
                            <p className="flex-1">{diagnosis}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {record.notes && (
                  <div>
                    <h3 className="font-medium mb-3 flex items-center">
                      <FileText className="h-4 w-4 mr-2" />
                      Clinical Summary
                    </h3>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm leading-relaxed">{record.notes}</p>
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* Clinical Tab */}
              <TabsContent value="clinical" className="space-y-4">
                {record.medications && record.medications.length > 0 && (
                  <div>
                    <h3 className="font-medium mb-3 flex items-center">
                      <Pill className="h-4 w-4 mr-2" />
                      Medications Prescribed
                    </h3>
                    <div className="space-y-2">
                      {record.medications.map((medication, index) => (
                        <div key={index} className="p-3 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                          <div className="flex items-start">
                            <Pill className="h-4 w-4 text-blue-600 dark:text-blue-400 mr-2 mt-0.5" />
                            <p className="flex-1 text-sm">{medication}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {record.procedures && record.procedures.length > 0 && (
                  <div>
                    <h3 className="font-medium mb-3 flex items-center">
                      <Scissors className="h-4 w-4 mr-2" />
                      Procedures Performed
                    </h3>
                    <div className="space-y-2">
                      {record.procedures.map((procedure, index) => (
                        <div key={index} className="p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                          <div className="flex items-start">
                            <Scissors className="h-4 w-4 text-green-600 dark:text-green-400 mr-2 mt-0.5" />
                            <p className="flex-1 text-sm">{procedure}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {record.notes && (
                  <div>
                    <h3 className="font-medium mb-3 flex items-center">
                      <FileText className="h-4 w-4 mr-2" />
                      Detailed Clinical Notes
                    </h3>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{record.notes}</p>
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* Vitals Tab */}
              <TabsContent value="vitals" className="space-y-4">
                {record.vitals ? (
                  <div>
                    <h3 className="font-medium mb-3 flex items-center">
                      <Heart className="h-4 w-4 mr-2" />
                      Recorded Vitals
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {record.vitals.bp && (
                        <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <Activity className="h-5 w-5 text-red-600 dark:text-red-400" />
                            <span className="text-sm font-medium text-muted-foreground">Blood Pressure</span>
                          </div>
                          <p className="text-2xl font-semibold">{record.vitals.bp}</p>
                        </div>
                      )}
                      {record.vitals.pulse && (
                        <div className="p-4 bg-pink-50 dark:bg-pink-950/20 border border-pink-200 dark:border-pink-800 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <Heart className="h-5 w-5 text-pink-600 dark:text-pink-400" />
                            <span className="text-sm font-medium text-muted-foreground">Pulse Rate</span>
                          </div>
                          <p className="text-2xl font-semibold">{record.vitals.pulse} <span className="text-sm">bpm</span></p>
                        </div>
                      )}
                      {record.vitals.temp && (
                        <div className="p-4 bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <Thermometer className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                            <span className="text-sm font-medium text-muted-foreground">Temperature</span>
                          </div>
                          <p className="text-2xl font-semibold">{record.vitals.temp} <span className="text-sm">°C</span></p>
                        </div>
                      )}
                      {record.vitals.o2sat && (
                        <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <Activity className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            <span className="text-sm font-medium text-muted-foreground">O2 Saturation</span>
                          </div>
                          <p className="text-2xl font-semibold">{record.vitals.o2sat} <span className="text-sm">%</span></p>
                        </div>
                      )}
                    </div>
                    <div className="mt-4 p-3 bg-muted/50 rounded-lg flex items-start space-x-2">
                      <Clock className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <p className="text-sm text-muted-foreground">
                        Vitals recorded on {new Date(record.date).toLocaleDateString('en-NG', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">No vitals recorded for this encounter</p>
                  </div>
                )}
              </TabsContent>

              {/* Documents Tab */}
              <TabsContent value="documents" className="space-y-4">
                {record.documents && record.documents.length > 0 ? (
                  <div>
                    <h3 className="font-medium mb-3 flex items-center">
                      <Paperclip className="h-4 w-4 mr-2" />
                      Attached Documents ({record.documents.length})
                    </h3>
                    <div className="space-y-2">
                      {record.documents.map((doc) => (
                        <div 
                          key={doc.id}
                          className="p-4 bg-muted/50 hover:bg-muted rounded-lg transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-primary/10 rounded flex items-center justify-center">
                                <FileText className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <p className="font-medium group-hover:text-primary transition-colors">
                                  {doc.name}
                                </p>
                                <p className="text-xs text-muted-foreground uppercase">{doc.type}</p>
                              </div>
                            </div>
                            <div className="flex space-x-1">
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Share2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Paperclip className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">No documents attached to this record</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>

            {/* Footer Actions */}
            <div className="pt-4 border-t">
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={onClose}>
                  Close
                </Button>
                <Button>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Record
                </Button>
              </div>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
