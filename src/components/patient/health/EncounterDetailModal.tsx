import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { Separator } from "../../ui/separator";
import { 
  Calendar,
  UserCheck,
  Download,
  Share,
  CalendarPlus,
  MessageSquare,
  FlaskConical,
  Scan,
  Pill,
  FileText,
  ExternalLink,
  X
} from "lucide-react";

interface Encounter {
  id: string;
  date: string;
  provider: {
    name: string;
    specialty: string;
    hospital: string;
    image: string;
  };
  type: 'General' | 'Specialist' | 'Follow-up';
  status: 'Completed' | 'Ongoing' | 'Cancelled';
  summary: string;
  diagnosis?: string;
  linkedOrders: {
    labs: number;
    imaging: number;
    prescriptions: number;
  };
}

interface EncounterDetailModalProps {
  encounter: Encounter | null;
  isOpen: boolean;
  onClose: () => void;
}

// Mock detailed encounter data
const getEncounterDetails = (id: string) => ({
  reasonForVisit: "Follow-up appointment for blood pressure management and annual cardiovascular assessment",
  vitals: {
    bloodPressure: "120/80 mmHg",
    heartRate: "72 bpm",
    temperature: "36.5°C",
    weight: "75 kg",
    height: "175 cm"
  },
  providerNotes: "Patient reports good compliance with medication regimen. Blood pressure well controlled. No chest pain or shortness of breath. Continue current antihypertensive therapy. Lifestyle counseling provided regarding diet and exercise. Patient advised to monitor blood pressure at home and maintain log.",
  diagnosis: [
    { code: "I10", description: "Essential Hypertension" },
    { code: "Z00.00", description: "Encounter for general adult medical examination without abnormal findings" }
  ],
  treatmentPlan: [
    "Continue Lisinopril 10mg once daily",
    "Low sodium diet (<2000mg/day)",
    "Regular aerobic exercise 30 minutes, 5 days per week",
    "Home blood pressure monitoring twice weekly",
    "Follow-up in 3 months"
  ],
  linkedOrders: [
    { type: "lab", name: "Complete Blood Count (CBC)", status: "Results Available", id: "lab_001" },
    { type: "lab", name: "Lipid Panel", status: "Results Available", id: "lab_002" },
    { type: "imaging", name: "Chest X-Ray", status: "Completed", id: "img_001" },
    { type: "prescription", name: "Lisinopril 10mg", status: "Active", id: "rx_001" }
  ],
  followUpInstructions: "Return in 3 months for blood pressure check. Contact office if systolic BP >140 or diastolic >90 on home monitoring. Medication refill available through patient portal.",
  attachments: [
    { name: "Visit Summary.pdf", type: "summary", size: "245 KB" },
    { name: "Lab Results.pdf", type: "results", size: "182 KB" }
  ]
});

export function EncounterDetailModal({ encounter, isOpen, onClose }: EncounterDetailModalProps) {
  if (!encounter) return null;

  const details = getEncounterDetails(encounter.id);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed': return 'default';
      case 'results available': return 'default';
      case 'active': return 'default';
      case 'pending': return 'secondary';
      default: return 'secondary';
    }
  };

  const getOrderIcon = (type: string) => {
    switch (type) {
      case 'lab': return <FlaskConical className="h-4 w-4" />;
      case 'imaging': return <Scan className="h-4 w-4" />;
      case 'prescription': return <Pill className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <DialogHeader className="p-6 pb-4">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <DialogTitle className="flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-primary" />
                {encounter.type} Consultation Details
              </DialogTitle>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {encounter.date}
                </span>
                <Badge variant={encounter.status === 'Completed' ? 'default' : 'secondary'}>
                  {encounter.status}
                </Badge>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Download
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Share className="h-4 w-4" />
                Share
              </Button>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-120px)]">
          <div className="p-6 pt-0 space-y-6">
            {/* Provider Info */}
            <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <UserCheck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">{encounter.provider.name}</h3>
                <p className="text-sm text-muted-foreground">{encounter.provider.specialty}</p>
                <p className="text-sm text-muted-foreground">{encounter.provider.hospital}</p>
              </div>
            </div>

            {/* Reason for Visit */}
            <div>
              <h4 className="font-medium mb-2">Reason for Visit</h4>
              <p className="text-sm">{details.reasonForVisit}</p>
            </div>

            {/* Vitals */}
            <div>
              <h4 className="font-medium mb-3">Vital Signs</h4>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {Object.entries(details.vitals).map(([key, value], index) => {
                  const colors = [
                    { bg: 'from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30', border: 'border-red-200 dark:border-red-800', text: 'text-red-700 dark:text-red-300', label: 'text-red-900 dark:text-red-100' },
                    { bg: 'from-pink-50 to-pink-100 dark:from-pink-950/30 dark:to-pink-900/30', border: 'border-pink-200 dark:border-pink-800', text: 'text-pink-700 dark:text-pink-300', label: 'text-pink-900 dark:text-pink-100' },
                    { bg: 'from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/30', border: 'border-orange-200 dark:border-orange-800', text: 'text-orange-700 dark:text-orange-300', label: 'text-orange-900 dark:text-orange-100' },
                    { bg: 'from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30', border: 'border-blue-200 dark:border-blue-800', text: 'text-blue-700 dark:text-blue-300', label: 'text-blue-900 dark:text-blue-100' },
                    { bg: 'from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/30', border: 'border-emerald-200 dark:border-emerald-800', text: 'text-emerald-700 dark:text-emerald-300', label: 'text-emerald-900 dark:text-emerald-100' },
                  ];
                  const color = colors[index % colors.length];
                  
                  return (
                    <div key={key} className={`text-center p-4 bg-gradient-to-br ${color.bg} border ${color.border} rounded-xl shadow-sm`}>
                      <p className={`text-xs font-semibold capitalize mb-2 ${color.label}`}>
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </p>
                      <p className={`font-bold text-lg ${color.text}`}>{value}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <Separator />

            {/* Provider Notes & Diagnosis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Provider Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed">{details.providerNotes}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Diagnosis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {details.diagnosis.map((dx, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Badge variant="outline" className="text-xs">
                        {dx.code}
                      </Badge>
                      <p className="text-sm flex-1">{dx.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Treatment Plan */}
            <Card>
              <CardHeader>
                <CardTitle>Treatment Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {details.treatmentPlan.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Linked Orders */}
            <Card>
              <CardHeader>
                <CardTitle>Orders & Prescriptions</CardTitle>
                <CardDescription>Tests and medications from this consultation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {details.linkedOrders.map((order, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        {getOrderIcon(order.type)}
                        <div>
                          <p className="font-medium text-sm">{order.name}</p>
                          <p className="text-xs text-muted-foreground capitalize">{order.type}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={getStatusColor(order.status) as "default" | "secondary"}>
                          {order.status}
                        </Badge>
                        <Button variant="ghost" size="sm" className="gap-1">
                          View <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Follow-up Instructions */}
            <Card>
              <CardHeader>
                <CardTitle>Follow-up Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4">{details.followUpInstructions}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button className="gap-2">
                    <CalendarPlus className="h-4 w-4" />
                    Schedule Follow-up
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Ask Provider Question
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Attachments */}
            <Card>
              <CardHeader>
                <CardTitle>Attachments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {details.attachments.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium text-sm">{file.name}</p>
                          <p className="text-xs text-muted-foreground">{file.size}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="gap-1">
                        <Download className="h-3 w-3" />
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}