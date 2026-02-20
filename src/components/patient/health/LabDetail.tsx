import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { 
  ArrowLeft,
  FlaskConical,
  Calendar,
  Clock,
  MapPin,
  Download,
  MessageSquare,
  CalendarPlus,
  Share,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  ExternalLink
} from "lucide-react";

interface LabOrder {
  id: string;
  testName: string;
  testType: string;
  orderDate: string;
  collectionDate?: string;
  resultDate?: string;
  status: 'Pending Collection' | 'Sample Collected' | 'In Progress' | 'Results Available';
  provider: {
    name: string;
    specialty: string;
  };
  encounter: {
    id: string;
    date: string;
  };
  priority: 'Routine' | 'Urgent' | 'STAT';
  lab: {
    name: string;
    location: string;
  };
  hasResults: boolean;
  specialInstructions?: string;
}

interface LabDetailProps {
  lab: LabOrder;
  onBack: () => void;
}

// Mock lab results data
const getLabResults = (labId: string) => {
  const resultsData: { [key: string]: any } = {
    lab_001: {
      results: [
        { parameter: "White Blood Cells", value: "6.8", unit: "10³/μL", referenceRange: "4.0-11.0", flag: "Normal" },
        { parameter: "Red Blood Cells", value: "4.5", unit: "10⁶/μL", referenceRange: "4.2-5.4", flag: "Normal" },
        { parameter: "Hemoglobin", value: "13.2", unit: "g/dL", referenceRange: "12.0-15.5", flag: "Normal" },
        { parameter: "Hematocrit", value: "39.8", unit: "%", referenceRange: "36.0-46.0", flag: "Normal" },
        { parameter: "Platelets", value: "285", unit: "10³/μL", referenceRange: "150-400", flag: "Normal" }
      ],
      summary: "Complete blood count within normal limits. No evidence of anemia, infection, or bleeding disorders.",
      criticalValues: [],
      providerNotes: "Results are reassuring. Continue current management plan."
    },
    lab_002: {
      results: [
        { parameter: "Total Cholesterol", value: "195", unit: "mg/dL", referenceRange: "<200", flag: "Normal" },
        { parameter: "LDL Cholesterol", value: "118", unit: "mg/dL", referenceRange: "<100", flag: "High", critical: true },
        { parameter: "HDL Cholesterol", value: "52", unit: "mg/dL", referenceRange: ">40", flag: "Normal" },
        { parameter: "Triglycerides", value: "125", unit: "mg/dL", referenceRange: "<150", flag: "Normal" }
      ],
      summary: "Lipid panel shows elevated LDL cholesterol. Dietary modification and continued statin therapy recommended.",
      criticalValues: ["LDL Cholesterol elevated at 118 mg/dL"],
      providerNotes: "LDL remains slightly elevated despite medication. Consider lifestyle counseling and possible dose adjustment."
    },
    lab_003: {
      results: [
        { parameter: "HbA1c", value: "7.2", unit: "%", referenceRange: "<7.0", flag: "High", critical: true },
        { parameter: "Estimated Average Glucose", value: "160", unit: "mg/dL", referenceRange: "<154", flag: "High" }
      ],
      summary: "HbA1c shows improvement from previous 8.1%. Continue current diabetes management with close monitoring.",
      criticalValues: ["HbA1c elevated at 7.2%"],
      providerNotes: "Good improvement in diabetes control. Target remains <7%. Consider medication adjustment if next result not improved."
    }
  };

  return resultsData[labId] || null;
};

const getStatusProgress = (status: string) => {
  switch (status) {
    case 'Pending Collection': return 25;
    case 'Sample Collected': return 50;
    case 'In Progress': return 75;
    case 'Results Available': return 100;
    default: return 0;
  }
};

export function LabDetail({ lab, onBack }: LabDetailProps) {
  const results = getLabResults(lab.id);
  const progress = getStatusProgress(lab.status);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Lab Tests
        </Button>
      </div>

      {/* Lab Order Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardTitle className="flex items-center gap-2">
                <FlaskConical className="h-5 w-5 text-blue-600" />
                {lab.testName}
              </CardTitle>
              <CardDescription className="flex items-center gap-4">
                <Badge variant="outline">{lab.testType}</Badge>
                {lab.priority !== 'Routine' && (
                  <Badge variant={lab.priority === 'STAT' ? 'destructive' : 'secondary'}>
                    {lab.priority}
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
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Status Progress */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Test Progress</h4>
              <Badge variant={progress === 100 ? 'default' : 'secondary'}>
                {lab.status}
              </Badge>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Ordered</span>
              <span>Collected</span>
              <span>Processing</span>
              <span>Complete</span>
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
                    <span>Ordered: {lab.orderDate}</span>
                  </div>
                  {lab.collectionDate && (
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>Collected: {lab.collectionDate}</span>
                    </div>
                  )}
                  {lab.resultDate && (
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Results: {lab.resultDate}</span>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Provider</h4>
                <div className="text-sm">
                  <p>{lab.provider.name}</p>
                  <p className="text-muted-foreground">{lab.provider.specialty}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Laboratory</h4>
                <div className="space-y-2 text-sm">
                  <p>{lab.lab.name}</p>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{lab.lab.location}</span>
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

          {lab.specialInstructions && (
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-orange-800">Special Instructions</h4>
                  <p className="text-sm text-orange-700">{lab.specialInstructions}</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Lab Results */}
      {results && (
        <>
          {/* Critical Values Alert */}
          {results.criticalValues.length > 0 && (
            <Card className="border-orange-200 bg-orange-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-800">
                  <AlertTriangle className="h-5 w-5" />
                  Attention Required
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1">
                  {results.criticalValues.map((value: string, index: number) => (
                    <li key={index} className="text-sm text-orange-700">• {value}</li>
                  ))}
                </ul>
                <Button className="mt-3 gap-2" size="sm">
                  <MessageSquare className="h-4 w-4" />
                  Discuss with Provider
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Results Table */}
          <Card>
            <CardHeader>
              <CardTitle>Test Results</CardTitle>
              <CardDescription>Reference ranges are for adults and may vary by laboratory</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Parameter</th>
                      <th className="text-left py-2">Value</th>
                      <th className="text-left py-2">Unit</th>
                      <th className="text-left py-2">Reference Range</th>
                      <th className="text-left py-2">Flag</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.results.map((result: any, index: number) => (
                      <tr key={index} className="border-b">
                        <td className="py-2">{result.parameter}</td>
                        <td className="py-2 font-medium">{result.value}</td>
                        <td className="py-2 text-muted-foreground">{result.unit}</td>
                        <td className="py-2 text-muted-foreground">{result.referenceRange}</td>
                        <td className="py-2">
                          <Badge 
                            variant={result.flag === 'Normal' ? 'secondary' : 
                                   result.critical ? 'destructive' : 'default'}
                            className="text-xs"
                          >
                            {result.flag}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Summary & Provider Notes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Result Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{results.summary}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Provider Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{results.providerNotes}</p>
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
                  <TrendingUp className="h-4 w-4" />
                  View Trends
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Pending Results */}
      {!results && (
        <Card>
          <CardContent className="py-12 text-center">
            <Clock className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3>Results Pending</h3>
            <p className="text-muted-foreground mb-4">
              Your test results are being processed and will be available soon.
            </p>
            <Button variant="outline" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Contact Lab
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}