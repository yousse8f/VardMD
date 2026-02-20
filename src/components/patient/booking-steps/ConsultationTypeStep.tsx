import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { BookingData, ConsultationType } from "../BookingFlow";
import { 
  Stethoscope, 
  UserCheck, 
  RotateCcw, 
  AlertTriangle,
  ChevronRight 
} from "lucide-react";

interface ConsultationTypeStepProps {
  bookingData: BookingData;
  updateBookingData: (updates: Partial<BookingData>) => void;
  onNext: () => void;
}

export function ConsultationTypeStep({ 
  bookingData, 
  updateBookingData, 
  onNext 
}: ConsultationTypeStepProps) {
  
  const consultationTypes = [
    {
      id: 'specialist' as ConsultationType,
      title: 'Specialist Consultation',
      description: 'Consult with specialists like cardiologists, dermatologists, general practitioners etc.',
      icon: UserCheck,
      color: 'bg-purple-50 text-purple-600 border-purple-200',
      hoverColor: 'hover:bg-purple-100'
    },
    {
      id: 'followup' as ConsultationType,
      title: 'Follow-up Visit',
      description: 'Continue care with your previous provider or review test results',
      icon: RotateCcw,
      color: 'bg-green-50 text-green-600 border-green-200',
      hoverColor: 'hover:bg-green-100'
    }
  ];

  const handleSelect = (type: ConsultationType) => {
    updateBookingData({ consultationType: type });
  };

  const canProceed = bookingData.consultationType !== null;

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold mb-2">What kind of consultation do you need?</h2>
        <p className="text-gray-600">Choose the option that best fits your care needs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {consultationTypes.map((type) => {
          const Icon = type.icon;
          const isSelected = bookingData.consultationType === type.id;
          
          return (
            <Card 
              key={type.id}
              className={`cursor-pointer transition-all duration-200 ${type.hoverColor} ${
                isSelected 
                  ? 'ring-2 ring-primary border-primary shadow-md' 
                  : 'border-gray-200 hover:shadow-md'
              }`}
              onClick={() => handleSelect(type.id)}
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className={`rounded-lg p-3 ${type.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">{type.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{type.description}</p>

                  </div>
                  {isSelected && (
                    <div className="text-primary">
                      <ChevronRight className="h-5 w-5" />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>



      <div className="flex justify-end pt-6 border-t">
        <Button 
          onClick={onNext} 
          disabled={!canProceed}
          className="flex items-center space-x-2"
        >
          <span>Continue</span>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}