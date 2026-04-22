import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { Separator } from "../../ui/separator";
import { 
  Calendar,
  User,
  Download,
  Share,
  FlaskConical,
  Scan,
  Pill,
  FileText,
  Clock,
  MapPin,
  Phone,
  CheckCircle,
  AlertCircle,
  XCircle,
  Info
} from "lucide-react";

interface Order {
  type: string;
  name: string;
  status: string;
  id: string;
}

interface OrderDetailModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

// Mock detailed order data based on type
const getOrderDetails = (order: Order) => {
  switch (order.type) {
    case 'lab':
      return {
        orderDate: "15 Aug 2025",
        orderedBy: "Dr. Adebayo Okafor",
        facility: "Lagos University Teaching Hospital Lab",
        priority: "Routine",
        instructions: "Fasting required 12 hours prior to collection",
        components: [
          { name: "Hemoglobin", value: "14.2 g/dL", range: "12.0-16.0", status: "normal" },
          { name: "White Blood Cells", value: "7,500 /μL", range: "4,000-11,000", status: "normal" },
          { name: "Platelets", value: "280,000 /μL", range: "150,000-450,000", status: "normal" },
          { name: "Hematocrit", value: "42%", range: "36-46%", status: "normal" }
        ],
        technician: "Biodun Adeyemi, MLT",
        collectionDate: "16 Aug 2025",
        resultDate: "16 Aug 2025",
        notes: "All values within normal limits. Continue current treatment regimen.",
        attachments: ["Lab_Results_CBC_20250816.pdf"]
      };
    
    case 'imaging':
      return {
        orderDate: "15 Aug 2025",
        orderedBy: "Dr. Adebayo Okafor",
        facility: "Lagos University Teaching Hospital Radiology",
        priority: "Routine",
        instructions: "No special preparation required",
        studyType: "Chest X-Ray (PA and Lateral)",
        indication: "Routine cardiac follow-up",
        technique: "Digital radiography performed in upright position",
        findings: "Heart size is normal. Lung fields are clear. No acute cardiopulmonary abnormalities identified.",
        impression: "Normal chest radiograph",
        radiologist: "Dr. Kemi Bakare, MD",
        performedDate: "16 Aug 2025",
        reportDate: "16 Aug 2025",
        attachments: ["Chest_XRay_Report_20250816.pdf", "Chest_XRay_Images_20250816.dcm"]
      };
    
    case 'prescription':
      return {
        orderDate: "15 Aug 2025",
        prescribedBy: "Dr. Adebayo Okafor",
        pharmacy: "Eko Pharmacy, Victoria Island",
        medication: {
          name: "Lisinopril",
          genericName: "Lisinopril",
          strength: "10mg",
          form: "Tablet",
          quantity: "30 tablets",
          supply: "30 days"
        },
        dosage: {
          instruction: "Take 1 tablet by mouth once daily",
          timing: "Morning with or without food",
          duration: "Ongoing - chronic therapy"
        },
        refills: {
          authorized: 5,
          remaining: 4,
          lastFilled: "16 Aug 2025"
        },
        warnings: [
          "May cause dizziness - use caution when driving",
          "Monitor blood pressure regularly",
          "Avoid potassium supplements unless directed"
        ],
        interactions: "No significant interactions with current medications",
        pharmacist: "Pharm. Tunde Ogundimu",
        dispensedDate: "16 Aug 2025",
        attachments: ["Prescription_Lisinopril_20250816.pdf"]
      };
    
    default:
      return null;
  }
};

const getStatusIcon = (status: string) => {
  switch (status.toLowerCase()) {
    case 'completed':
    case 'results available':
    case 'active':
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    case 'pending':
    case 'in progress':
      return <Clock className="h-4 w-4 text-yellow-500" />;
    case 'cancelled':
    case 'expired':
      return <XCircle className="h-4 w-4 text-red-500" />;
    default:
      return <Info className="h-4 w-4 text-blue-500" />;
  }
};

const getOrderIcon = (type: string) => {
  switch (type) {
    case 'lab': return <FlaskConical className="h-5 w-5 text-blue-500" />;
    case 'imaging': return <Scan className="h-5 w-5 text-purple-500" />;
    case 'prescription': return <Pill className="h-5 w-5 text-green-500" />;
    default: return <FileText className="h-5 w-5 text-gray-500" />;
  }
};

