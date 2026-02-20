import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Pill, X, Plus, Save, Search } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface NewRxModalProps {
  open: boolean;
  onClose: () => void;
  patientName: string;
}

export function NewRxModal({ open, onClose, patientName }: NewRxModalProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMedication, setSelectedMedication] = useState<string | null>(null);
  const [dosage, setDosage] = useState("");
  const [route, setRoute] = useState("oral");
  const [frequency, setFrequency] = useState("");
  const [duration, setDuration] = useState("");
  const [quantity, setQuantity] = useState("");
  const [refills, setRefills] = useState("0");
  const [instructions, setInstructions] = useState("");
  const [substitutionAllowed, setSubstitutionAllowed] = useState(false);

  // Common Nigerian medications
  const medications = [
    { id: "1", name: "Amlodipine", strength: "5mg, 10mg", category: "Antihypertensive" },
    { id: "2", name: "Lisinopril", strength: "10mg, 20mg", category: "Antihypertensive" },
    { id: "3", name: "Metformin", strength: "500mg, 850mg, 1000mg", category: "Antidiabetic" },
    { id: "4", name: "Glibenclamide", strength: "5mg", category: "Antidiabetic" },
    { id: "5", name: "Atorvastatin", strength: "10mg, 20mg, 40mg", category: "Lipid-lowering" },
    { id: "6", name: "Amoxicillin", strength: "250mg, 500mg", category: "Antibiotic" },
    { id: "7", name: "Ciprofloxacin", strength: "500mg", category: "Antibiotic" },
    { id: "8", name: "Azithromycin", strength: "250mg, 500mg", category: "Antibiotic" },
    { id: "9", name: "Omeprazole", strength: "20mg, 40mg", category: "Proton Pump Inhibitor" },
    { id: "10", name: "Paracetamol", strength: "500mg, 1000mg", category: "Analgesic/Antipyretic" },
    { id: "11", name: "Ibuprofen", strength: "200mg, 400mg", category: "NSAID" },
    { id: "12", name: "Diclofenac", strength: "50mg, 75mg", category: "NSAID" },
    { id: "13", name: "Salbutamol", strength: "100mcg inhaler", category: "Bronchodilator" },
    { id: "14", name: "Artemether/Lumefantrine", strength: "20/120mg", category: "Antimalarial" },
    { id: "15", name: "Hydrochlorothiazide", strength: "12.5mg, 25mg", category: "Diuretic" },
  ];

  const filteredMedications = medications.filter(med =>
    med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = () => {
    if (!selectedMedication) {
      toast.error("Please select a medication");
      return;
    }

    if (!dosage) {
      toast.error("Please enter dosage");
      return;
    }

    if (!frequency) {
      toast.error("Please enter frequency");
      return;
    }

    if (!duration) {
      toast.error("Please enter duration");
      return;
    }

    if (!quantity) {
      toast.error("Please enter quantity");
      return;
    }

    const med = medications.find(m => m.id === selectedMedication);
    toast.success(`Prescription created: ${med?.name} ${dosage} - ${frequency} for ${duration}`);
    
    // Reset form
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setSearchTerm("");
    setSelectedMedication(null);
    setDosage("");
    setRoute("oral");
    setFrequency("");
    setDuration("");
    setQuantity("");
    setRefills("0");
    setInstructions("");
    setSubstitutionAllowed(false);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Pill className="h-5 w-5 text-primary" />
            New Prescription
          </DialogTitle>
          <DialogDescription>
            Create a new prescription for {patientName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Medication Search */}
          <div>
            <Label htmlFor="medication-search">Search Medication *</Label>
            <div className="relative mt-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="medication-search"
                placeholder="Search by medication name or category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            {searchTerm && (
              <div className="mt-2 border rounded-lg max-h-48 overflow-y-auto">
                {filteredMedications.length > 0 ? (
                  filteredMedications.map((med) => (
                    <button
                      key={med.id}
                      onClick={() => {
                        setSelectedMedication(med.id);
                        setSearchTerm(med.name);
                      }}
                      className={`w-full text-left px-4 py-2 hover:bg-muted/50 border-b last:border-b-0 ${
                        selectedMedication === med.id ? 'bg-primary/10' : ''
                      }`}
                    >
                      <p className="font-medium">{med.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {med.strength} • {med.category}
                      </p>
                    </button>
                  ))
                ) : (
                  <p className="px-4 py-3 text-sm text-muted-foreground">No medications found</p>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Dosage */}
            <div>
              <Label htmlFor="dosage">Dosage *</Label>
              <Input
                id="dosage"
                placeholder="e.g., 10mg, 500mg"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                className="mt-1"
              />
            </div>

            {/* Route */}
            <div>
              <Label htmlFor="route">Route *</Label>
              <Select value={route} onValueChange={setRoute}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="oral">Oral</SelectItem>
                  <SelectItem value="topical">Topical</SelectItem>
                  <SelectItem value="injection">Injection (IM/IV)</SelectItem>
                  <SelectItem value="inhaled">Inhaled</SelectItem>
                  <SelectItem value="sublingual">Sublingual</SelectItem>
                  <SelectItem value="rectal">Rectal</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Frequency */}
            <div>
              <Label htmlFor="frequency">Frequency *</Label>
              <Select value={frequency} onValueChange={setFrequency}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="once-daily">Once daily</SelectItem>
                  <SelectItem value="twice-daily">Twice daily</SelectItem>
                  <SelectItem value="three-times-daily">Three times daily</SelectItem>
                  <SelectItem value="four-times-daily">Four times daily</SelectItem>
                  <SelectItem value="every-4-hours">Every 4 hours</SelectItem>
                  <SelectItem value="every-6-hours">Every 6 hours</SelectItem>
                  <SelectItem value="every-8-hours">Every 8 hours</SelectItem>
                  <SelectItem value="every-12-hours">Every 12 hours</SelectItem>
                  <SelectItem value="as-needed">As needed (PRN)</SelectItem>
                  <SelectItem value="at-bedtime">At bedtime</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Duration */}
            <div>
              <Label htmlFor="duration">Duration *</Label>
              <Input
                id="duration"
                placeholder="e.g., 7 days, 2 weeks"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="mt-1"
              />
            </div>

            {/* Quantity */}
            <div>
              <Label htmlFor="quantity">Quantity *</Label>
              <Input
                id="quantity"
                type="number"
                placeholder="e.g., 30 tablets"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="mt-1"
              />
            </div>

            {/* Refills */}
            <div>
              <Label htmlFor="refills">Refills Allowed</Label>
              <Select value={refills} onValueChange={setRefills}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">No refills</SelectItem>
                  <SelectItem value="1">1 refill</SelectItem>
                  <SelectItem value="2">2 refills</SelectItem>
                  <SelectItem value="3">3 refills</SelectItem>
                  <SelectItem value="6">6 refills</SelectItem>
                  <SelectItem value="12">12 refills</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Instructions */}
          <div>
            <Label htmlFor="instructions">Patient Instructions</Label>
            <Textarea
              id="instructions"
              placeholder="e.g., Take with food, Avoid alcohol, Take on empty stomach..."
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="mt-1 min-h-[80px]"
            />
          </div>

          {/* Substitution */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="substitution"
              checked={substitutionAllowed}
              onCheckedChange={(checked) => setSubstitutionAllowed(checked as boolean)}
            />
            <label
              htmlFor="substitution"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Allow generic substitution
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={() => {
              resetForm();
              onClose();
            }}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              <Save className="h-4 w-4 mr-2" />
              Create Prescription
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
