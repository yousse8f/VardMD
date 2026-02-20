import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Separator } from "../ui/separator";
import { ArrowLeft, Send, Bell, MessageSquare, Mail, Phone, CheckCircle, Clock, MapPin, Truck, User } from "lucide-react";
import type { Prescription } from "./PharmacyDashboard";

interface NotifyPatientProps {
  prescription: Prescription;
  onBack: () => void;
  onComplete: () => void;
}

export function NotifyPatient({ prescription, onBack, onComplete }: NotifyPatientProps) {
  const [notificationChannels, setNotificationChannels] = useState({
    inApp: true,
    sms: true,
    email: false,
    call: false
  });
  const [customMessage, setCustomMessage] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('pickup');
  const [estimatedTime, setEstimatedTime] = useState("30 minutes");
  const [notificationsSent, setNotificationsSent] = useState(false);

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

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'stat':
        return <Badge variant="destructive" className="bg-red-100 text-red-800 border-red-200">
          STAT
        </Badge>;
      case 'urgent':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800 border-orange-200">
          Urgent
        </Badge>;
      case 'routine':
        return <Badge variant="outline">Routine</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const generateDefaultMessage = () => {
    const medicationList = prescription.medications.map(med => med.name).join(", ");
    const method = deliveryMethod === 'pickup' ? 'pickup at our pharmacy' : 'home delivery';
    
    return `Dear ${prescription.patientName},

Your prescription (${prescription.rxNumber}) for ${medicationList} has been successfully dispensed and is ready for ${method}.

${deliveryMethod === 'pickup' 
  ? `Please visit our pharmacy with a valid ID for collection. Our pharmacy is located at:\n\nTeleMed Pharmacy\n123 Allen Avenue, Ikeja, Lagos\nOpen: Mon-Sat 8AM-8PM, Sun 10AM-6PM`
  : `Your medications will be delivered to your registered address within ${estimatedTime}. Our delivery partner will contact you before arrival.`
}

If you have any questions, please contact our pharmacy team at +234 701 234 5678.

Thank you for choosing TeleMed.

Best regards,
TeleMed Pharmacy Team`;
  };

  const handleChannelChange = (channel: keyof typeof notificationChannels, checked: boolean) => {
    setNotificationChannels(prev => ({
      ...prev,
      [channel]: checked
    }));
  };

  const handleSendNotifications = () => {
    const notificationData = {
      prescriptionId: prescription.id,
      patientId: prescription.patientId,
      channels: notificationChannels,
      message: customMessage || generateDefaultMessage(),
      deliveryMethod,
      estimatedTime: deliveryMethod === 'delivery' ? estimatedTime : null
    };
    
    console.log('Sending notifications:', notificationData);
    setNotificationsSent(true);
    
    // Simulate sending notifications
    setTimeout(() => {
      onComplete();
    }, 2000);
  };

  // Mock prescription cost calculation
  const calculatePrescriptionCost = () => {
    const costs: Record<string, number> = {
      "Amoxicillin": 1050, // 21 tablets × ₦50
      "Paracetamol": 500,  // 20 tablets × ₦25
      "Artemether/Lumefantrine": 9000, // 6 tablets × ₦1500
      "Ferrous Sulfate": 1050, // 30 tablets × ₦35
      "Folic Acid": 600,   // 30 tablets × ₦20
      "Amlodipine": 1500,  // 30 tablets × ₦50
      "Lisinopril": 1800   // 30 tablets × ₦60
    };
    
    return prescription.medications.reduce((total, med) => {
      return total + (costs[med.name] || 0);
    }, 0);
  };

  const totalCost = calculatePrescriptionCost();

  if (notificationsSent) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={onBack} className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Queue</span>
          </Button>
        </div>

        <Card className="p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-green-100 rounded-full">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">Notifications Sent Successfully!</h3>
          <p className="text-gray-600 mb-6">
            Patient {prescription.patientName} has been notified about their prescription via the selected channels.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {notificationChannels.inApp && (
              <div className="flex items-center justify-center space-x-2 p-3 bg-blue-50 rounded-lg">
                <Bell className="h-4 w-4 text-blue-600" />
                <span className="text-sm text-blue-800">In-App</span>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
            )}
            {notificationChannels.sms && (
              <div className="flex items-center justify-center space-x-2 p-3 bg-green-50 rounded-lg">
                <MessageSquare className="h-4 w-4 text-green-600" />
                <span className="text-sm text-green-800">SMS</span>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
            )}
            {notificationChannels.email && (
              <div className="flex items-center justify-center space-x-2 p-3 bg-purple-50 rounded-lg">
                <Mail className="h-4 w-4 text-purple-600" />
                <span className="text-sm text-purple-800">Email</span>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
            )}
            {notificationChannels.call && (
              <div className="flex items-center justify-center space-x-2 p-3 bg-orange-50 rounded-lg">
                <Phone className="h-4 w-4 text-orange-600" />
                <span className="text-sm text-orange-800">Call</span>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
            )}
          </div>

          <Button onClick={onComplete} className="bg-primary hover:bg-primary/90">
            Return to Prescription Queue
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="flex items-center space-x-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dispensing</span>
        </Button>
        <Button 
          onClick={handleSendNotifications}
          className="bg-green-600 hover:bg-green-700"
        >
          <Send className="h-4 w-4 mr-2" />
          Send Notifications
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient & Prescription Summary */}
        <Card className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Patient Summary</h3>
              <p className="text-sm text-gray-600">Prescription details</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <Label className="text-sm text-gray-500">Patient Name</Label>
              <p className="font-medium">{prescription.patientName}</p>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Contact</Label>
              <p>+234 802 123 4567</p>
              <p className="text-sm text-gray-600">adunni.okafor@email.com</p>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Address</Label>
              <p className="text-sm">15 Adebayo Street, Ikeja, Lagos State</p>
            </div>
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
              <Label className="text-sm text-gray-500">Total Cost</Label>
              <p className="text-lg font-semibold text-green-600">{formatCurrency(totalCost)}</p>
            </div>
          </div>

          <Separator className="my-4" />

          {/* Delivery Method */}
          <div className="space-y-3">
            <Label className="text-sm text-gray-500">Delivery Method</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="pickup-method"
                  name="delivery-method"
                  checked={deliveryMethod === 'pickup'}
                  onChange={() => setDeliveryMethod('pickup')}
                />
                <Label htmlFor="pickup-method" className="text-sm flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>Pharmacy Pickup</span>
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="delivery-method"
                  name="delivery-method"
                  checked={deliveryMethod === 'delivery'}
                  onChange={() => setDeliveryMethod('delivery')}
                />
                <Label htmlFor="delivery-method" className="text-sm flex items-center space-x-2">
                  <Truck className="h-4 w-4" />
                  <span>Home Delivery</span>
                </Label>
              </div>
            </div>

            {deliveryMethod === 'delivery' && (
              <div className="mt-3">
                <Label className="text-sm text-gray-500">Estimated Delivery Time</Label>
                <Select value={estimatedTime} onValueChange={setEstimatedTime}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30 minutes">30 minutes</SelectItem>
                    <SelectItem value="1 hour">1 hour</SelectItem>
                    <SelectItem value="2 hours">2 hours</SelectItem>
                    <SelectItem value="Same day">Same day</SelectItem>
                    <SelectItem value="Next day">Next day</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        </Card>

        {/* Notification Configuration */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Bell className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Patient Notification</h3>
              <p className="text-sm text-gray-600">Configure notification channels and message</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Medication Summary */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Dispensed Medications</h4>
              <div className="space-y-2">
                {prescription.medications.map((medication, index) => (
                  <div key={medication.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{medication.name}</p>
                      <p className="text-sm text-gray-600">{medication.dosage} • {medication.frequency}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{medication.quantity} tablets</p>
                      <p className="text-sm text-gray-600">{medication.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notification Channels */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Notification Channels</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                  <Checkbox
                    id="in-app"
                    checked={notificationChannels.inApp}
                    onCheckedChange={(checked) => handleChannelChange('inApp', checked as boolean)}
                  />
                  <div className="flex items-center space-x-2">
                    <Bell className="h-4 w-4 text-blue-600" />
                    <Label htmlFor="in-app" className="text-sm">In-App Notification</Label>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                  <Checkbox
                    id="sms"
                    checked={notificationChannels.sms}
                    onCheckedChange={(checked) => handleChannelChange('sms', checked as boolean)}
                  />
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="h-4 w-4 text-green-600" />
                    <Label htmlFor="sms" className="text-sm">SMS</Label>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                  <Checkbox
                    id="email"
                    checked={notificationChannels.email}
                    onCheckedChange={(checked) => handleChannelChange('email', checked as boolean)}
                  />
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-purple-600" />
                    <Label htmlFor="email" className="text-sm">Email</Label>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                  <Checkbox
                    id="call"
                    checked={notificationChannels.call}
                    onCheckedChange={(checked) => handleChannelChange('call', checked as boolean)}
                  />
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-orange-600" />
                    <Label htmlFor="call" className="text-sm">Phone Call</Label>
                  </div>
                </div>
              </div>
            </div>

            {/* Message Preview */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Message Preview</h4>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans">
                  {customMessage || generateDefaultMessage()}
                </pre>
              </div>
            </div>

            {/* Custom Message */}
            <div>
              <Label htmlFor="custom-message">Custom Message (Optional)</Label>
              <Textarea
                id="custom-message"
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="Enter a custom message to replace the default notification..."
                rows={6}
              />
              <p className="text-sm text-gray-500 mt-2">
                Leave empty to use the default message above
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-4">
              <p className="text-sm text-gray-500">
                Notifications will be sent via selected channels immediately
              </p>
              <div className="flex space-x-3">
                <Button variant="outline">
                  <Clock className="h-4 w-4 mr-2" />
                  Schedule Later
                </Button>
                <Button 
                  onClick={handleSendNotifications}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send Now
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}