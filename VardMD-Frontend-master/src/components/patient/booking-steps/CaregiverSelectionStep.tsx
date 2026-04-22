import { useState } from "react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { ChevronRight, UserCheck, Home, Hospital, Calendar, ArrowLeft, Clock, Star, Heart, Baby, Users } from "lucide-react";

export type CaregiverType = 'daily_living' | 'post_hospital' | 'family_support';

interface CaregiverSelectionStepProps {
  selectedCaregiverType: CaregiverType | null;
  onSelectCaregiverType: (type: CaregiverType) => void;
  onNext: () => void;
  onBack: () => void;
}

interface CaregiverDetails {
  assistanceType?: string;
  duration?: string;
  recoveryType?: string;
  medicalSupport?: string;
  supportType?: string;
  location?: string;
  additionalInstructions?: string;
}

export function CaregiverSelectionStep({ 
  selectedCaregiverType,
  onSelectCaregiverType,
  onNext,
  onBack
}: CaregiverSelectionStepProps) {
  
  const [caregiverDetails, setCaregiverDetails] = useState<CaregiverDetails>({});
  const [currentSubStep, setCurrentSubStep] = useState<'selection' | 'details'>('selection');

  const caregiverTypes = [
    {
      id: 'daily_living' as CaregiverType,
      title: 'Daily Living Assistance',
      description: 'Help with activities of daily living and personal care support',
      icon: Home,
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      hoverColor: 'hover:bg-blue-100',
      assistanceTypes: ['Bathing / Dressing', 'Feeding / Meal Prep', 'Mobility Support', 'Companionship'],
      durations: ['Hourly', 'Full-day', 'Overnight', 'Weekly'],
      priceRange: '₦2,000 - ₦5,000/hour',
      ideal: 'Seniors who need assistance with daily activities but prefer to stay at home'
    },
    {
      id: 'post_hospital' as CaregiverType,
      title: 'Post-Hospital / Recovery Care',
      description: 'Specialized support for patients recovering from medical procedures',
      icon: Hospital,
      color: 'bg-green-50 text-green-600 border-green-200',
      hoverColor: 'hover:bg-green-100',
      recoveryTypes: ['Surgery', 'Stroke', 'Accident', 'Elderly care', 'Palliative care'],
      medicalSupports: ['Wound dressing', 'Feeding tube support', 'Medication reminders', 'Mobility assistance'],
      durations: ['Daily', 'Weekly', 'Custom'],
      priceRange: '₦15,000 - ₦25,000/day',
      ideal: 'Patients recovering from surgery or medical procedures requiring temporary assistance'
    },
    {
      id: 'family_support' as CaregiverType,
      title: 'Family Support & Companionship',
      description: 'Non-medical support and companionship for family members',
      icon: Heart,
      color: 'bg-purple-50 text-purple-600 border-purple-200',
      hoverColor: 'hover:bg-purple-100',
      supportTypes: ['Elderly companionship', 'Childcare support (non-medical)', 'Emotional support visits'],
      durations: ['Hourly', 'Daily', 'Weekly'],
      priceRange: '₦1,500 - ₦4,000/hour',
      ideal: 'Families needing companionship and emotional support for loved ones'
    }
  ];

  const handleTypeSelection = (type: CaregiverType) => {
    onSelectCaregiverType(type);
    setCurrentSubStep('details');
  };

  const handleDetailsComplete = () => {
    onNext();
  };

  const canProceedFromDetails = () => {
    if (!selectedCaregiverType) return false;
    
    switch (selectedCaregiverType) {
      case 'daily_living':
        return caregiverDetails.assistanceType && caregiverDetails.duration && caregiverDetails.location;
      case 'post_hospital':
        return caregiverDetails.recoveryType && caregiverDetails.medicalSupport && caregiverDetails.duration;
      case 'family_support':
        return caregiverDetails.supportType && caregiverDetails.duration;
      default:
        return false;
    }
  };

  const renderSelectionStep = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold mb-2">Caregiver Support Options</h2>
          <p className="text-gray-600">Choose the type of caregiver support that best fits your needs</p>
        </div>
        <Button variant="outline" onClick={onBack} className="flex items-center space-x-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {caregiverTypes.map((careType) => {
          const Icon = careType.icon;
          
          return (
            <Card 
              key={careType.id}
              className={`cursor-pointer transition-all duration-200 ${careType.hoverColor} border-gray-200 hover:shadow-md`}
              onClick={() => handleTypeSelection(careType.id)}
            >
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="text-center">
                    <div className={`rounded-lg p-3 mx-auto w-fit ${careType.color}`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="font-semibold mt-3 mb-2">{careType.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{careType.description}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-center">
                      <Badge variant="secondary" className="text-xs">
                        {careType.priceRange}
                      </Badge>
                    </div>

                    <div className="text-center">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                        Services Available:
                      </p>
                      <div className="space-y-1">
                        {(careType.assistanceTypes || careType.recoveryTypes || careType.supportTypes)?.slice(0, 3).map((service, index) => (
                          <p key={index} className="text-xs text-gray-600">• {service}</p>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-xs font-medium text-blue-900 mb-1">Ideal for:</p>
                      <p className="text-xs text-blue-700">{careType.ideal}</p>
                    </div>

                    <div className="flex justify-center pt-2">
                      <div className="bg-primary text-white rounded-full p-1">
                        <ChevronRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Caregiver Quality Information */}
      <Card className="bg-green-50 border-green-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Star className="h-5 w-5 text-green-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-green-900 mb-1">Vetted Professional Caregivers</h4>
              <p className="text-sm text-green-700 mb-3">
                All our caregivers are background-checked, trained, and experienced professionals. 
                You can review profiles, experience, languages spoken, and client reviews before making your selection.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="flex items-center space-x-2">
                  <UserCheck className="h-4 w-4 text-green-600" />
                  <span className="text-green-700">Background verified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-green-600" />
                  <span className="text-green-700">Flexible scheduling</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-green-600" />
                  <span className="text-green-700">Client reviews available</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderDetailsStep = () => {
    if (!selectedCaregiverType) return null;

    const selectedType = caregiverTypes.find(t => t.id === selectedCaregiverType);
    if (!selectedType) return null;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">{selectedType.title} - Details</h2>
            <p className="text-gray-600">Provide specific requirements for your caregiver service</p>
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {selectedCaregiverType === 'daily_living' && (
            <>
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Type of Assistance</h3>
                  <Select
                    value={caregiverDetails.assistanceType || ''}
                    onValueChange={(value) => setCaregiverDetails(prev => ({ ...prev, assistanceType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select assistance type" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedType.assistanceTypes?.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Duration</h3>
                  <Select
                    value={caregiverDetails.duration || ''}
                    onValueChange={(value) => setCaregiverDetails(prev => ({ ...prev, duration: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedType.durations?.map((duration) => (
                        <SelectItem key={duration} value={duration}>
                          {duration}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Location</h3>
                  <Select
                    value={caregiverDetails.location || ''}
                    onValueChange={(value) => setCaregiverDetails(prev => ({ ...prev, location: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="home">Home</SelectItem>
                      <SelectItem value="hospital">Hospital</SelectItem>
                      <SelectItem value="facility">Care Facility</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>
            </>
          )}

          {selectedCaregiverType === 'post_hospital' && (
            <>
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Recovery Type</h3>
                  <Select
                    value={caregiverDetails.recoveryType || ''}
                    onValueChange={(value) => setCaregiverDetails(prev => ({ ...prev, recoveryType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select recovery type" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedType.recoveryTypes?.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Medical Support Needed</h3>
                  <Select
                    value={caregiverDetails.medicalSupport || ''}
                    onValueChange={(value) => setCaregiverDetails(prev => ({ ...prev, medicalSupport: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select medical support" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedType.medicalSupports?.map((support) => (
                        <SelectItem key={support} value={support}>
                          {support}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Duration</h3>
                  <Select
                    value={caregiverDetails.duration || ''}
                    onValueChange={(value) => setCaregiverDetails(prev => ({ ...prev, duration: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedType.durations?.map((duration) => (
                        <SelectItem key={duration} value={duration}>
                          {duration}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>
            </>
          )}

          {selectedCaregiverType === 'family_support' && (
            <>
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Support Type</h3>
                  <Select
                    value={caregiverDetails.supportType || ''}
                    onValueChange={(value) => setCaregiverDetails(prev => ({ ...prev, supportType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select support type" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedType.supportTypes?.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Duration</h3>
                  <Select
                    value={caregiverDetails.duration || ''}
                    onValueChange={(value) => setCaregiverDetails(prev => ({ ...prev, duration: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedType.durations?.map((duration) => (
                        <SelectItem key={duration} value={duration}>
                          {duration}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>
            </>
          )}

          {/* Additional Instructions - Common for all types */}
          <Card className="lg:col-span-2">
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold">Additional Instructions</h3>
              <Textarea
                placeholder="Provide any additional instructions or special requirements for your caregiver..."
                value={caregiverDetails.additionalInstructions || ''}
                onChange={(e) => setCaregiverDetails(prev => ({ ...prev, additionalInstructions: e.target.value }))}
                className="min-h-[100px]"
              />
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end pt-6 border-t">
          <Button 
            onClick={handleDetailsComplete}
            disabled={!canProceedFromDetails()}
            className="flex items-center space-x-2"
          >
            <span>Continue to Caregiver Selection</span>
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