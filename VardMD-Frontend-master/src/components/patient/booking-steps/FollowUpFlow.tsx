import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Calendar } from "../../ui/calendar";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "../../ui/alert-dialog";
import { BookingData } from "../BookingFlow";
import { 
  ArrowLeft,
  Calendar as CalendarIcon,
  Clock,
  Filter,
  Upload,
  AlertCircle,
  CheckCircle,
  User,
  Stethoscope
} from "lucide-react";

interface FollowUpFlowProps {
  onBack: () => void;
  onComplete: (bookingData: Partial<BookingData>) => void;
  onGoToConsultations?: () => void;
}

interface PastConsultation {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  diagnosis: string;
  status: 'completed' | 'ongoing';
}

export function FollowUpFlow({ onBack, onComplete, onGoToConsultations }: FollowUpFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedConsultations, setSelectedConsultations] = useState<PastConsultation[]>([]);
  const [followUpType, setFollowUpType] = useState<'same_doctor' | 'any_doctor' | null>(null);
  const [selectedAvailableDoctors, setSelectedAvailableDoctors] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [intakeForm, setIntakeForm] = useState({
    symptomsChange: '',
    testsCompleted: '',
    newSymptoms: '',
    medications: '',
    concerns: ''
  });

  // Mock past consultations - only ongoing ones for follow-up
  const pastConsultations: PastConsultation[] = [
    {
      id: '2',
      doctorName: 'Dr. Chinedu Okafor',
      specialty: 'General Practice',
      date: 'Nov 28, 2024',
      diagnosis: 'Diabetes Management',
      status: 'ongoing'
    },
    {
      id: '5',
      doctorName: 'Dr. Funmi Adesanya',
      specialty: 'Cardiology',
      date: 'Dec 5, 2024',
      diagnosis: 'Blood Pressure Monitoring',
      status: 'ongoing'
    },
    {
      id: '6',
      doctorName: 'Dr. Akin Oluwaseun',
      specialty: 'Endocrinology',
      date: 'Nov 20, 2024',
      diagnosis: 'Thyroid Management',
      status: 'ongoing'
    }
  ];

  const timeSlots = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM"];

  // Available doctors for "any available doctor" option
  const availableDoctors = [
    { id: '1', name: 'Dr. Adebayo Olumide', specialty: 'General Practice', available: 'Today at 2:00 PM' },
    { id: '2', name: 'Dr. Kemi Adeolu', specialty: 'Internal Medicine', available: 'Tomorrow at 9:00 AM' },
    { id: '3', name: 'Dr. Tunde Bakare', specialty: 'Family Medicine', available: 'Today at 4:00 PM' },
    { id: '4', name: 'Dr. Ngozi Okafor', specialty: 'General Practice', available: 'Tomorrow at 11:00 AM' },
    { id: '5', name: 'Dr. Seun Adebisi', specialty: 'Internal Medicine', available: 'Today at 3:30 PM' },
    { id: '6', name: 'Dr. Blessing Etuk', specialty: 'Family Medicine', available: 'Tomorrow at 2:30 PM' }
  ];

  const handleNext = () => {
    if (currentStep === 2 && followUpType === 'any_doctor') {
      // Go to step 2.5 (doctor selection) for any available doctor
      setCurrentStep(2.5);
    } else if (currentStep === 2.5) {
      // After doctor selection, go to step 3 (scheduling)
      setCurrentStep(3);
    } else if (currentStep === 3) {
      // Skip step 4 (confirmation & payment) and go directly to step 5 (intake form)
      setCurrentStep(5);
    } else if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep === 2.5) {
      setCurrentStep(2);
    } else if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    const bookingData: Partial<BookingData> = {
      consultationType: 'followup',
      pastConsultations: selectedConsultations,
      selectedDate: selectedDate?.toISOString() || null,
      selectedTime: selectedTime,
      consultationMode: 'video' // Default for follow-ups
    };
    onComplete(bookingData);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold mb-2">Which visit do you want to follow up on?</h2>
              <p className="text-gray-600">Select a recent consultation to continue your care</p>
            </div>

            {/* Search Bar */}
            <div className="relative mb-6">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <div className="h-5 w-5 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
                <Input
                  type="text"
                  placeholder="Search by doctor name, specialty, or condition..."
                  className="pl-10"
                />
              </div>
            </div>

            {/* Filter Options */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <Select>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by Doctor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Doctors</SelectItem>
                  <SelectItem value="adesanya">Dr. Funmi Adesanya</SelectItem>
                  <SelectItem value="okafor">Dr. Chinedu Okafor</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by Date" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Dates</SelectItem>
                  <SelectItem value="last_month">Last Month</SelectItem>
                  <SelectItem value="last_3_months">Last 3 Months</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by Condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Conditions</SelectItem>
                  <SelectItem value="hypertension">Hypertension</SelectItem>
                  <SelectItem value="diabetes">Diabetes</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Past Consultations List */}
            <div className="space-y-4">
              {pastConsultations.map((consultation) => {
                const isSelected = selectedConsultations.some(c => c.id === consultation.id);
                return (
                  <Card 
                    key={consultation.id}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                      isSelected 
                        ? 'ring-2 ring-primary border-primary shadow-md bg-primary/5' 
                        : 'border-gray-200'
                    }`}
                    onClick={() => {
                      if (isSelected) {
                        setSelectedConsultations(prev => prev.filter(c => c.id !== consultation.id));
                      } else {
                        setSelectedConsultations(prev => [...prev, consultation]);
                      }
                    }}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="bg-primary/10 rounded-full p-3">
                            <User className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{consultation.doctorName}</h3>
                            <p className="text-primary font-medium">{consultation.specialty}</p>
                            <p className="text-sm text-gray-600">Date: {consultation.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline" className="mb-2">
                            {consultation.diagnosis}
                          </Badge>
                          <p>
                            <Badge 
                              variant={consultation.status === 'completed' ? 'default' : 'secondary'}
                            >
                              {consultation.status}
                            </Badge>
                          </p>
                          {isSelected && (
                            <div className="mt-2">
                              <Badge variant="default" className="text-xs">
                                Selected
                              </Badge>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg mb-4">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                <strong>Tip:</strong> You can select multiple ongoing consultations to schedule follow-ups with different doctors.
              </p>
            </div>

            <div className="flex justify-between items-center pt-6 border-t">
              <div className="text-sm text-muted-foreground">
                {selectedConsultations.length} consultation{selectedConsultations.length === 1 ? '' : 's'} selected
              </div>
              <Button 
                onClick={handleNext} 
                disabled={selectedConsultations.length === 0}
                className="flex items-center space-x-2"
              >
                <span>Continue</span>
              </Button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold mb-2">Choose Follow-Up Type</h2>
              <p className="text-gray-600">Select your preferred follow-up option</p>
            </div>

            {/* Info Banner */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <AlertCircle className="h-5 w-5 text-blue-600" />
                  <p className="text-blue-800">
                    Follow-ups are usually shorter and focus on reviewing progress or test results.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Follow-up Type Options */}
            <div className="space-y-4">
              <Card 
                className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                  followUpType === 'same_doctor' 
                    ? 'ring-2 ring-primary border-primary shadow-md' 
                    : 'border-gray-200'
                }`}
                onClick={() => setFollowUpType('same_doctor')}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-green-50 rounded-full p-3">
                      <User className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Same Doctor(s)</h3>
                      <p className="text-gray-600">Continue with your selected doctors</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Recommended for continuity of care and familiar with your case
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card 
                className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                  followUpType === 'any_doctor' 
                    ? 'ring-2 ring-primary border-primary shadow-md' 
                    : 'border-gray-200'
                }`}
                onClick={() => setFollowUpType('any_doctor')}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-50 rounded-full p-3">
                      <Stethoscope className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Any Available Doctor</h3>
                      <p className="text-gray-600">Get earliest available appointment</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Good for urgent follow-ups or if original doctor is unavailable
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-between pt-6 border-t">
              <Button variant="outline" onClick={handleBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <Button 
                onClick={handleNext} 
                disabled={!followUpType}
                className="flex items-center space-x-2"
              >
                <span>Continue</span>
              </Button>
            </div>
          </div>
        );

      case 2.5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold mb-2">Select Available Doctors</h2>
              <p className="text-gray-600">Choose from doctors available for follow-up appointments</p>
            </div>

            {/* Available Doctors List */}
            <div className="space-y-4">
              {availableDoctors.map((doctor) => {
                const isSelected = selectedAvailableDoctors.includes(doctor.id);
                return (
                  <Card 
                    key={doctor.id}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                      isSelected 
                        ? 'ring-2 ring-primary border-primary shadow-md bg-primary/5' 
                        : 'border-gray-200'
                    }`}
                    onClick={() => {
                      if (isSelected) {
                        setSelectedAvailableDoctors(prev => prev.filter(id => id !== doctor.id));
                      } else {
                        setSelectedAvailableDoctors(prev => [...prev, doctor.id]);
                      }
                    }}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="bg-primary/10 rounded-full p-3">
                            <User className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{doctor.name}</h3>
                            <p className="text-primary font-medium">{doctor.specialty}</p>
                            <p className="text-sm text-gray-600">Next available: {doctor.available}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline" className="mb-2">
                            Available
                          </Badge>
                          {isSelected && (
                            <div className="mt-2">
                              <Badge variant="default" className="text-xs">
                                Selected
                              </Badge>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg mb-4">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                <strong>Tip:</strong> You can select multiple doctors to have more scheduling options.
              </p>
            </div>

            <div className="flex justify-between items-center pt-6 border-t">
              <div className="text-sm text-muted-foreground">
                {selectedAvailableDoctors.length} doctor{selectedAvailableDoctors.length === 1 ? '' : 's'} selected
              </div>
              <div className="flex space-x-4">
                <Button variant="outline" onClick={handleBack}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                <Button 
                  onClick={handleNext} 
                  disabled={selectedAvailableDoctors.length === 0}
                  className="flex items-center space-x-2"
                >
                  <span>Continue</span>
                </Button>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold mb-2">Schedule Follow-Up Appointment</h2>
              <p className="text-gray-600">Choose a convenient date and time</p>
            </div>

            {/* Recommendation Banner */}
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <p className="text-green-800">
                    Recommended follow-up interval: 2 weeks (based on doctor's note)
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Calendar */}
              <div>
                <h3 className="font-semibold mb-4 flex items-center space-x-2">
                  <CalendarIcon className="h-5 w-5" />
                  <span>Select Date</span>
                </h3>
                
                <Card>
                  <CardContent className="p-4">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date()}
                      className="rounded-md border-0"
                    />
                  </CardContent>
                </Card>

                {/* Next Available */}
                <Card className="mt-4 bg-orange-50 border-orange-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-orange-900">Next Available</h4>
                        <p className="text-sm text-orange-700">Tomorrow at 10:00 AM</p>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="border-orange-300 text-orange-700 hover:bg-orange-100"
                        onClick={() => {
                          const tomorrow = new Date();
                          tomorrow.setDate(tomorrow.getDate() + 1);
                          setSelectedDate(tomorrow);
                          setSelectedTime("10:00 AM");
                        }}
                      >
                        Select
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Time Slots */}
              <div>
                <h3 className="font-semibold mb-4 flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>Available Times</span>
                </h3>

                {selectedDate ? (
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedTime(time)}
                        className="text-sm"
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <Clock className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">Please select a date first</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>

            <div className="flex justify-between pt-6 border-t">
              <Button variant="outline" onClick={handleBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <Button 
                onClick={handleNext} 
                disabled={!selectedDate || !selectedTime}
                className="flex items-center space-x-2"
              >
                <span>Continue</span>
              </Button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold mb-2">Confirmation & Payment</h2>
              <p className="text-gray-600">Review your follow-up appointment details</p>
            </div>

            {/* Summary Card */}
            <Card>
              <CardHeader>
                <CardTitle>Appointment Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Doctor(s)</p>
                    <div className="space-y-1">
                      {selectedConsultations.map((consultation, index) => (
                        <p key={consultation.id} className="font-medium">
                          {consultation.doctorName}
                          {index < selectedConsultations.length - 1 && ','}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Date & Time</p>
                    <p className="font-medium">
                      {selectedDate?.toLocaleDateString()} at {selectedTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Mode</p>
                    <p className="font-medium">Video Call</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Type</p>
                    <p className="font-medium">Follow-up Visit</p>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex justify-between items-center">
                  <span>Follow-up Fee (Discounted)</span>
                  <span className="font-semibold">₦12,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Platform Fee</span>
                  <span>₦500</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Total</span>
                  <span>₦12,500</span>
                </div>
              </CardContent>
            </Card>

            {/* Important Note */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <p className="text-blue-800 text-sm">
                  <strong>Note:</strong> This follow-up will automatically link to your previous consultation records 
                  from {selectedConsultations.map(c => c.date).join(', ')}.
                </p>
              </CardContent>
            </Card>

            <div className="flex justify-between pt-6 border-t">
              <Button variant="outline" onClick={handleBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <Button 
                onClick={handleNext}
                className="flex items-center space-x-2"
              >
                <span>Confirm & Pay ₦12,500</span>
              </Button>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold mb-2">Follow-Up Intake Form</h2>
              <p className="text-gray-600">Help your doctor prepare for your follow-up visit</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  How have your symptoms changed since last visit?
                </label>
                <Textarea
                  placeholder="Describe any changes in your symptoms..."
                  value={intakeForm.symptomsChange}
                  onChange={(e) => setIntakeForm({...intakeForm, symptomsChange: e.target.value})}
                  className="min-h-[100px]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Have you started or completed any tests/medications?
                </label>
                <Textarea
                  placeholder="List any new medications, tests, or treatments..."
                  value={intakeForm.testsCompleted}
                  onChange={(e) => setIntakeForm({...intakeForm, testsCompleted: e.target.value})}
                  className="min-h-[100px]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Upload new lab results, imaging, prescriptions
                </label>
                <Card className="border-dashed border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">Click to upload files or drag and drop</p>
                    <p className="text-sm text-gray-500">PDF, JPG, PNG files up to 10MB</p>
                    <Button variant="outline" className="mt-4">
                      Choose Files
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Flag any concerns (Side effects / No improvement / New symptoms)
                </label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Side effects from medication</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">No improvement in condition</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">New symptoms have appeared</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Additional notes or questions
                </label>
                <Textarea
                  placeholder="Any other information you'd like to share..."
                  value={intakeForm.concerns}
                  onChange={(e) => setIntakeForm({...intakeForm, concerns: e.target.value})}
                  className="min-h-[80px]"
                />
              </div>
            </div>

            <div className="flex justify-between pt-6 border-t">
              <Button variant="outline" onClick={handleBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <Button 
                onClick={() => setShowConfirmation(true)}
                className="flex items-center space-x-2"
              >
                <span>Submit & Complete</span>
              </Button>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6 text-center">
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            
            <h2 className="text-2xl font-semibold text-green-900 mb-2">
              Follow-up Booked Successfully! ✅
            </h2>
            <p className="text-gray-600 text-lg">
              Your follow-up appointment has been confirmed
            </p>

            {/* Appointment Details */}
            <Card className="max-w-md mx-auto">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Appointment Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Doctor(s):</span>
                    <div className="font-medium text-right">
                      {selectedConsultations.map((consultation, index) => (
                        <div key={consultation.id}>
                          {consultation.doctorName}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span className="font-medium">{selectedDate?.toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time:</span>
                    <span className="font-medium">{selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Type:</span>
                    <span className="font-medium">Follow-up Visit</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Button variant="outline" className="flex items-center space-x-2">
                <CalendarIcon className="h-4 w-4" />
                <span>Add to Calendar</span>
              </Button>
              <Button onClick={onGoToConsultations || onBack} className="flex items-center space-x-2">
                <span>Go to My Consultations</span>
              </Button>
              <Button variant="outline" className="flex items-center space-x-2">
                <Upload className="h-4 w-4" />
                <span>Upload More Files</span>
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="ghost" size="sm" onClick={currentStep === 1 ? onBack : handleBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">Follow-Up Consultation</h1>
            <p className="text-gray-600">Step {currentStep === 2.5 ? 3 : currentStep === 5 ? 4 : currentStep === 6 ? 5 : currentStep} of 5</p>
          </div>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          {renderStep()}
        </CardContent>
      </Card>

      {/* Confirmation Dialog */}
      <AlertDialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Follow-Up Submission</AlertDialogTitle>
            <AlertDialogDescription>
              You are about to submit your follow-up intake form for {selectedConsultations.length} consultation{selectedConsultations.length === 1 ? '' : 's'}. 
              This information will be shared with your healthcare provider(s) to prepare for your upcoming appointment(s).
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="my-4">
            <div className="space-y-2">
              <h4 className="font-medium">Selected Consultations:</h4>
              {selectedConsultations.map((consultation) => (
                <div key={consultation.id} className="flex items-center justify-between p-2 bg-muted rounded">
                  <span className="text-sm">{consultation.doctorName} - {consultation.specialty}</span>
                  <Badge variant="outline" className="text-xs">{consultation.diagnosis}</Badge>
                </div>
              ))}
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => {
              setShowConfirmation(false);
              handleNext();
            }}>
              Confirm & Submit
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}