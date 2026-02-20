import { useState } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../../ui/dialog";
import { 
  ArrowLeft,
  Scan,
  Calendar,
  Clock,
  MapPin,
  Download,
  MessageSquare,
  CalendarPlus,
  Share,
  AlertTriangle,
  CheckCircle,
  Eye,
  ZoomIn,
  ZoomOut,
  RotateCw,
  ExternalLink,
  QrCode
} from "lucide-react";

interface ImagingOrder {
  id: string;
  modality: string;
  studyType: string;
  orderDate: string;
  scheduledDate?: string;
  completedDate?: string;
  status: 'Pending' | 'Scheduled' | 'Completed' | 'Report Available';
  provider: {
    name: string;
    specialty: string;
  };
  encounter: {
    id: string;
    date: string;
  };
  priority: 'Routine' | 'Urgent' | 'STAT';
  facility: {
    name: string;
    location: string;
  };
  hasResults: boolean;
  hasImages: boolean;
  preparationInstructions?: string;
  bodyPart: string;
}

interface ImagingDetailProps {
  imaging: ImagingOrder;
  onBack: () => void;
}

// Mock imaging results data
const getImagingResults = (imagingId: string) => {
  const resultsData: { [key: string]: any } = {
    img_001: {
      radiologistReport: "FINDINGS: The lungs are clear with no evidence of infiltrates, masses, or pleural effusions. The cardiac silhouette is normal in size and contour. The mediastinal structures appear normal. No acute cardiopulmonary abnormalities are identified.\n\nIMPRESSION: Normal chest radiograph.",
      findings: [
        { finding: "Lungs", description: "Clear, no infiltrates or masses" },
        { finding: "Heart", description: "Normal size and contour" },
        { finding: "Mediastinum", description: "Normal appearance" },
        { finding: "Pleura", description: "No effusions" }
      ],
      impression: "Normal chest radiograph. No acute cardiopulmonary abnormalities.",
      recommendations: "No follow-up imaging required unless clinically indicated.",
      images: [
        { id: "img1", view: "PA View", url: "/api/placeholder/400/500", description: "Posteroanterior chest X-ray" },
        { id: "img2", view: "Lateral View", url: "/api/placeholder/400/500", description: "Lateral chest X-ray" }
      ],
      radiologist: {
        name: "Dr. Yemi Ogundimu",
        specialty: "Radiologist",
        readDate: "16 Aug 2025"
      }
    },
    img_002: {
      radiologistReport: "FINDINGS: The liver demonstrates normal echogenicity and texture. No focal lesions are identified. The gallbladder appears normal with no stones or wall thickening. The pancreas is partially visualized and appears normal. The kidneys show normal size and echogenicity bilaterally.\n\nIMPRESSION: Normal abdominal ultrasound examination.",
      findings: [
        { finding: "Liver", description: "Normal echogenicity, no focal lesions" },
        { finding: "Gallbladder", description: "Normal, no stones" },
        { finding: "Pancreas", description: "Normal (partially visualized)" },
        { finding: "Kidneys", description: "Normal size and echogenicity bilaterally" }
      ],
      impression: "Normal abdominal ultrasound. No pathological findings identified.",
      recommendations: "Routine follow-up as clinically indicated.",
      images: [
        { id: "img1", view: "Liver Sagittal", url: "/api/placeholder/400/300", description: "Sagittal view of liver" },
        { id: "img2", view: "Liver Transverse", url: "/api/placeholder/400/300", description: "Transverse view of liver" },
        { id: "img3", view: "Gallbladder", url: "/api/placeholder/400/300", description: "Gallbladder ultrasound" },
        { id: "img4", view: "Right Kidney", url: "/api/placeholder/400/300", description: "Right kidney ultrasound" }
      ],
      radiologist: {
        name: "Dr. Adebisi Oseni",
        specialty: "Radiologist", 
        readDate: "10 Aug 2025"
      }
    }
  };

  return resultsData[imagingId] || null;
};

const getStatusProgress = (status: string) => {
  switch (status) {
    case 'Pending': return 25;
    case 'Scheduled': return 50;
    case 'Completed': return 75;
    case 'Report Available': return 100;
    default: return 0;
  }
};

