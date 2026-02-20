import { useState } from "react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { ChevronRight, Hand, Zap, ArrowLeft, Clock, DollarSign, Heart, Sparkles, Home, MapPin, Video } from "lucide-react";

export type MassageAcupunctureType = 'pain_stress_relief' | 'acupuncture_alternative' | 'wellness_preventive';

interface MassageAcupunctureStepProps {
  selectedTherapyType: MassageAcupunctureType | null;
  onSelectTherapyType: (type: MassageAcupunctureType) => void;
  onNext: () => void;
  onBack: () => void;
}

interface TherapyDetails {
  category?: string;
  condition?: string;
  sessionType?: 'in-clinic' | 'home-visit' | 'virtual-guidance';
  duration?: '30' | '60' | '90';
  wellnessType?: string;
}

export function MassageAcupunctureStep({ 
  selectedTherapyType,
  onSelectTherapyType,
  onNext,
  onBack
}: MassageAcupunctureStepProps) {
  
  const [therapyDetails, setTherapyDetails] = useState<TherapyDetails>({});
  const [currentSubStep, setCurrentSubStep] = useState<'selection' | 'details'>('selection');

  const therapyTypes = [
    {
      id: 'pain_stress_relief' as MassageAcupunctureType,
      title: 'Pain / Stress Relief Therapy',
      description: 'Therapeutic massage sessions for pain management, stress relief, and rehabilitation',
      icon: Hand,
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      hoverColor: 'hover:bg-blue-100',
      categories: ['Back Pain Therapy', 'Neck / Shoulder Therapy', 'Sports Injury Rehab', 'General Stress Relief'],
      sessionTypes: ['In-clinic', 'Home Visit', 'Virtual Guidance'],
      durations: ['30 minutes', '60 minutes', '90 minutes'],
      priceRange: '₦5,000 - ₦15,000'
    },
    {
      id: 'acupuncture_alternative' as MassageAcupunctureType,
      title: 'Acupuncture / Alternative Therapy',
      description: 'Traditional acupuncture and alternative treatments for specific health conditions',
      icon: Zap,
      color: 'bg-green-50 text-green-600 border-green-200',
      hoverColor: 'hover:bg-green-100',
      conditions: ['Migraines & Headaches', 'Sleep Disorders', 'Fertility Support', 'Chronic Pain', 'Digestive Issues'],
      sessionTypes: ['Initial Assessment', 'Treatment Session'],
      durations: ['60 minutes', '90 minutes'],
      priceRange: '₦8,000 - ₦20,000'
    },
    {
      id: 'wellness_preventive' as MassageAcupunctureType,
      title: 'Wellness & Preventive Care',
      description: 'Massage and wellness services for overall health, relaxation, and preventive care',
      icon: Heart,
      color: 'bg-purple-50 text-purple-600 border-purple-200',
      hoverColor: 'hover:bg-purple-100',
      wellnessTypes: ['Full-body Massage', 'Relaxation Therapy', 'Detox Massage', 'Mind-Body Wellness'],
      sessionTypes: ['In-clinic', 'Home Visit'],
      durations: ['60 minutes', '90 minutes', '120 minutes'],
      priceRange: '₦6,000 - ₦18,000'
    }
  ];

  const handleTypeSelection = (type: MassageAcupunctureType) => {
    onSelectTherapyType(type);
    setCurrentSubStep('details');
  };

  const handleDetailsComplete = () => {
    onNext();
  };

  const canProceedFromDetails = () => {
    if (!selectedTherapyType) return false;
    
    switch (selectedTherapyType) {
      case 'pain_stress_relief':
        return therapyDetails.category && therapyDetails.sessionType && therapyDetails.duration;
      case 'acupuncture_alternative':
        return therapyDetails.condition && therapyDetails.sessionType;
      case 'wellness_preventive':
        return therapyDetails.wellnessType && therapyDetails.sessionType && therapyDetails.duration;
      default:
        return false;
    }
  };

  const renderSelectionStep = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold mb-2">Therapy Type Selection</h2>
          <p className="text-gray-600">Choose the type of therapeutic service you need</p>
        </div>
        <Button variant="outline" onClick={onBack} className="flex items-center space-x-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {therapyTypes.map((therapy) => {
          const Icon = therapy.icon;
          
          return (
            <Card 
              key={therapy.id}
              className={`cursor-pointer transition-all duration-200 ${therapy.hoverColor} border-gray-200 hover:shadow-md`}
              onClick={() => handleTypeSelection(therapy.id)}
            >
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="text-center">
                    <div className={`rounded-lg p-3 mx-auto w-fit ${therapy.color}`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="font-semibold mt-3 mb-2">{therapy.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{therapy.description}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-center">
                      <Badge variant="secondary" className="text-xs">
                        {therapy.priceRange}
                      </Badge>
                    </div>

                    <div className="text-center">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                        Available Options:
                      </p>
                      <div className="space-y-1">
                        {(therapy.categories || therapy.conditions || therapy.wellnessTypes)?.slice(0, 3).map((item, index) => (
                          <p key={index} className="text-xs text-gray-600">• {item}</p>
                        ))}
                      </div>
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

      {/* Additional Information */}
      <Card className="bg-amber-50 border-amber-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Hand className="h-5 w-5 text-amber-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-amber-900 mb-1">Licensed Practitioners</h4>
              <p className="text-sm text-amber-700">
                All our massage therapists and acupuncturists are licensed and certified. Sessions can be 
                booked individually or as part of treatment packages for better value and continuity of care.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderDetailsStep = () => {
    if (!selectedTherapyType) return null;

    const selectedType = therapyTypes.find(t => t.id === selectedTherapyType);
    if (!selectedType) return null;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">{selectedType.title} - Details</h2>
            <p className="text-gray-600">Customize your therapy session preferences</p>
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
          {selectedTherapyType === 'pain_stress_relief' && (
            <>
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Therapy Category</h3>
                  <Select
                    value={therapyDetails.category || ''}
                    onValueChange={(value) => setTherapyDetails(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select therapy type" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedType.categories?.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Session Type</h3>
                  <div className="space-y-2">
                    {[
                      { id: 'in-clinic', label: 'In-Clinic', icon: MapPin, desc: 'Visit our clinic' },
                      { id: 'home-visit', label: 'Home Visit', icon: Home, desc: 'Therapist comes to you' },
                      { id: 'virtual-guidance', label: 'Virtual Guidance', icon: Video, desc: 'Online consultation' }
                    ].map((type) => (
                      <Button
                        key={type.id}
                        variant={therapyDetails.sessionType === type.id ? 'default' : 'outline'}
                        onClick={() => setTherapyDetails(prev => ({ ...prev, sessionType: type.id as any }))}
                        className="w-full justify-start h-auto p-3"
                      >
                        <div className="flex items-center space-x-3">
                          <type.icon className="h-4 w-4" />
                          <div className="text-left">
                            <p className="font-medium">{type.label}</p>
                            <p className="text-xs text-muted-foreground">{type.desc}</p>
                          </div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Session Duration</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {['30', '60', '90'].map((duration) => (
                      <Button
                        key={duration}
                        variant={therapyDetails.duration === duration ? 'default' : 'outline'}
                        onClick={() => setTherapyDetails(prev => ({ ...prev, duration: duration as any }))}
                        className="flex flex-col space-y-1 h-auto py-3"
                      >
                        <Clock className="h-4 w-4" />
                        <span className="text-sm">{duration} min</span>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {selectedTherapyType === 'acupuncture_alternative' && (
            <>
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Condition Type</h3>
                  <Select
                    value={therapyDetails.condition || ''}
                    onValueChange={(value) => setTherapyDetails(prev => ({ ...prev, condition: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedType.conditions?.map((condition) => (
                        <SelectItem key={condition} value={condition}>
                          {condition}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Session Type</h3>
                  <div className="space-y-2">
                    {[
                      { id: 'in-clinic', label: 'Initial Assessment', desc: 'Video call or in-person consultation' },
                      { id: 'home-visit', label: 'Treatment Session', desc: 'In-clinic treatment only' }
                    ].map((type, index) => (
                      <Button
                        key={type.id}
                        variant={therapyDetails.sessionType === type.id ? 'default' : 'outline'}
                        onClick={() => setTherapyDetails(prev => ({ ...prev, sessionType: type.id as any }))}
                        className="w-full justify-start h-auto p-3"
                      >
                        <div className="flex items-center space-x-3">
                          <Zap className="h-4 w-4" />
                          <div className="text-left">
                            <p className="font-medium">{type.label}</p>
                            <p className="text-xs text-muted-foreground">{type.desc}</p>
                          </div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {selectedTherapyType === 'wellness_preventive' && (
            <>
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Wellness Type</h3>
                  <Select
                    value={therapyDetails.wellnessType || ''}
                    onValueChange={(value) => setTherapyDetails(prev => ({ ...prev, wellnessType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select wellness service" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedType.wellnessTypes?.map((wellness) => (
                        <SelectItem key={wellness} value={wellness}>
                          {wellness}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Location</h3>
                  <div className="space-y-2">
                    {[
                      { id: 'in-clinic', label: 'In-Clinic', icon: MapPin, desc: 'Visit our wellness center' },
                      { id: 'home-visit', label: 'Home Visit', icon: Home, desc: 'Wellness session at home' }
                    ].map((type) => (
                      <Button
                        key={type.id}
                        variant={therapyDetails.sessionType === type.id ? 'default' : 'outline'}
                        onClick={() => setTherapyDetails(prev => ({ ...prev, sessionType: type.id as any }))}
                        className="w-full justify-start h-auto p-3"
                      >
                        <div className="flex items-center space-x-3">
                          <type.icon className="h-4 w-4" />
                          <div className="text-left">
                            <p className="font-medium">{type.label}</p>
                            <p className="text-xs text-muted-foreground">{type.desc}</p>
                          </div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Session Duration</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {['60', '90', '120'].map((duration) => (
                      <Button
                        key={duration}
                        variant={therapyDetails.duration === duration ? 'default' : 'outline'}
                        onClick={() => setTherapyDetails(prev => ({ ...prev, duration: duration as any }))}
                        className="flex flex-col space-y-1 h-auto py-3"
                      >
                        <Clock className="h-4 w-4" />
                        <span className="text-sm">{duration} min</span>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>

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