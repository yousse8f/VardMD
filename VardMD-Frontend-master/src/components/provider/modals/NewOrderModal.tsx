import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Checkbox } from "../../ui/checkbox";
import { TestTube, Scan, X, Plus, Save } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface NewOrderModalProps {
  open: boolean;
  onClose: () => void;
  patientName: string;
}

export function NewOrderModal({ open, onClose, patientName }: NewOrderModalProps) {
  const [orderType, setOrderType] = useState<"lab" | "imaging">("lab");
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  const [clinicalInfo, setClinicalInfo] = useState("");
  const [priority, setPriority] = useState("routine");

  const labTests = [
    { id: "cbc", name: "Complete Blood Count (CBC)", category: "Hematology" },
    { id: "lipid", name: "Lipid Profile", category: "Chemistry" },
    { id: "glucose", name: "Fasting Blood Glucose", category: "Chemistry" },
    { id: "hba1c", name: "HbA1c", category: "Chemistry" },
    { id: "creatinine", name: "Serum Creatinine", category: "Chemistry" },
    { id: "liver", name: "Liver Function Tests (LFT)", category: "Chemistry" },
    { id: "thyroid", name: "Thyroid Function Tests", category: "Endocrine" },
    { id: "urinalysis", name: "Urinalysis", category: "Urinalysis" },
    { id: "malaria", name: "Malaria Parasite Test", category: "Microbiology" },
    { id: "typhoid", name: "Widal Test (Typhoid)", category: "Microbiology" },
  ];

  const imagingTests = [
    { id: "xray-chest", name: "Chest X-Ray", category: "X-Ray" },
    { id: "xray-abdomen", name: "Abdominal X-Ray", category: "X-Ray" },
    { id: "ultrasound-abdomen", name: "Abdominal Ultrasound", category: "Ultrasound" },
    { id: "ultrasound-pelvic", name: "Pelvic Ultrasound", category: "Ultrasound" },
    { id: "ct-head", name: "CT Scan - Head", category: "CT Scan" },
    { id: "ct-abdomen", name: "CT Scan - Abdomen/Pelvis", category: "CT Scan" },
    { id: "mri-brain", name: "MRI - Brain", category: "MRI" },
    { id: "ecg", name: "Electrocardiogram (ECG)", category: "Cardiac" },
    { id: "echo", name: "Echocardiogram", category: "Cardiac" },
  ];

  const tests = orderType === "lab" ? labTests : imagingTests;

  const handleTestToggle = (testId: string) => {
    setSelectedTests(prev =>
      prev.includes(testId)
        ? prev.filter(id => id !== testId)
        : [...prev, testId]
    );
  };

  const handleSubmit = () => {
    if (selectedTests.length === 0) {
      toast.error("Please select at least one test");
      return;
    }

    if (!clinicalInfo.trim()) {
      toast.error("Please provide clinical information");
      return;
    }

    const selectedTestNames = tests
      .filter(test => selectedTests.includes(test.id))
      .map(test => test.name)
      .join(", ");

    toast.success(`${orderType === "lab" ? "Lab" : "Imaging"} order submitted: ${selectedTestNames}`);
    
    // Reset form
    setSelectedTests([]);
    setClinicalInfo("");
    setPriority("routine");
    onClose();
  };

  const groupTestsByCategory = () => {
    const grouped: Record<string, typeof tests> = {};
    tests.forEach(test => {
      if (!grouped[test.category]) {
        grouped[test.category] = [];
      }
      grouped[test.category].push(test);
    });
    return grouped;
  };

  const groupedTests = groupTestsByCategory();

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {orderType === "lab" ? (
              <TestTube className="h-5 w-5 text-primary" />
            ) : (
              <Scan className="h-5 w-5 text-primary" />
            )}
            New Order
          </DialogTitle>
          <DialogDescription>
            Order laboratory tests or imaging studies for {patientName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Order Type Selection */}
          <Tabs value={orderType} onValueChange={(value) => {
            setOrderType(value as "lab" | "imaging");
            setSelectedTests([]);
          }}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="lab" className="flex items-center gap-2">
                <TestTube className="h-4 w-4" />
                Laboratory Tests
              </TabsTrigger>
              <TabsTrigger value="imaging" className="flex items-center gap-2">
                <Scan className="h-4 w-4" />
                Imaging Studies
              </TabsTrigger>
            </TabsList>

            <TabsContent value={orderType} className="space-y-4 mt-4">
              {/* Priority */}
              <div>
                <Label>Priority</Label>
                <Select value={priority} onValueChange={setPriority}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="routine">Routine</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="stat">STAT (Immediate)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Test Selection */}
              <div>
                <Label className="mb-3 block">Select Tests</Label>
                <div className="border rounded-lg p-4 max-h-64 overflow-y-auto space-y-4">
                  {Object.entries(groupedTests).map(([category, categoryTests]) => (
                    <div key={category}>
                      <h4 className="font-medium text-sm text-primary mb-2">{category}</h4>
                      <div className="space-y-2 ml-2">
                        {categoryTests.map((test) => (
                          <div key={test.id} className="flex items-center space-x-2">
                            <Checkbox
                              id={test.id}
                              checked={selectedTests.includes(test.id)}
                              onCheckedChange={() => handleTestToggle(test.id)}
                            />
                            <label
                              htmlFor={test.id}
                              className="text-sm cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              {test.name}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                {selectedTests.length > 0 && (
                  <p className="text-sm text-muted-foreground mt-2">
                    {selectedTests.length} test(s) selected
                  </p>
                )}
              </div>

              {/* Clinical Information */}
              <div>
                <Label htmlFor="clinical-info">Clinical Information *</Label>
                <Textarea
                  id="clinical-info"
                  placeholder="Provide relevant clinical history, symptoms, and reason for test..."
                  value={clinicalInfo}
                  onChange={(e) => setClinicalInfo(e.target.value)}
                  className="mt-1 min-h-[100px]"
                />
              </div>

              {/* Additional Instructions */}
              <div>
                <Label htmlFor="instructions">Special Instructions (Optional)</Label>
                <Textarea
                  id="instructions"
                  placeholder="Any special handling requirements or additional notes..."
                  className="mt-1"
                  rows={3}
                />
              </div>
            </TabsContent>
          </Tabs>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              <Save className="h-4 w-4 mr-2" />
              Submit Order
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