export function ImagingDetail({ imaging, onBack }: ImagingDetailProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const results = getImagingResults(imaging.id);
  const progress = getStatusProgress(imaging.status);

  const ImageViewer = ({ image }: { image: any }) => (
    <Dialog>
      <DialogTrigger asChild>
        <div className="relative cursor-pointer group">
          <img 
            src={image.url} 
            alt={image.description}
            className="w-full h-48 object-cover rounded-lg border"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all rounded-lg flex items-center justify-center">
            <Eye className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="absolute bottom-2 left-2 right-2">
            <Badge variant="secondary" className="text-xs">
              {image.view}
            </Badge>
          </div>
        </div>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>{image.view}</DialogTitle>
          <DialogDescription>{image.description}</DialogDescription>
        </DialogHeader>
        <div className="relative">
          <img 
            src={image.url} 
            alt={image.description}
            className="w-full h-auto max-h-[70vh] object-contain"
          />
          <div className="absolute top-4 right-4 flex gap-2">
            <Button variant="secondary" size="sm" className="p-2">
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="secondary" size="sm" className="p-2">
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button variant="secondary" size="sm" className="p-2">
              <RotateCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Imaging
        </Button>
      </div>

      {/* Imaging Order Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardTitle className="flex items-center gap-2">
                <Scan className="h-5 w-5 text-purple-600" />
                {imaging.modality}
              </CardTitle>
              <CardDescription className="flex items-center gap-4">
                <Badge variant="outline">{imaging.studyType}</Badge>
                <Badge variant="outline">{imaging.bodyPart}</Badge>
                {imaging.priority !== 'Routine' && (
                  <Badge variant={imaging.priority === 'STAT' ? 'destructive' : 'secondary'}>
                    {imaging.priority}
                  </Badge>
                )}
              </CardDescription>
            </div>
            
            <div className="flex gap-2">
              {results && (
                <>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Share className="h-4 w-4" />
                    Share
                  </Button>
                </>
              )}
              {imaging.status === 'Scheduled' && (
                <Button variant="outline" size="sm" className="gap-2">
                  <QrCode className="h-4 w-4" />
                  Check-in QR
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Status Progress */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Study Progress</h4>
              <Badge variant={progress === 100 ? 'default' : 'secondary'}>
                {imaging.status}
              </Badge>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Ordered</span>
              <span>Scheduled</span>
              <span>Performed</span>
              <span>Report</span>
            </div>
          </div>

          {/* Order Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Order Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Ordered: {imaging.orderDate}</span>
                  </div>
                  {imaging.scheduledDate && (
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>Scheduled: {imaging.scheduledDate}</span>
                    </div>
                  )}
                  {imaging.completedDate && (
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Completed: {imaging.completedDate}</span>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Provider</h4>
                <div className="text-sm">
                  <p>{imaging.provider.name}</p>
                  <p className="text-muted-foreground">{imaging.provider.specialty}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Imaging Facility</h4>
                <div className="space-y-2 text-sm">
                  <p>{imaging.facility.name}</p>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{imaging.facility.location}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Linked Consultation</h4>
                <Button variant="outline" size="sm" className="gap-2">
                  View Encounter <ExternalLink className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>

          {imaging.preparationInstructions && (
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-orange-800">Preparation Instructions</h4>
                  <p className="text-sm text-orange-700">{imaging.preparationInstructions}</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Images */}
      {results && results.images && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Images ({results.images.length})
            </CardTitle>
            <CardDescription>Click on any image to view in full size</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.images.map((image: any) => (
                <ImageViewer key={image.id} image={image} />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Report */}
      {results && (
        <>
          {/* Radiologist Information */}
          <Card>
            <CardHeader>
              <CardTitle>Radiologist Report</CardTitle>
              <CardDescription>
                Read by {results.radiologist.name} • {results.radiologist.readDate}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none">
                <div className="whitespace-pre-line text-sm leading-relaxed">
                  {results.radiologistReport}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Structured Findings */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Key Findings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {results.findings.map((finding: any, index: number) => (
                    <div key={index} className="border-l-2 border-blue-200 pl-4">
                      <h4 className="font-medium text-sm">{finding.finding}</h4>
                      <p className="text-sm text-muted-foreground">{finding.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Clinical Impression</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed">{results.impression}</p>
                
                <div>
                  <h4 className="font-medium mb-2">Recommendations</h4>
                  <p className="text-sm text-muted-foreground">{results.recommendations}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Discuss Results
                </Button>
                <Button variant="outline" className="gap-2">
                  <CalendarPlus className="h-4 w-4" />
                  Schedule Follow-up
                </Button>
                <Button variant="outline" className="gap-2">
                  <Share className="h-4 w-4" />
                  Share with Provider
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Pending Report */}
      {!results && imaging.status !== 'Pending' && (
        <Card>
          <CardContent className="py-12 text-center">
            <Clock className="h-12 w-12 text-purple-600 mx-auto mb-4" />
            <h3>Report Pending</h3>
            <p className="text-muted-foreground mb-4">
              Your imaging study has been completed and the radiologist is preparing the report.
            </p>
            <Button variant="outline" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Contact Facility
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Scheduled Appointment */}
      {imaging.status === 'Scheduled' && (
        <Card>
          <CardContent className="py-12 text-center">
            <Calendar className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3>Appointment Scheduled</h3>
            <p className="text-muted-foreground mb-4">
              Your imaging appointment is scheduled for {imaging.scheduledDate}
            </p>
            <div className="flex justify-center gap-3">
              <Button className="gap-2">
                <QrCode className="h-4 w-4" />
                Get Check-in QR
              </Button>
              <Button variant="outline" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                Contact Facility
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}