export function OrderDetailModal({ order, isOpen, onClose }: OrderDetailModalProps) {
  if (!order) return null;

  const details = getOrderDetails(order);
  if (!details) return null;

  const renderLabDetails = (details: any) => (
    <div className="space-y-6">
      {/* Lab Results */}
      <Card>
        <CardHeader>
          <CardTitle>Test Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {details.components.map((component: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">{component.name}</p>
                  <p className="text-sm text-muted-foreground">Normal Range: {component.range}</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="font-medium">{component.value}</p>
                  <div className="flex items-center gap-1">
                    {component.status === 'normal' ? (
                      <CheckCircle className="h-3 w-3 text-green-500" />
                    ) : (
                      <AlertCircle className="h-3 w-3 text-yellow-500" />
                    )}
                    <span className="text-xs capitalize">{component.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Collection Info */}
      <Card>
        <CardHeader>
          <CardTitle>Collection Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Collected: {details.collectionDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Technician: {details.technician}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">{details.facility}</span>
          </div>
        </CardContent>
      </Card>

      {/* Clinical Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Clinical Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">{details.notes}</p>
        </CardContent>
      </Card>
    </div>
  );

  const renderImagingDetails = (details: any) => (
    <div className="space-y-6">
      {/* Study Information */}
      <Card>
        <CardHeader>
          <CardTitle>Study Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <p className="font-medium">Study Type</p>
            <p className="text-sm text-muted-foreground">{details.studyType}</p>
          </div>
          <div>
            <p className="font-medium">Clinical Indication</p>
            <p className="text-sm text-muted-foreground">{details.indication}</p>
          </div>
          <div>
            <p className="font-medium">Technique</p>
            <p className="text-sm text-muted-foreground">{details.technique}</p>
          </div>
        </CardContent>
      </Card>

      {/* Findings */}
      <Card>
        <CardHeader>
          <CardTitle>Findings</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm mb-4">{details.findings}</p>
          <div className="p-3 bg-muted rounded-lg">
            <p className="font-medium text-sm">Impression:</p>
            <p className="text-sm">{details.impression}</p>
          </div>
        </CardContent>
      </Card>

      {/* Report Info */}
      <Card>
        <CardHeader>
          <CardTitle>Report Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Performed: {details.performedDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Reported: {details.reportDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Radiologist: {details.radiologist}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPrescriptionDetails = (details: any) => (
    <div className="space-y-6">
      {/* Medication Details */}
      <Card>
        <CardHeader>
          <CardTitle>Medication Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-medium">Brand Name</p>
              <p className="text-sm text-muted-foreground">{details.medication.name}</p>
            </div>
            <div>
              <p className="font-medium">Generic Name</p>
              <p className="text-sm text-muted-foreground">{details.medication.genericName}</p>
            </div>
            <div>
              <p className="font-medium">Strength</p>
              <p className="text-sm text-muted-foreground">{details.medication.strength}</p>
            </div>
            <div>
              <p className="font-medium">Form</p>
              <p className="text-sm text-muted-foreground">{details.medication.form}</p>
            </div>
            <div>
              <p className="font-medium">Quantity</p>
              <p className="text-sm text-muted-foreground">{details.medication.quantity}</p>
            </div>
            <div>
              <p className="font-medium">Days Supply</p>
              <p className="text-sm text-muted-foreground">{details.medication.supply}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dosage Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>Dosage Instructions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <p className="font-medium">Instructions</p>
            <p className="text-sm text-muted-foreground">{details.dosage.instruction}</p>
          </div>
          <div>
            <p className="font-medium">Timing</p>
            <p className="text-sm text-muted-foreground">{details.dosage.timing}</p>
          </div>
          <div>
            <p className="font-medium">Duration</p>
            <p className="text-sm text-muted-foreground">{details.dosage.duration}</p>
          </div>
        </CardContent>
      </Card>

      {/* Refill Information */}
      <Card>
        <CardHeader>
          <CardTitle>Refill Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="font-medium">Authorized</p>
              <p className="text-sm text-muted-foreground">{details.refills.authorized}</p>
            </div>
            <div>
              <p className="font-medium">Remaining</p>
              <p className="text-sm text-muted-foreground">{details.refills.remaining}</p>
            </div>
            <div>
              <p className="font-medium">Last Filled</p>
              <p className="text-sm text-muted-foreground">{details.refills.lastFilled}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Warnings & Interactions */}
      <Card>
        <CardHeader>
          <CardTitle>Important Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="font-medium mb-2">Warnings</p>
            <ul className="space-y-1">
              {details.warnings.map((warning: string, index: number) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <AlertCircle className="h-3 w-3 text-yellow-500 mt-0.5 flex-shrink-0" />
                  {warning}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-medium mb-2">Drug Interactions</p>
            <p className="text-sm text-muted-foreground">{details.interactions}</p>
          </div>
        </CardContent>
      </Card>

      {/* Pharmacy Info */}
      <Card>
        <CardHeader>
          <CardTitle>Pharmacy Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">{details.pharmacy}</span>
          </div>
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Dispensed by: {details.pharmacist}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Dispensed: {details.dispensedDate}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <DialogHeader className="p-6 pb-4">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <DialogTitle className="flex items-center gap-2">
                {getOrderIcon(order.type)}
                {order.name} - Details
              </DialogTitle>
              <DialogDescription>
                Detailed information for this {order.type === 'lab' ? 'laboratory test' : order.type === 'imaging' ? 'imaging study' : 'prescription'} from your consultation.
              </DialogDescription>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {details.orderDate || details.prescribedBy ? 'Ordered' : 'Date'}: {details.orderDate}
                </span>
                <div className="flex items-center gap-1">
                  {getStatusIcon(order.status)}
                  <Badge variant={order.status === 'Results Available' || order.status === 'Completed' ? 'default' : 'secondary'}>
                    {order.status}
                  </Badge>
                </div>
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
            {/* Provider/Order Info */}
            <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                {getOrderIcon(order.type)}
              </div>
              <div>
                <h3 className="font-medium">
                  {order.type === 'prescription' ? 'Prescribed' : 'Ordered'} by: {details.orderedBy || details.prescribedBy}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {details.facility || details.pharmacy}
                </p>
                {details.priority && (
                  <Badge variant="outline" className="mt-1">
                    {details.priority}
                  </Badge>
                )}
              </div>
            </div>

            {/* Special Instructions */}
            {details.instructions && (
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <div className="flex items-start gap-2">
                  <Info className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-blue-900 dark:text-blue-100">Instructions</p>
                    <p className="text-sm text-blue-700 dark:text-blue-300">{details.instructions}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Type-specific content */}
            {order.type === 'lab' && renderLabDetails(details)}
            {order.type === 'imaging' && renderImagingDetails(details)}
            {order.type === 'prescription' && renderPrescriptionDetails(details)}

            {/* Attachments */}
            {details.attachments && details.attachments.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Attachments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {details.attachments.map((file: string, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium text-sm">{file}</p>
                            <p className="text-xs text-muted-foreground">PDF Document</p>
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
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}