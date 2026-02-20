import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { toast } from "sonner@2.0.3";
import { FlaskConical } from "lucide-react";

interface OrderLabTestModalProps {
  open: boolean;
  onClose: () => void;
  patientId?: string;
}

export function OrderLabTestModal({ open, onClose, patientId = '' }: OrderLabTestModalProps) {
  const [formData, setFormData] = useState({
    patientId: patientId,
    patientName: '',
    priority: 'Routine',
    clinicalInfo: '',
    specialInstructions: ''
  });

  // Sample lab tests
  const labTests = [
    { id: 'fbc', name: 'Full Blood Count (FBC)', category: 'Hematology' },
    { id: 'lipid', name: 'Lipid Profile', category: 'Chemistry' },
    { id: 'rbs', name: 'Random Blood Sugar (RBS)', category: 'Chemistry' },
    { id: 'fbs', name: 'Fasting Blood Sugar (FBS)', category: 'Chemistry' },
    { id: 'hba1c', name: 'HbA1c (Glycated Hemoglobin)', category: 'Chemistry' },
    { id: 'urea', name: 'Urea & Electrolytes', category: 'Chemistry' },
    { id: 'lft', name: 'Liver Function Test (LFT)', category: 'Chemistry' },
    { id: 'malaria', name: 'Malaria Parasite Test', category: 'Parasitology' },
    { id: 'urinalysis', name: 'Urinalysis', category: 'Microbiology' },
    { id: 'culture', name: 'Culture & Sensitivity', category: 'Microbiology' },
    { id: 'typhoid', name: 'Typhoid (Widal Test)', category: 'Serology' },
    { id: 'hepatitis', name: 'Hepatitis B Surface Antigen', category: 'Serology' },
    { id: 'hiv', name: 'HIV Screening', category: 'Serology' }
  ];

  const [selectedTests, setSelectedTests] = useState<string[]>([]);

  const handleTestToggle = (testId: string) => {
    setSelectedTests(prev =>
      prev.includes(testId)
        ? prev.filter(id => id !== testId)
        : [...prev, testId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedTests.length === 0) {
      toast.error('Please select at least one lab test');
      return;
    }

    if (!patientId && !formData.patientId) {
      toast.error('Please provide patient information');
      return;
    }

    if (!formData.clinicalInfo) {
      toast.error('Please provide clinical information');
      return;
    }

    const selectedTestNames = labTests
      .filter(test => selectedTests.includes(test.id))
      .map(test => test.name);

    console.log('Ordering lab tests:', { 
      tests: selectedTestNames, 
      ...formData, 
      patientId: patientId || formData.patientId
    });
    
    toast.success(`Lab test order placed successfully for ${selectedTests.length} test(s)`);
    onClose();
    setFormData({
      patientId: patientId,
      patientName: '',
      priority: 'Routine',
      clinicalInfo: '',
      specialInstructions: ''
    });
    setSelectedTests([]);
  };

  // Group tests by category
  const testsByCategory = labTests.reduce((acc, test) => {
    if (!acc[test.category]) {
      acc[test.category] = [];
    }
    acc[test.category].push(test);
    return acc;
  }, {} as Record<string, typeof labTests>);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-blue-100 dark:bg-blue-950/30 rounded-lg">
              <FlaskConical className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <DialogTitle>Order Laboratory Tests</DialogTitle>
              <DialogDescription>Select tests and provide clinical information</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Patient Selection (if not pre-selected) */}
          {!patientId && (
            <>
              <div>
                <Label htmlFor="patientId">Patient ID *</Label>
                <Input
                  id="patientId"
                  value={formData.patientId}
                  onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                  placeholder="e.g., PT-2024-0234"
                  required
                />
              </div>
              <div>
                <Label htmlFor="patientName">Patient Name *</Label>
                <Input
                  id="patientName"
                  value={formData.patientName}
                  onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                  placeholder="Enter patient name"
                  required
                />
              </div>
            </>
          )}

          {/* Priority */}
          <div>
            <Label htmlFor="priority">Priority *</Label>
            <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Routine">Routine</SelectItem>
                <SelectItem value="Urgent">Urgent</SelectItem>
                <SelectItem value="STAT">STAT (Immediate)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Test Selection */}
          <div>
            <Label>Select Lab Tests * (Selected: {selectedTests.length})</Label>
            <div className="mt-2 border border-border rounded-lg p-4 max-h-[300px] overflow-y-auto">
              {Object.entries(testsByCategory).map(([category, tests]) => (
                <div key={category} className="mb-4 last:mb-0">
                  <h4 className="font-medium text-sm text-primary mb-2">{category}</h4>
                  <div className="space-y-2 pl-2">
                    {tests.map((test) => (
                      <div key={test.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={test.id}
                          checked={selectedTests.includes(test.id)}
                          onCheckedChange={() => handleTestToggle(test.id)}
                        />
                        <label
                          htmlFor={test.id}
                          className="text-sm cursor-pointer flex-1"
                        >
                          {test.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Clinical Information */}
          <div>
            <Label htmlFor="clinicalInfo">Clinical Information *</Label>
            <Textarea
              id="clinicalInfo"
              value={formData.clinicalInfo}
              onChange={(e) => setFormData({ ...formData, clinicalInfo: e.target.value })}
              placeholder="Indication for test, relevant history, suspected diagnosis..."
              rows={3}
              required
            />
          </div>

          {/* Special Instructions */}
          <div>
            <Label htmlFor="specialInstructions">Special Instructions</Label>
            <Textarea
              id="specialInstructions"
              value={formData.specialInstructions}
              onChange={(e) => setFormData({ ...formData, specialInstructions: e.target.value })}
              placeholder="Any special handling or collection instructions..."
              rows={2}
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Place Lab Order</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
