import { useState } from "react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { ChevronRight, Pill, RefreshCw, AlertTriangle, BookOpen, ArrowLeft, Upload, FileText, Clock } from "lucide-react";

export type PharmacistConsultationType = 'medication_review' | 'drug_interaction' | 'counseling';

interface PharmacistConsultationStepProps {
  selectedConsultationType: PharmacistConsultationType | null;
  onSelectConsultationType: (type: PharmacistConsultationType) => void;
  onNext: () => void;
  onBack: () => void;
}

interface ConsultationDetails {
  prescriptionSource?: 'upload' | 'existing';
  symptoms?: string;
  counselingCategory?: string;
  medicationList?: string;
}

export function PharmacistConsultationStep({ 
  selectedConsultationType,
  onSelectConsultationType,
  onNext,
  onBack
}: PharmacistConsultationStepProps) {
  
  const [consultationDetails, setConsultationDetails] = useState<ConsultationDetails>({});
  const [currentSubStep, setCurrentSubStep] = useState<'selection' | 'details'>('selection');

  const consultationTypes = [
    {
      id: 'medication_review' as PharmacistConsultationType,
      title: 'Medication Review / Refill',
      description: 'Check dosage, renew prescriptions, and review your current medications',
      icon: Pill,
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      hoverColor: 'hover:bg-blue-100',
      features: ['Prescription refills', 'Dosage verification', 'Generic alternatives', 'Cost optimization'],
      duration: '15-20 minutes',
      price: '₦3,000 - ₦5,000'
    },
    {
      id: 'drug_interaction' as PharmacistConsultationType,
      title: 'Drug Interaction Check',
      description: 'Upload existing prescriptions for comprehensive interaction review',
      icon: AlertTriangle,
      color: 'bg-red-50 text-red-600 border-red-200',
      hoverColor: 'hover:bg-red-100',
      features: ['Safety screening', 'Interaction analysis', 'Alternative recommendations', 'Risk assessment'],
      duration: '20-30 minutes',
      price: '₦4,000 - ₦7,000'
    },
    {
      id: 'counseling' as PharmacistConsultationType,
      title: 'Counseling Session',
      description: 'Education on chronic illness medication management and therapy optimization',
      icon: BookOpen,
      color: 'bg-green-50 text-green-600 border-green-200',
      hoverColor: 'hover:bg-green-100',
      features: ['Medication education', 'Adherence coaching', 'Side effect management', 'Lifestyle advice'],
      duration: '30-45 minutes',
      price: '₦5,000 - ₦8,000'
    }
  ];

  const counselingCategories = [
    'Chronic Illness Management',
    'New Prescription Guidance', 
    'General Drug Use Education',
    'Side Effect Management',
    'Medication Adherence',
    'Drug Cost Optimization'
  ];

  const handleTypeSelection = (type: PharmacistConsultationType) => {
    onSelectConsultationType(type);
    setCurrentSubStep('details');
  };

  const handleDetailsComplete = () => {
    onNext();
  };

  const canProceedFromSelection = selectedConsultationType !== null;
  const canProceedFromDetails = () => {
    if (!selectedConsultationType) return false;
    
    switch (selectedConsultationType) {
      case 'medication_review':
        return consultationDetails.prescriptionSource && 
               (consultationDetails.prescriptionSource === 'existing' || consultationDetails.symptoms);
      case 'drug_interaction':
        return consultationDetails.medicationList || consultationDetails.prescriptionSource === 'existing';
      case 'counseling':
        return consultationDetails.counselingCategory;
      default:
        return false;
    }
  };

  const renderSelectionStep = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold mb-2">Pharmacist Consultation Type</h2>
          <p className="text-gray-600">What type of pharmacy consultation do you need?</p>
        </div>
        <Button variant="outline" onClick={onBack} className="flex items-center space-x-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {consultationTypes.map((type) => {
          const Icon = type.icon;
          
          return (
            <Card 
              key={type.id}
              className={`cursor-pointer transition-all duration-200 ${type.hoverColor} border-gray-200 hover:shadow-md`}
              onClick={() => handleTypeSelection(type.id)}
            >
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className={`rounded-lg p-2 ${type.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">{type.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{type.description}</p>
                    </div>
                    <div className="text-primary">
                      <ChevronRight className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Duration:</span>
                      <Badge variant="outline">{type.duration}</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Price range:</span>
                      <Badge variant="secondary">{type.price}</Badge>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Services included:
                    </p>
                    <div className="space-y-1">
                      {type.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                          <span className="text-xs text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Additional Information */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Pill className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 mb-1">About Pharmacist Consultations</h4>
              <p className="text-sm text-blue-700">
                Our licensed pharmacists provide expert medication management services. Upload your current 
                prescriptions or medication list before the consultation for the most comprehensive review.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderDetailsStep = () => {
    if (!selectedConsultationType) return null;

    const selectedType = consultationTypes.find(t => t.id === selectedConsultationType);
    if (!selectedType) return null;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">{selectedType.title} - Details</h2>
            <p className="text-gray-600">Please provide additional information for your consultation</p>
          </div>
          <Button variant="outline" onClick={() => setCurrentSubStep('selection')} className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Button>
        </div>

        {/* Selected Type Summary */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className={`rounded-lg p-2 ${selectedType.color}`}>
                <selectedType.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">{selectedType.title}</h3>
                <p className="text-sm text-gray-600">{selectedType.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Type-specific forms */}
        {selectedConsultationType === 'medication_review' && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold mb-4">Prescription Information</h3>
              
              <div className="space-y-4">
                <div>
                  <Label>How would you like to provide your prescription?</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                    <Button
                      variant={consultationDetails.prescriptionSource === 'upload' ? 'default' : 'outline'}
                      onClick={() => setConsultationDetails(prev => ({ ...prev, prescriptionSource: 'upload' }))}
                      className="h-auto p-4 justify-start"
                    >
                      <div className="flex items-center space-x-3">
                        <Upload className="h-5 w-5" />
                        <div className="text-left">
                          <p className="font-medium">Upload New Prescription</p>
                          <p className="text-xs text-muted-foreground">Upload photo or PDF</p>
                        </div>
                      </div>
                    </Button>
                    
                    <Button
                      variant={consultationDetails.prescriptionSource === 'existing' ? 'default' : 'outline'}
                      onClick={() => setConsultationDetails(prev => ({ ...prev, prescriptionSource: 'existing' }))}
                      className="h-auto p-4 justify-start"
                    >
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5" />
                        <div className="text-left">
                          <p className="font-medium">Use Existing Prescription</p>
                          <p className="text-xs text-muted-foreground">From your EMR records</p>
                        </div>
                      </div>
                    </Button>
                  </div>
                </div>

                {consultationDetails.prescriptionSource === 'upload' && (
                  <div>
                    <Label htmlFor="symptoms">Current symptoms or changes (Optional)</Label>
                    <Textarea
                      id="symptoms"
                      placeholder="Describe any symptoms or changes you've noticed..."
                      value={consultationDetails.symptoms || ''}
                      onChange={(e) => setConsultationDetails(prev => ({ ...prev, symptoms: e.target.value }))}
                      className="mt-2"
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {selectedConsultationType === 'drug_interaction' && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold mb-4">Medication Information</h3>
              
              <div className="space-y-4">
                <div>
                  <Label>How would you like to provide your medication list?</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                    <Button
                      variant={consultationDetails.prescriptionSource === 'upload' ? 'default' : 'outline'}
                      onClick={() => setConsultationDetails(prev => ({ ...prev, prescriptionSource: 'upload' }))}
                      className="h-auto p-4 justify-start"
                    >
                      <div className="flex items-center space-x-3">
                        <Upload className="h-5 w-5" />
                        <div className="text-left">
                          <p className="font-medium">Upload Medication List</p>
                          <p className="text-xs text-muted-foreground">Photo, PDF, or manual input</p>
                        </div>
                      </div>
                    </Button>
                    
                    <Button
                      variant={consultationDetails.prescriptionSource === 'existing' ? 'default' : 'outline'}
                      onClick={() => setConsultationDetails(prev => ({ ...prev, prescriptionSource: 'existing' }))}
                      className="h-auto p-4 justify-start"
                    >
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5" />
                        <div className="text-left">
                          <p className="font-medium">Pull from EMR Records</p>
                          <p className="text-xs text-muted-foreground">Use existing medications</p>
                        </div>
                      </div>
                    </Button>
                  </div>
                </div>

                {consultationDetails.prescriptionSource === 'upload' && (
                  <div>
                    <Label htmlFor="medication-list">List your current medications</Label>
                    <Textarea
                      id="medication-list"
                      placeholder="List all medications you're currently taking, including dosages..."
                      value={consultationDetails.medicationList || ''}
                      onChange={(e) => setConsultationDetails(prev => ({ ...prev, medicationList: e.target.value }))}
                      className="mt-2 min-h-[120px]"
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {selectedConsultationType === 'counseling' && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold mb-4">Counseling Category</h3>
              
              <div>
                <Label>What type of counseling do you need?</Label>
                <Select
                  value={consultationDetails.counselingCategory || ''}
                  onValueChange={(value) => setConsultationDetails(prev => ({ ...prev, counselingCategory: value }))}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select counseling category" />
                  </SelectTrigger>
                  <SelectContent>
                    {counselingCategories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {consultationDetails.counselingCategory && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-800">
                      Selected: {consultationDetails.counselingCategory}
                    </span>
                  </div>
                  <p className="text-sm text-green-700 mt-1">
                    Our pharmacist will provide personalized education and guidance for your selected area.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        <div className="flex justify-end pt-6 border-t">
          <Button 
            onClick={handleDetailsComplete}
            disabled={!canProceedFromDetails()}
            className="flex items-center space-x-2"
          >
            <span>Continue to Provider Selection</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {currentSubStep === 'selection' ? renderSelectionStep() : renderDetailsStep()}
    </div>
  );
}