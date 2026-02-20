import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { toast } from "sonner@2.0.3";
import { Pill, Plus, Trash2 } from "lucide-react";

interface DrugItem {
  id: string;
  drugName: string;
  dosage: string;
  frequency: string;
  route: string;
  duration: string;
  quantity: string;
  instructions: string;
}

interface OrderDrugsModalProps {
  open: boolean;
  onClose: () => void;
  patientId?: string;
}

export function OrderDrugsModal({ open, onClose, patientId = '' }: OrderDrugsModalProps) {
  const [formData, setFormData] = useState({
    patientId: patientId,
    patientName: '',
    diagnosis: ''
  });

  const [drugs, setDrugs] = useState<DrugItem[]>([
    {
      id: '1',
      drugName: '',
      dosage: '',
      frequency: '',
      route: 'Oral',
      duration: '',
      quantity: '',
      instructions: ''
    }
  ]);

  const frequencies = [
    'Once daily',
    'Twice daily',
    '3 times daily',
    '4 times daily',
    'Every 4 hours',
    'Every 6 hours',
    'Every 8 hours',
    'Every 12 hours',
    'As needed (PRN)',
    'Before meals',
    'After meals',
    'At bedtime'
  ];

  const routes = [
    'Oral',
    'Sublingual',
    'Intravenous (IV)',
    'Intramuscular (IM)',
    'Subcutaneous (SC)',
    'Topical',
    'Rectal',
    'Inhalation',
    'Ophthalmic',
    'Otic'
  ];

  const addDrug = () => {
    setDrugs([
      ...drugs,
      {
        id: Date.now().toString(),
        drugName: '',
        dosage: '',
        frequency: '',
        route: 'Oral',
        duration: '',
        quantity: '',
        instructions: ''
      }
    ]);
  };

  const removeDrug = (id: string) => {
    if (drugs.length === 1) {
      toast.error('At least one drug must be in the prescription');
      return;
    }
    setDrugs(drugs.filter(drug => drug.id !== id));
  };

  const updateDrug = (id: string, field: keyof DrugItem, value: string) => {
    setDrugs(drugs.map(drug =>
      drug.id === id ? { ...drug, [field]: value } : drug
    ));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate patient info
    if (!patientId && !formData.patientId) {
      toast.error('Please provide patient information');
      return;
    }

    // Validate all drugs
    const invalidDrug = drugs.find(drug =>
      !drug.drugName || !drug.dosage || !drug.frequency || !drug.duration || !drug.quantity
    );

    if (invalidDrug) {
      toast.error('Please fill in all required fields for all medications');
      return;
    }

    console.log('Ordering drugs:', { drugs, ...formData, patientId: patientId || formData.patientId });
    
    toast.success(`Prescription created for ${drugs.length} medication(s)`);
    onClose();
    setFormData({
      patientId: patientId,
      patientName: '',
      diagnosis: ''
    });
    setDrugs([
      {
        id: '1',
        drugName: '',
        dosage: '',
        frequency: '',
        route: 'Oral',
        duration: '',
        quantity: '',
        instructions: ''
      }
    ]);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-lg">
              <Pill className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <DialogTitle>Order Drugs for Patient</DialogTitle>
              <DialogDescription>Create a prescription with one or more medications</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Patient Selection (if not pre-selected) */}
          {!patientId && (
            <div className="p-4 border border-border rounded-lg space-y-4 bg-muted/30">
              <h4 className="font-medium">Patient Information</h4>
              <div className="grid grid-cols-2 gap-4">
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
              </div>
              <div>
                <Label htmlFor="diagnosis">Diagnosis</Label>
                <Input
                  id="diagnosis"
                  value={formData.diagnosis}
                  onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                  placeholder="Enter diagnosis"
                />
              </div>
            </div>
          )}

          {drugs.map((drug, index) => (
            <div key={drug.id} className="p-4 border border-border rounded-lg space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Medication #{index + 1}</h4>
                {drugs.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeDrug(drug.id)}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label>Drug Name *</Label>
                  <Input
                    value={drug.drugName}
                    onChange={(e) => updateDrug(drug.id, 'drugName', e.target.value)}
                    placeholder="e.g., Paracetamol 500mg"
                    required
                  />
                </div>

                <div>
                  <Label>Dosage *</Label>
                  <Input
                    value={drug.dosage}
                    onChange={(e) => updateDrug(drug.id, 'dosage', e.target.value)}
                    placeholder="e.g., 500mg, 2 tablets"
                    required
                  />
                </div>

                <div>
                  <Label>Frequency *</Label>
                  <Select 
                    value={drug.frequency} 
                    onValueChange={(value) => updateDrug(drug.id, 'frequency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      {frequencies.map((freq) => (
                        <SelectItem key={freq} value={freq}>
                          {freq}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Route *</Label>
                  <Select 
                    value={drug.route} 
                    onValueChange={(value) => updateDrug(drug.id, 'route', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {routes.map((route) => (
                        <SelectItem key={route} value={route}>
                          {route}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Duration *</Label>
                  <Input
                    value={drug.duration}
                    onChange={(e) => updateDrug(drug.id, 'duration', e.target.value)}
                    placeholder="e.g., 7 days, 2 weeks"
                    required
                  />
                </div>

                <div>
                  <Label>Quantity *</Label>
                  <Input
                    type="number"
                    value={drug.quantity}
                    onChange={(e) => updateDrug(drug.id, 'quantity', e.target.value)}
                    placeholder="Total quantity"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <Label>Special Instructions</Label>
                  <Textarea
                    value={drug.instructions}
                    onChange={(e) => updateDrug(drug.id, 'instructions', e.target.value)}
                    placeholder="e.g., Take with food, Avoid alcohol..."
                    rows={2}
                  />
                </div>
              </div>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            onClick={addDrug}
            className="w-full"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Another Medication
          </Button>

          <div className="bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
            <p className="text-sm text-yellow-900 dark:text-yellow-200">
              <strong>Note:</strong> All prescriptions will be sent to the pharmacy for dispensing. 
              Ensure dosages and instructions are clear and accurate.
            </p>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Create Prescription</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
