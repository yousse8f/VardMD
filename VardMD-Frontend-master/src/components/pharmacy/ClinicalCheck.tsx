import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Separator } from "../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Alert, AlertDescription } from "../ui/alert";
import { Progress } from "../ui/progress";
import { ArrowLeft, CheckCircle, XCircle, AlertTriangle, User, Pill, Calendar, Clock, Shield, Package, BookOpen, Activity, Eye, TrendingUp } from "lucide-react";
import type { Prescription, Medication } from "./PharmacyDashboard";

interface ClinicalCheckProps {
  prescription: Prescription;
  onBack: () => void;
  onComplete: (approved: boolean) => void;
}

export function ClinicalCheck({ prescription, onBack, onComplete }: ClinicalCheckProps) {
  const [validationChecks, setValidationChecks] = useState({
    drugInteractions: false,
    allergies: false,
    dosageCheck: false,
    duplicationCheck: false,
    stockAvailability: false,
    contraindications: false,
    renalAdjustment: false,
    pregnancyCategory: false
  });
  const [pharmacistNotes, setPharmacistNotes] = useState("");
  const [medicationSubstitutions, setMedicationSubstitutions] = useState<Record<string, string>>({});
  const [rejectionReason, setRejectionReason] = useState("");
  const [activeTab, setActiveTab] = useState("clinical");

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

  const handleCheckboxChange = (checkType: keyof typeof validationChecks, checked: boolean) => {
    setValidationChecks(prev => ({
      ...prev,
      [checkType]: checked
    }));
  };

  const handleMedicationSubstitution = (medicationId: string, substitution: string) => {
    setMedicationSubstitutions(prev => ({
      ...prev,
      [medicationId]: substitution
    }));
  };

  const handleApprove = () => {
    console.log('Approving prescription:', prescription.id);
    console.log('Validation checks:', validationChecks);
    console.log('Pharmacist notes:', pharmacistNotes);
    console.log('Substitutions:', medicationSubstitutions);
    onComplete(true);
  };

  const handleReject = () => {
    if (!rejectionReason.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }
    console.log('Rejecting prescription:', prescription.id);
    console.log('Rejection reason:', rejectionReason);
    onComplete(false);
  };

  const allChecksCompleted = Object.values(validationChecks).every(check => check);
  const completedChecks = Object.values(validationChecks).filter(check => check).length;
  const totalChecks = Object.keys(validationChecks).length;
  const progressPercentage = (completedChecks / totalChecks) * 100;

  // Clinical decision support
  const getClinicalDecisionSupport = (medication: Medication) => {
    const recommendations = [];
    
    // Dosage recommendations
    if (medication.name === "Amoxicillin") {
      recommendations.push({
        type: "dosage",
        title: "Standard Adult Dosing",
        content: "500mg every 8 hours or 875mg every 12 hours for most infections. Adjust for renal impairment."
      });
    }
    
    if (medication.name === "Paracetamol") {
      recommendations.push({
        type: "safety",
        title: "Maximum Daily Dose",
        content: "Do not exceed 4g (4000mg) in 24 hours. Monitor for hepatotoxicity in patients with liver disease."
      });
    }

    // Nigerian-specific recommendations
    if (medication.name === "Artemether/Lumefantrine") {
      recommendations.push({
        type: "local",
        title: "Nigerian Malaria Guidelines",
        content: "First-line treatment for uncomplicated malaria. Take with fatty food to enhance absorption."
      });
    }

    return recommendations;
  };

  // Patient-specific risk factors
  const getPatientRiskFactors = () => {
    const risks = [];
    
    // Based on mock patient data - in real app would come from patient record
    risks.push({
      category: "Renal Function",
      risk: "Normal",
      impact: "No dose adjustment required",
      color: "green"
    });

    if (prescription.allergies && prescription.allergies.length > 0) {
      risks.push({
        category: "Allergies",
        risk: "High Risk",
        impact: prescription.allergies.join(", ") + " documented",
        color: "red"
      });
    }

    risks.push({
      category: "Age Group",
      risk: "Adult",
      impact: "Standard adult dosing appropriate",
      color: "green"
    });

    return risks;
  };

  // Enhanced drug interaction data
  const getDrugInteractions = () => {
    const interactions = [];
    
    // Allergy checks
    if (prescription.medications.some(med => med.name === "Amoxicillin") && 
        prescription.allergies?.includes("Penicillin")) {
      interactions.push({
        type: "allergy",
        severity: "high",
        description: "Patient has documented penicillin allergy. Amoxicillin is contraindicated.",
        recommendation: "Consider alternative antibiotic like Azithromycin or Cephalexin",
        mechanism: "Cross-reactivity with penicillin family"
      });
    }

    // Drug-drug interactions
    const medicationNames = prescription.medications.map(med => med.name);
    if (medicationNames.includes("Amlodipine") && medicationNames.includes("Lisinopril")) {
      interactions.push({
        type: "drug-drug",
        severity: "moderate",
        description: "Combination may cause additive hypotensive effects",
        recommendation: "Monitor blood pressure closely, especially during initial therapy",
        mechanism: "Synergistic antihypertensive effects"
      });
    }

    // Food interactions
    if (medicationNames.includes("Ferrous Sulfate")) {
      interactions.push({
        type: "drug-food",
        severity: "low",
        description: "Iron absorption reduced by 50% when taken with food",
        recommendation: "Advise patient to take on empty stomach with vitamin C",
        mechanism: "Food chelation reduces bioavailability"
      });
    }

    return interactions;
  };

  // Mock stock availability
  const getStockStatus = (medication: Medication) => {
    const stockLevels: Record<string, { available: number; reserved: number }> = {
      "Amoxicillin": { available: 150, reserved: 30 },
      "Paracetamol": { available: 500, reserved: 100 },
      "Artemether/Lumefantrine": { available: 25, reserved: 5 },
      "Ferrous Sulfate": { available: 80, reserved: 20 },
      "Folic Acid": { available: 120, reserved: 25 },
      "Amlodipine": { available: 200, reserved: 40 },
      "Lisinopril": { available: 180, reserved: 35 }
    };
    
    const stock = stockLevels[medication.name] || { available: 0, reserved: 0 };
    const availableQuantity = stock.available - stock.reserved;
    
    return {
      inStock: availableQuantity >= medication.quantity,
      available: availableQuantity,
      needed: medication.quantity
    };
  };

  // Mock substitution options
  const getSubstitutionOptions = (medication: Medication) => {
    const substitutions: Record<string, string[]> = {
      "Amoxicillin": ["Azithromycin 500mg", "Cephalexin 500mg", "Doxycycline 100mg"],
      "Paracetamol": ["Ibuprofen 400mg", "Aspirin 300mg"],
      "Ferrous Sulfate": ["Ferrous Fumarate 200mg", "Iron Polymaltose 100mg"],
      "Amlodipine": ["Nifedipine 10mg", "Felodipine 5mg"],
      "Lisinopril": ["Enalapril 10mg", "Ramipril 5mg"]
    };
    
    return substitutions[medication.name] || [];
  };

  const interactions = getDrugInteractions();
  const riskFactors = getPatientRiskFactors();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="flex items-center space-x-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Queue</span>
        </Button>
        <div className="flex items-center space-x-4">
          {/* Progress Indicator */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Validation Progress:</span>
            <div className="flex items-center space-x-2">
              <Progress value={progressPercentage} className="w-24" />
              <span className="text-sm font-medium">{completedChecks}/{totalChecks}</span>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={handleReject} className="text-red-600 border-red-200 hover:bg-red-50">
              <XCircle className="h-4 w-4 mr-2" />
              Reject Prescription
            </Button>
            <Button 
              onClick={handleApprove} 
              disabled={!allChecksCompleted}
              className="bg-green-600 hover:bg-green-700 disabled:bg-gray-300"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Approve & Validate
            </Button>
          </div>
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
              <p className="text-sm text-gray-600">Clinical details</p>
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
              <Label className="text-sm text-gray-500">Age & Gender</Label>
              <p>34 years, Female</p>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Known Allergies</Label>
              {prescription.allergies && prescription.allergies.length > 0 ? (
                <div className="space-y-1">
                  {prescription.allergies.map((allergy, index) => (
                    <Badge key={index} variant="destructive" className="mr-2">
                      ⚠️ {allergy}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-green-600">No known allergies</p>
              )}
            </div>
          </div>

          <Separator className="my-4" />

          <div className="space-y-3">
            <div>
              <Label className="text-sm text-gray-500">Prescription Number</Label>
              <p className="font-medium">{prescription.rxNumber}</p>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Prescribing Provider</Label>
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
            {prescription.notes && (
              <div>
                <Label className="text-sm text-gray-500">Provider Notes</Label>
                <p className="text-sm bg-gray-50 p-2 rounded">{prescription.notes}</p>
              </div>
            )}
          </div>
        </Card>

        {/* Clinical Validation */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Shield className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Clinical Validation</h3>
              <p className="text-sm text-gray-600">Review prescription safety and accuracy</p>
            </div>
          </div>

          {/* Drug Interactions Alert */}
          {interactions.length > 0 && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <h4 className="font-semibold text-red-900">Drug Interaction Alert</h4>
              </div>
              {interactions.map((interaction, index) => (
                <div key={index} className="mb-3">
                  <p className="text-sm text-red-800">{interaction.description}</p>
                  <p className="text-sm text-red-700 mt-1">
                    <strong>Recommendation:</strong> {interaction.recommendation}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Medications Review */}
          <div className="space-y-6">
            <h4 className="font-semibold text-gray-900">Medications Review</h4>
            
            {prescription.medications.map((medication, index) => {
              const stockStatus = getStockStatus(medication);
              const substitutionOptions = getSubstitutionOptions(medication);
              
              return (
                <div key={medication.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Pill className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <h5 className="font-medium text-gray-900">{medication.name}</h5>
                        {medication.genericName && (
                          <p className="text-sm text-gray-600">{medication.genericName}</p>
                        )}
                      </div>
                    </div>
                    <Badge variant={stockStatus.inStock ? "secondary" : "destructive"} className={
                      stockStatus.inStock ? "bg-green-100 text-green-800 border-green-200" : ""
                    }>
                      <Package className="h-3 w-3 mr-1" />
                      {stockStatus.inStock ? "In Stock" : "Low Stock"}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                    <div>
                      <Label className="text-gray-500">Dosage</Label>
                      <p className="font-medium">{medication.dosage}</p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Frequency</Label>
                      <p className="font-medium">{medication.frequency}</p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Duration</Label>
                      <p className="font-medium">{medication.duration}</p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Quantity</Label>
                      <p className="font-medium">{medication.quantity} tablets</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <Label className="text-gray-500">Instructions</Label>
                    <p className="text-sm">{medication.instructions}</p>
                  </div>

                  {/* Stock Status */}
                  <div className="mb-4 p-3 bg-gray-50 rounded">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Stock Available:</span>
                      <span className={`text-sm font-medium ${stockStatus.inStock ? 'text-green-600' : 'text-red-600'}`}>
                        {stockStatus.available} available / {stockStatus.needed} needed
                      </span>
                    </div>
                  </div>

                  {/* Clinical Decision Support */}
                  {(() => {
                    const recommendations = getClinicalDecisionSupport(medication);
                    return recommendations.length > 0 && (
                      <div className="mb-4">
                        <Label className="text-sm text-gray-500">Clinical Decision Support</Label>
                        <div className="mt-2 space-y-2">
                          {recommendations.map((rec, idx) => (
                            <Alert key={idx} className="border-blue-200 bg-blue-50">
                              <BookOpen className="h-4 w-4 text-blue-600" />
                              <AlertDescription>
                                <div className="mb-1 font-medium text-blue-900">{rec.title}</div>
                                <div className="text-sm text-blue-800">{rec.content}</div>
                              </AlertDescription>
                            </Alert>
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                  {/* Substitution Options */}
                  {substitutionOptions.length > 0 && medication.substitutable && (
                    <div>
                      <Label className="text-sm text-gray-500">Alternative Options</Label>
                      <Select 
                        value={medicationSubstitutions[medication.id] || ""} 
                        onValueChange={(value) => handleMedicationSubstitution(medication.id, value)}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select alternative if needed" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="original">Keep original: {medication.name}</SelectItem>
                          {substitutionOptions.map((option, idx) => (
                            <SelectItem key={idx} value={option}>{option}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Enhanced Safety Checklist */}
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-4">Comprehensive Safety Checklist</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="drug-interactions"
                      checked={validationChecks.drugInteractions}
                      onCheckedChange={(checked) => handleCheckboxChange('drugInteractions', checked as boolean)}
                    />
                    <Label htmlFor="drug-interactions" className="text-sm">
                      Drug-drug interactions reviewed
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="allergies"
                      checked={validationChecks.allergies}
                      onCheckedChange={(checked) => handleCheckboxChange('allergies', checked as boolean)}
                    />
                    <Label htmlFor="allergies" className="text-sm">
                      Patient allergies cross-checked
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="dosage-check"
                      checked={validationChecks.dosageCheck}
                      onCheckedChange={(checked) => handleCheckboxChange('dosageCheck', checked as boolean)}
                    />
                    <Label htmlFor="dosage-check" className="text-sm">
                      Dosage appropriateness verified
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="duplication-check"
                      checked={validationChecks.duplicationCheck}
                      onCheckedChange={(checked) => handleCheckboxChange('duplicationCheck', checked as boolean)}
                    />
                    <Label htmlFor="duplication-check" className="text-sm">
                      Duplication check completed
                    </Label>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="stock-availability"
                      checked={validationChecks.stockAvailability}
                      onCheckedChange={(checked) => handleCheckboxChange('stockAvailability', checked as boolean)}
                    />
                    <Label htmlFor="stock-availability" className="text-sm">
                      Stock availability confirmed
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="contraindications"
                      checked={validationChecks.contraindications}
                      onCheckedChange={(checked) => handleCheckboxChange('contraindications', checked as boolean)}
                    />
                    <Label htmlFor="contraindications" className="text-sm">
                      Contraindications assessed
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="renal-adjustment"
                      checked={validationChecks.renalAdjustment}
                      onCheckedChange={(checked) => handleCheckboxChange('renalAdjustment', checked as boolean)}
                    />
                    <Label htmlFor="renal-adjustment" className="text-sm">
                      Renal/hepatic adjustment reviewed
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="pregnancy-category"
                      checked={validationChecks.pregnancyCategory}
                      onCheckedChange={(checked) => handleCheckboxChange('pregnancyCategory', checked as boolean)}
                    />
                    <Label htmlFor="pregnancy-category" className="text-sm">
                      Pregnancy/lactation safety verified
                    </Label>
                  </div>
                </div>
              </div>
            </div>

            {/* Pharmacist Notes */}
            <div>
              <Label htmlFor="pharmacist-notes">Pharmacist Notes</Label>
              <Textarea
                id="pharmacist-notes"
                value={pharmacistNotes}
                onChange={(e) => setPharmacistNotes(e.target.value)}
                placeholder="Enter any clinical observations, recommendations, or notes..."
                rows={4}
              />
            </div>

            {/* Rejection Reason (if needed) */}
            <div>
              <Label htmlFor="rejection-reason">Rejection Reason (if applicable)</Label>
              <Textarea
                id="rejection-reason"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="If rejecting this prescription, please provide detailed reasons..."
                rows={3}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-4">
              <p className="text-sm text-gray-500">
                {allChecksCompleted 
                  ? "All safety checks completed. Ready for approval." 
                  : "Complete all safety checks before approving."
                }
              </p>
              <div className="flex space-x-3">
                <Button variant="outline" onClick={handleReject} className="text-red-600 border-red-200 hover:bg-red-50">
                  <XCircle className="h-4 w-4 mr-2" />
                  Reject
                </Button>
                <Button 
                  onClick={handleApprove} 
                  disabled={!allChecksCompleted}
                  className="bg-green-600 hover:bg-green-700 disabled:bg-gray-300"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Approve & Validate
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}