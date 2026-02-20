import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { BookingData, ConsultationMode } from "../BookingFlow";
import { 
  Video, 
  Phone, 
  MapPin, 
  ChevronRight,
  Wifi,
  Shield,
  Clock
} from "lucide-react";

interface ConsultationModeStepProps {
  bookingData: BookingData;
  updateBookingData: (updates: Partial<BookingData>) => void;
  onNext: () => void;
}

export function ConsultationModeStep({ 
  bookingData, 
  updateBookingData, 
  onNext 
}: ConsultationModeStepProps) {
  
  const consultationModes = [
    {
      id: 'video' as ConsultationMode,
      title: 'Video Call',
      description: 'HD telemedicine room with integrated EMR for comprehensive care',
      icon: Video,
      features: ['High-quality video', 'Screen sharing', 'Digital prescriptions', 'Secure & encrypted'],
      recommended: true,
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      hoverColor: 'hover:bg-blue-100'
    },
    {
      id: 'audio' as ConsultationMode,
      title: 'Audio Call',
      description: 'Voice-only consultation for privacy or technical limitations',
      icon: Phone,
      features: ['Crystal clear audio', 'Works on any device', 'Lower bandwidth', 'Private consultation'],
      color: 'bg-green-50 text-green-600 border-green-200',
      hoverColor: 'hover:bg-green-100'
    },
    {
      id: 'inperson' as ConsultationMode,
      title: 'In-Person Visit',
      description: 'Visit the clinic for physical examination and comprehensive care',
      icon: MapPin,
      features: ['Physical examination', 'Lab tests on-site', 'Immediate procedures', 'Face-to-face interaction'],
      color: 'bg-purple-50 text-purple-600 border-purple-200',
      hoverColor: 'hover:bg-purple-100'
    }
  ];

  const handleModeSelect = (mode: ConsultationMode) => {
    updateBookingData({ consultationMode: mode });
  };

  const canProceed = bookingData.consultationMode !== null;

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold mb-2">Choose Consultation Mode</h2>
        <p className="text-gray-600">Select how you'd like to meet with your provider</p>
      </div>

      <div className="space-y-4">
        {consultationModes.map((mode) => {
          const Icon = mode.icon;
          const isSelected = bookingData.consultationMode === mode.id;
          
          return (
            <Card 
              key={mode.id}
              className={`cursor-pointer transition-all duration-200 ${mode.hoverColor} ${
                isSelected 
                  ? 'ring-2 ring-primary border-primary shadow-md' 
                  : 'border-gray-200 hover:shadow-md'
              }`}
              onClick={() => handleModeSelect(mode.id)}
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className={`rounded-lg p-3 ${mode.color}`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-semibold flex items-center space-x-2">
                          <span>{mode.title}</span>
                          {mode.recommended && (
                            <Badge className="bg-primary text-white text-xs">Recommended</Badge>
                          )}
                        </h3>
                        <p className="text-gray-600 mt-1">{mode.description}</p>
                      </div>
                      
                      {isSelected && (
                        <div className="text-primary">
                          <ChevronRight className="h-5 w-5" />
                        </div>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      {mode.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                          <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                          <span>{feature}</span>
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

      {/* Technical Requirements */}
      {bookingData.consultationMode === 'video' && (
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <Wifi className="h-5 w-5 text-yellow-600 mt-1" />
              <div>
                <h4 className="font-medium text-yellow-800 mb-2">Technical Requirements</h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Stable internet connection (minimum 1 Mbps)</li>
                  <li>• Camera and microphone enabled</li>
                  <li>• Updated browser (Chrome, Firefox, Safari, Edge)</li>
                  <li>• Quiet, well-lit environment recommended</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {bookingData.consultationMode === 'inperson' && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-blue-600 mt-1" />
              <div>
                <h4 className="font-medium text-blue-800 mb-2">Clinic Information</h4>
                <div className="text-sm text-blue-700 space-y-1">
                  <p><strong>Address:</strong> 45 Victoria Island Medical Centre, Tiamiyu Savage Street, Lagos</p>
                  <p><strong>Parking:</strong> Free parking available on-site</p>
                  <p><strong>Check-in:</strong> Please arrive 15 minutes early</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <Clock className="h-4 w-4" />
                    <span>Typical visit duration: 30-45 minutes</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Privacy Notice */}
      <Card className="bg-gray-50 border-gray-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Shield className="h-5 w-5 text-gray-600 mt-1" />
            <div>
              <h4 className="font-medium text-gray-800 mb-1">Privacy & Security</h4>
              <p className="text-sm text-gray-600">
                All consultations are HIPAA compliant and use end-to-end encryption. 
                Your health information is secure and private.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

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