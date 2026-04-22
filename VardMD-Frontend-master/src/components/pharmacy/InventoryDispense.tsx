import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";
import { ArrowLeft, Package, CheckCircle, AlertTriangle, User, Pill, Truck, CreditCard } from "lucide-react";
import { toast } from "sonner@2.0.3";
import type { Prescription, InventoryItem } from "./PharmacyDashboard";

interface InventoryDispenseProps {
  prescription?: Prescription;
  onBack: () => void;
  onComplete: () => void;
}

export function InventoryDispense({ prescription, onBack, onComplete }: InventoryDispenseProps) {
  const [dispensingMethod, setDispensingMethod] = useState<'pickup' | 'delivery'>('pickup');
  const [dispenseQuantities, setDispenseQuantities] = useState<Record<string, number>>(() => {
    // Initialize with prescription quantities from items array
    const initialQuantities: Record<string, number> = {};
    if (prescription?.items && Array.isArray(prescription.items)) {
      prescription.items.forEach(item => {
        initialQuantities[item.id] = item.quantity;
      });
    }
    return initialQuantities;
  });
  const [selectedBatches, setSelectedBatches] = useState<Record<string, string>>({});
  const [dispensingNotes, setDispensingNotes] = useState("");
  const [patientSignature, setPatientSignature] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'insurance' | 'subscription'>('cash');

  // Safety check for prescription data
  if (!prescription || !prescription.items || !Array.isArray(prescription.items)) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Invalid Prescription Data</h3>
          <p className="text-gray-600 mb-4">The prescription data is missing or corrupted.</p>
          <Button onClick={onBack} variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Queue
          </Button>
        </div>
      </div>
    );
  }

  // Mock inventory data with Nigerian suppliers
  const mockInventory: Record<string, InventoryItem[]> = {
    "Amoxicillin": [
      {
        id: "inv-001",
        medicationName: "Amoxicillin",
        genericName: "Amoxicillin",
        stockQuantity: 120,
        batchNumber: "AMX-2024-08-001",
        expiryDate: "2026-08-30",
        unitPrice: 1500,
        supplier: "Emzor Pharmaceutical Industries"
      },
      {
        id: "inv-002",
        medicationName: "Amoxicillin",
        genericName: "Amoxicillin",
        stockQuantity: 80,
        batchNumber: "AMX-2024-07-002",
        expiryDate: "2026-07-15",
        unitPrice: 1500,
        supplier: "May & Baker Nigeria"
      }
    ],
    "Paracetamol": [
      {
        id: "inv-003",
        medicationName: "Paracetamol",
        genericName: "Acetaminophen",
        stockQuantity: 450,
        batchNumber: "PCM-2024-08-003",
        expiryDate: "2027-03-15",
        unitPrice: 675,
        supplier: "Fidson Healthcare"
      }
    ],
    "Artemether/Lumefantrine": [
      {
        id: "inv-004",
        medicationName: "Artemether/Lumefantrine",
        genericName: "Coartem",
        stockQuantity: 20,
        batchNumber: "ART-2024-08-001",
        expiryDate: "2026-12-30",
        unitPrice: 1500,
        supplier: "Novartis Nigeria"
      }
    ],
    "Ferrous Sulfate": [
      {
        id: "inv-005",
        medicationName: "Ferrous Sulfate",
        genericName: "Iron Supplement",
        stockQuantity: 75,
        batchNumber: "FER-2024-08-002",
        expiryDate: "2027-06-20",
        unitPrice: 35,
        supplier: "Therapeutic Laboratories"
      }
    ],
    "Folic Acid": [
      {
        id: "inv-006",
        medicationName: "Folic Acid",
        genericName: "Folic Acid",
        stockQuantity: 95,
        batchNumber: "FOL-2024-08-001",
        expiryDate: "2027-09-10",
        unitPrice: 90,
        supplier: "Juhel Nigeria Limited"
      }
    ],
    "Amlodipine": [
      {
        id: "inv-007",
        medicationName: "Amlodipine",
        genericName: "Amlodipine Besylate",
        stockQuantity: 200,
        batchNumber: "AML-2024-08-001",
        expiryDate: "2026-10-15",
        unitPrice: 60,
        supplier: "GSK Nigeria"
      }
    ],
    "Lisinopril": [
      {
        id: "inv-008",
        medicationName: "Lisinopril",
        genericName: "Lisinopril",
        stockQuantity: 180,
        batchNumber: "LIS-2024-08-001",
        expiryDate: "2026-11-20",
        unitPrice: 75,
        supplier: "Pfizer Nigeria"
      }
    ]
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-NG', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN'
    }).format(amount);
  };

  const getInventoryForMedication = (medicationName: string): InventoryItem[] => {
    return mockInventory[medicationName] || [];
  };

  const handleQuantityChange = (itemId: string, quantity: string) => {
    const numQuantity = parseInt(quantity) || 0;
    setDispenseQuantities(prev => ({
      ...prev,
      [itemId]: numQuantity
    }));
  };

  const handleBatchSelection = (itemId: string, batchId: string) => {
    setSelectedBatches(prev => ({
      ...prev,
      [itemId]: batchId
    }));
  };

  const calculateTotalCost = () => {
    let total = 0;
    if (prescription?.items && Array.isArray(prescription.items)) {
      prescription.items.forEach(item => {
        const quantity = dispenseQuantities[item.id] || item.quantity;
        const inventory = getInventoryForMedication(item.drugName);
        const selectedBatch = selectedBatches[item.id];
        const batchItem = inventory.find(inv => inv.id === selectedBatch);
        if (batchItem) {
          total += quantity * batchItem.unitPrice;
        }
      });
    }
    return total;
  };

  const handleDispense = () => {
    if (!prescription?.items || !Array.isArray(prescription.items)) {
      console.error('Invalid prescription data for dispensing');
      return;
    }

    const dispenseData = {
      prescriptionId: prescription.id,
      dispensedMedications: prescription.items.map(item => ({
        medicationId: item.id,
        quantityDispensed: dispenseQuantities[item.id] || item.quantity,
        batchId: selectedBatches[item.id],
        unitPrice: getInventoryForMedication(item.drugName).find(inv => 
          inv.id === selectedBatches[item.id]
        )?.unitPrice || 0
      })),
      dispensingMethod,
      paymentMethod,
      totalCost: calculateTotalCost(),
      dispensingNotes,
      patientSignature,
      dispensedAt: new Date().toISOString(),
      dispensedBy: "current-pharmacist-id"
    };
    
    console.log('Dispensing prescription:', dispenseData);
    toast.success(`Prescription ${prescription.rxNumber} dispensed successfully!`);
    onComplete();
  };

  const isReadyToDispense = () => {
    // Check if prescription data is valid
    if (!prescription?.items || !Array.isArray(prescription.items)) {
      return false;
    }

    // Check if patient signature is obtained
    if (!patientSignature) return false;
    
    // Check if all medications have valid batches and quantities
    return prescription.items.every(item => {
      const quantity = dispenseQuantities[item.id] || 0;
      const selectedBatch = selectedBatches[item.id];
      const inventory = getInventoryForMedication(item.drugName);
      const batchItem = inventory.find(inv => inv.id === selectedBatch);
      
      // Ensure quantity > 0, batch is selected, batch exists, and sufficient stock
      return quantity > 0 && selectedBatch && batchItem && batchItem.stockQuantity >= quantity;
    });
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'stat':
        return <Badge variant="destructive" className="bg-red-100 text-red-800 border-red-200">
          <AlertTriangle className="h-3 w-3 mr-1" />
          STAT
        </Badge>;
      case 'urgent':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800 border-orange-200">
          <AlertTriangle className="h-3 w-3 mr-1" />
          Urgent
        </Badge>;
      case 'routine':
        return <Badge variant="outline">Routine</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const totalCost = calculateTotalCost();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="flex items-center space-x-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Queue</span>
        </Button>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Package className="h-4 w-4 mr-2" />
            Print Labels
          </Button>
          <Button 
            onClick={handleDispense}
            disabled={!isReadyToDispense()}
            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-300"
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Complete Dispensing
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient & Prescription Info */}
        <Card className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Patient Information</h3>
              <p className="text-sm text-gray-600">Dispensing details</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <Label className="text-sm text-gray-500">Patient Name</Label>
              <p className="font-medium">{prescription.patientName}</p>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Medical Record Number</Label>
              <p className="font-medium">{prescription.patientMrn}</p>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Contact</Label>
              <p>+234 802 123 4567</p>
              <p className="text-sm text-gray-600">{prescription.patientName.toLowerCase().replace(' ', '.')}@email.com</p>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Address</Label>
              <p className="text-sm">15 Adebayo Street, Ikeja, Lagos State</p>
            </div>
            {prescription.allergies && prescription.allergies.length > 0 && (
              <div>
                <Label className="text-sm text-red-600">Allergies</Label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {prescription.allergies.map((allergy, index) => (
                    <Badge key={index} variant="destructive" className="text-xs">
                      <AlertTriangle className="h-3 w-3 mr-1" />
                      {allergy}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Separator className="my-4" />

          <div className="space-y-3">
            <div>
              <Label className="text-sm text-gray-500">Prescription Number</Label>
              <p className="font-medium">{prescription.rxNumber}</p>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Provider</Label>
              <p>{prescription.providerName}</p>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Priority</Label>
              <div className="mt-1">{getPriorityBadge(prescription.priority)}</div>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Prescribed Date</Label>
              <p>{formatDate(prescription.prescribedAt)}</p>
            </div>
            {prescription.insurance && (
              <div>
                <Label className="text-sm text-gray-500">Insurance</Label>
                <p className="text-sm">{prescription.insurance.provider}</p>
                <p className="text-xs text-green-600">Coverage: {prescription.insurance.coverage}%</p>
              </div>
            )}
          </div>

          <Separator className="my-4" />

          {/* Dispensing Method */}
          <div className="space-y-3">
            <Label className="text-sm text-gray-500">Dispensing Method</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="pickup"
                  name="dispensing-method"
                  checked={dispensingMethod === 'pickup'}
                  onChange={() => setDispensingMethod('pickup')}
                />
                <Label htmlFor="pickup" className="text-sm flex items-center space-x-2">
                  <Package className="h-4 w-4" />
                  <span>Pharmacy Pickup</span>
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="delivery"
                  name="dispensing-method"
                  checked={dispensingMethod === 'delivery'}
                  onChange={() => setDispensingMethod('delivery')}
                />
                <Label htmlFor="delivery" className="text-sm flex items-center space-x-2">
                  <Truck className="h-4 w-4" />
                  <span>Home Delivery</span>
                </Label>
              </div>
            </div>
          </div>
        </Card>

        {/* Medication Dispensing */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-green-100 rounded-lg">
              <Package className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Medication Dispensing</h3>
              <p className="text-sm text-gray-600">Select inventory and confirm quantities</p>
            </div>
          </div>

          <div className="space-y-6">
            {prescription.items.map((item, index) => {
              const inventory = getInventoryForMedication(item.drugName);
              const selectedBatch = selectedBatches[item.id];
              const selectedBatchItem = inventory.find(inv => inv.id === selectedBatch);
              const quantity = dispenseQuantities[item.id] || item.quantity;
              
              return (
                <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Pill className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-900">{item.drugName}</h5>
                      <p className="text-sm text-gray-600">{item.strength} {item.form} • {item.dosage} {item.frequency}</p>
                    </div>
                  </div>

                  {/* Prescribed Details */}
                  <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-gray-50 rounded">
                    <div>
                      <Label className="text-xs text-gray-500">Prescribed Quantity</Label>
                      <p className="text-sm font-medium">{item.quantity} {item.form.toLowerCase()}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-gray-500">Duration</Label>
                      <p className="text-sm font-medium">{item.duration}</p>
                    </div>
                  </div>

                  {/* Inventory Selection */}
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm text-gray-500">Select Batch</Label>
                      <Select 
                        value={selectedBatch || ""} 
                        onValueChange={(value) => handleBatchSelection(item.id, value)}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Choose inventory batch" />
                        </SelectTrigger>
                        <SelectContent>
                          {inventory.length > 0 ? inventory.map((invItem) => (
                            <SelectItem key={invItem.id} value={invItem.id}>
                              <div className="flex flex-col">
                                <div className="font-medium">{invItem.batchNumber}</div>
                                <div className="text-sm text-gray-500">
                                  Stock: {invItem.stockQuantity} | Exp: {new Date(invItem.expiryDate).toLocaleDateString('en-NG')}
                                </div>
                              </div>
                            </SelectItem>
                          )) : (
                            <SelectItem value="no-stock" disabled>
                              No inventory available
                            </SelectItem>
                          )}
                        </SelectContent>
                      </Select>
                    </div>

                    {selectedBatchItem && (
                      <div className={`p-3 rounded border ${selectedBatchItem.stockQuantity < 50 ? 'bg-orange-50 border-orange-200' : 'bg-blue-50 border-blue-200'}`}>
                        {selectedBatchItem.stockQuantity < 50 && (
                          <div className="mb-2 p-2 bg-orange-100 rounded flex items-center space-x-2">
                            <AlertTriangle className="h-4 w-4 text-orange-600" />
                            <span className="text-sm text-orange-800">Low stock warning - consider reordering</span>
                          </div>
                        )}
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <Label className={selectedBatchItem.stockQuantity < 50 ? "text-orange-700" : "text-blue-700"}>Supplier</Label>
                            <p className={`font-medium ${selectedBatchItem.stockQuantity < 50 ? "text-orange-900" : "text-blue-900"}`}>{selectedBatchItem.supplier}</p>
                          </div>
                          <div>
                            <Label className={selectedBatchItem.stockQuantity < 50 ? "text-orange-700" : "text-blue-700"}>Unit Price</Label>
                            <p className={`font-medium ${selectedBatchItem.stockQuantity < 50 ? "text-orange-900" : "text-blue-900"}`}>{formatCurrency(selectedBatchItem.unitPrice)}</p>
                          </div>
                          <div>
                            <Label className={selectedBatchItem.stockQuantity < 50 ? "text-orange-700" : "text-blue-700"}>Available Stock</Label>
                            <p className={`font-medium ${selectedBatchItem.stockQuantity < 50 ? "text-orange-900" : "text-blue-900"}`}>{selectedBatchItem.stockQuantity} {item.form.toLowerCase()}</p>
                          </div>
                          <div>
                            <Label className={selectedBatchItem.stockQuantity < 50 ? "text-orange-700" : "text-blue-700"}>Expiry Date</Label>
                            <p className={`font-medium ${selectedBatchItem.stockQuantity < 50 ? "text-orange-900" : "text-blue-900"}`}>
                              {new Date(selectedBatchItem.expiryDate).toLocaleDateString('en-NG')}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Quantity to Dispense */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor={`quantity-${item.id}`} className="text-sm text-gray-500">
                          Quantity to Dispense
                        </Label>
                        <Input
                          id={`quantity-${item.id}`}
                          type="number"
                          value={quantity.toString()}
                          onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                          max={selectedBatchItem?.stockQuantity || item.quantity}
                          min="1"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-sm text-gray-500">Subtotal</Label>
                        <div className="h-10 flex items-center">
                          <span className="text-lg font-semibold text-green-600">
                            {selectedBatchItem ? formatCurrency(quantity * selectedBatchItem.unitPrice) : '₦0.00'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Instructions */}
                    <div className="p-3 bg-yellow-50 rounded border border-yellow-200">
                      <Label className="text-yellow-800 text-sm">Patient Instructions</Label>
                      <p className="text-sm text-yellow-700 mt-1">{item.instructions}</p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Payment Information */}
            <Card className="p-4 bg-gray-50">
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <CreditCard className="h-4 w-4" />
                <span>Payment Information</span>
              </h4>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <Label className="text-sm text-gray-500">Payment Method</Label>
                  <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="card">Card/POS</SelectItem>
                      <SelectItem value="insurance">Insurance</SelectItem>
                      <SelectItem value="subscription">Subscription Plan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm text-gray-500">Total Amount</Label>
                  <div className="text-2xl font-semibold text-green-600 mt-1">
                    {formatCurrency(totalCost)}
                  </div>
                </div>
              </div>

              {paymentMethod === 'insurance' && prescription.insurance && (
                <div className="p-3 bg-blue-50 rounded border border-blue-200">
                  <p className="text-sm text-blue-800">
                    <strong>Insurance:</strong> {prescription.insurance.provider} - {prescription.insurance.coverage}% covered
                  </p>
                  <p className="text-sm text-blue-700">
                    Patient pays: {formatCurrency(totalCost * (1 - prescription.insurance.coverage / 100))}
                  </p>
                </div>
              )}
            </Card>

            {/* Dispensing Notes */}
            <div>
              <Label htmlFor="dispensing-notes">Dispensing Notes</Label>
              <Textarea
                id="dispensing-notes"
                value={dispensingNotes}
                onChange={(e) => setDispensingNotes(e.target.value)}
                placeholder="Add any special instructions or notes for the patient..."
                rows={3}
              />
            </div>

            {/* Patient Confirmation */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="patient-signature"
                checked={patientSignature}
                onCheckedChange={(checked) => setPatientSignature(checked as boolean)}
              />
              <Label htmlFor="patient-signature" className="text-sm">
                Patient signature obtained (for pickup) or delivery confirmed
              </Label>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-4">
              <div className="text-sm text-gray-500">
                {isReadyToDispense() ? (
                  <span className="text-green-600 font-medium">✓ Ready to complete dispensing</span>
                ) : (
                  <div>
                    <div>Complete the following steps:</div>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      {prescription.items.map(item => {
                        const selectedBatch = selectedBatches[item.id];
                        const quantity = dispenseQuantities[item.id] || 0;
                        const inventory = getInventoryForMedication(item.drugName);
                        const batchItem = inventory.find(inv => inv.id === selectedBatch);
                        
                        if (!selectedBatch) {
                          return <li key={item.id} className="text-orange-600">Select batch for {item.drugName}</li>;
                        }
                        if (!batchItem) {
                          return <li key={item.id} className="text-red-600">No inventory for {item.drugName}</li>;
                        }
                        if (quantity <= 0) {
                          return <li key={item.id} className="text-orange-600">Set quantity for {item.drugName}</li>;
                        }
                        if (batchItem.stockQuantity < quantity) {
                          return <li key={item.id} className="text-red-600">Insufficient stock for {item.drugName}</li>;
                        }
                        return null;
                      }).filter(Boolean)}
                      {!patientSignature && <li className="text-orange-600">Obtain patient signature/confirmation</li>}
                    </ul>
                  </div>
                )}
              </div>
              <div className="flex space-x-3">
                <Button variant="outline">
                  <Package className="h-4 w-4 mr-2" />
                  Print Labels
                </Button>
                <Button 
                  onClick={handleDispense}
                  disabled={!isReadyToDispense()}
                  className="bg-green-600 hover:bg-green-700 disabled:bg-gray-300"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Complete Dispensing
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}