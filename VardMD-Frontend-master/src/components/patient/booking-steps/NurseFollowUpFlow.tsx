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
  Heart,
  Star,
  MapPin,
  Search
} from "lucide-react";

interface NurseFollowUpFlowProps {
  onBack: () => void;
  onComplete: (bookingData: Partial<BookingData>) => void;
  onGoToConsultations?: () => void;
}

interface PastNurseConsultation {
  id: string;
  nurseName: string;
  specialty: string;
  specialtyType: string;
  date: string;
  diagnosis: string;
  status: 'completed' | 'ongoing';
}

interface AvailableNurse {
  id: string;
  name: string;
  specialty: string;
  specialtyType: string;
  rating: number;
  location: string;
  available: string;
  image: string;
}

export function NurseFollowUpFlow({ onBack, onComplete, onGoToConsultations }: NurseFollowUpFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedConsultations, setSelectedConsultations] = useState<PastNurseConsultation[]>([]);
  const [followUpType, setFollowUpType] = useState<'same_nurse' | 'any_nurse' | null>(null);
  const [selectedAvailableNurses, setSelectedAvailableNurses] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  
  // Filters for available nurses
  const [searchQuery, setSearchQuery] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");
  
  const [intakeForm, setIntakeForm] = useState({
    symptomsChange: '',
    testsCompleted: '',
    newSymptoms: '',
    medications: '',
    concerns: ''
  });

  // Mock past nurse consultations - only ongoing ones for follow-up
  const pastNurseConsultations: PastNurseConsultation[] = [
    {
      id: '1',
      nurseName: 'Nurse Chioma Okafor',
      specialty: 'Cardiac Nurse Specialist',
      specialtyType: 'cardiac',
      date: 'Nov 28, 2024',
      diagnosis: 'Blood Pressure Monitoring',
      status: 'ongoing'
    },
    {
      id: '2',
      nurseName: 'Nurse Fatima Yusuf',
      specialty: 'Pediatric Nurse Specialist',
      specialtyType: 'pediatric',
      date: 'Dec 5, 2024',
      diagnosis: 'Child Wellness Care',
      status: 'ongoing'
    },
    {
      id: '3',
      nurseName: 'Nurse Blessing Adeyemi',
      specialty: 'Surgical Nurse Specialist',
      specialtyType: 'surgical',
      date: 'Nov 20, 2024',
      diagnosis: 'Post-operative Care',
      status: 'ongoing'
    }
  ];

  const timeSlots = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM"];

  // Available nurses for "any available nurse" option
  const availableNurses: AvailableNurse[] = [
    { 
      id: '1', 
      name: 'Nurse Amaka Eze', 
      specialty: 'Cardiac Nurse Specialist',
      specialtyType: 'cardiac',
      rating: 4.9,
      location: 'Lekki, Lagos',
      available: 'Today at 2:00 PM',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400'
    },
    { 
      id: '2', 
      name: 'Nurse Kemi Adebisi', 
      specialty: 'Pediatric Nurse Specialist',
      specialtyType: 'pediatric',
      rating: 4.8,
      location: 'Victoria Island, Lagos',
      available: 'Tomorrow at 9:00 AM',
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400'
    },
    { 
      id: '3', 
      name: 'Nurse Tunde Bakare', 
      specialty: 'Geriatric Nurse Specialist',
      specialtyType: 'geriatric',
      rating: 5.0,
      location: 'Ikeja, Lagos',
      available: 'Today at 4:00 PM',
      image: 'https://images.unsplash.com/photo-1638202993928-7267aad84c31?w=400'
    },
    { 
      id: '4', 
      name: 'Nurse Ngozi Okonkwo', 
      specialty: 'Oncology Nurse Specialist',
      specialtyType: 'oncology',
      rating: 4.7,
      location: 'Ajah, Lagos',
      available: 'Tomorrow at 11:00 AM',
      image: 'https://images.unsplash.com/photo-1584467735871-8e85353a8413?w=400'
    },
    { 
      id: '5', 
      name: 'Nurse Seun Adebayo', 
      specialty: 'Psychiatric Nurse Specialist',
      specialtyType: 'psychiatric',
      rating: 4.9,
      location: 'Yaba, Lagos',
      available: 'Today at 3:30 PM',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400'
    },
    { 
      id: '6', 
      name: 'Nurse Grace Etuk', 
      specialty: 'Maternity & Midwife Nurse',
      specialtyType: 'maternity',
      rating: 4.8,
      location: 'Surulere, Lagos',
      available: 'Tomorrow at 2:30 PM',
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400'
    }
  ];

  // Filter available nurses
  const filteredNurses = availableNurses.filter(nurse => {
    const matchesSearch = nurse.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         nurse.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = specialtyFilter === 'all' || nurse.specialtyType === specialtyFilter;
    const matchesLocation = locationFilter === 'all' || nurse.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesRating = ratingFilter === 'all' || 
                         (ratingFilter === '4.5+' && nurse.rating >= 4.5) ||
                         (ratingFilter === '4.8+' && nurse.rating >= 4.8);
    const matchesAvailability = availabilityFilter === 'all' ||
                               (availabilityFilter === 'today' && nurse.available.includes('Today')) ||
                               (availabilityFilter === 'tomorrow' && nurse.available.includes('Tomorrow'));
    
    return matchesSearch && matchesSpecialty && matchesLocation && matchesRating && matchesAvailability;
  });

  const handleNext = () => {
    if (currentStep === 2 && followUpType === 'any_nurse') {
      // Go to step 2.5 (nurse selection) for any available nurse
      setCurrentStep(2.5);
    } else if (currentStep === 2.5) {
      // After nurse selection, go to step 3 (scheduling)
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
      doctorNurseConsultationType: 'followup',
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
              <h2 className="text-xl mb-2">Which nurse visit do you want to follow up on?</h2>
              <p className="text-muted-foreground">Select a recent consultation to continue your care</p>
            </div>

            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by nurse name, specialty, or condition..."
                className="pl-10"
              />
            </div>

            {/* Filter Options */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <Select>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by Nurse" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Nurses</SelectItem>
                  <SelectItem value="okafor">Nurse Chioma Okafor</SelectItem>
                  <SelectItem value="yusuf">Nurse Fatima Yusuf</SelectItem>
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
                  <SelectValue placeholder="Filter by Specialty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specialties</SelectItem>
                  <SelectItem value="cardiac">Cardiac Care</SelectItem>
                  <SelectItem value="pediatric">Pediatric Care</SelectItem>
                  <SelectItem value="surgical">Surgical Care</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Past Nurse Consultations List */}
            <div className="space-y-4">
              {pastNurseConsultations.map((consultation) => {
                const isSelected = selectedConsultations.some(c => c.id === consultation.id);
                return (
                  <Card 
                    key={consultation.id}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                      isSelected 
                        ? 'ring-2 ring-primary border-primary shadow-md bg-primary/5' 
                        : 'border-border'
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
                            <Heart className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{consultation.nurseName}</h3>
                            <p className="text-primary font-medium">{consultation.specialty}</p>
                            <p className="text-sm text-muted-foreground">Date: {consultation.date}</p>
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
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  Follow-up consultations allow you to continue care with nurses you've previously consulted. Select one or more consultations you'd like to follow up on.
                </p>
              </div>
            </div>

            <div className="flex justify-between pt-6 border-t">
              <Button variant="outline" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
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
              <h2 className="text-xl mb-2">Choose Follow-Up Type</h2>
              <p className="text-muted-foreground">Select your preferred follow-up option</p>
            </div>

            {/* Info Banner */}
            <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <p className="text-blue-800 dark:text-blue-300">
                    Follow-ups are usually shorter and focus on reviewing progress or care plan updates.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Follow-up Type Options */}
            <div className="space-y-4">
              <Card 
                className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                  followUpType === 'same_nurse' 
                    ? 'ring-2 ring-primary border-primary shadow-md' 
                    : 'border-border'
                }`}
                onClick={() => setFollowUpType('same_nurse')}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-green-50 dark:bg-green-950/30 rounded-full p-3">
                      <User className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-lg">Same Nurse(s)</h3>
                      <p className="text-muted-foreground">Continue with your selected nurses</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Recommended for continuity of care and familiar with your case
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card 
                className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                  followUpType === 'any_nurse' 
                    ? 'ring-2 ring-primary border-primary shadow-md' 
                    : 'border-border'
                }`}
                onClick={() => setFollowUpType('any_nurse')}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-50 dark:bg-blue-950/30 rounded-full p-3">
                      <Heart className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-lg">Any Available Nurse</h3>
                      <p className="text-muted-foreground">Get earliest available appointment</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Good for urgent follow-ups or if original nurse is unavailable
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
              <h2 className="text-xl mb-2">Select Available Nurses</h2>
              <p className="text-muted-foreground">Choose from nurses available for follow-up appointments</p>
            </div>

            {/* Search and Filters */}
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search nurses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Specialty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Specialties</SelectItem>
                    <SelectItem value="cardiac">Cardiac</SelectItem>
                    <SelectItem value="pediatric">Pediatric</SelectItem>
                    <SelectItem value="geriatric">Geriatric</SelectItem>
                    <SelectItem value="oncology">Oncology</SelectItem>
                    <SelectItem value="psychiatric">Psychiatric</SelectItem>
                    <SelectItem value="maternity">Maternity</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="lekki">Lekki</SelectItem>
                    <SelectItem value="victoria">Victoria Island</SelectItem>
                    <SelectItem value="ikeja">Ikeja</SelectItem>
                    <SelectItem value="yaba">Yaba</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={ratingFilter} onValueChange={setRatingFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Rating" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Ratings</SelectItem>
                    <SelectItem value="4.8+">4.8+ Stars</SelectItem>
                    <SelectItem value="4.5+">4.5+ Stars</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Availability" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any Time</SelectItem>
                    <SelectItem value="today">Available Today</SelectItem>
                    <SelectItem value="tomorrow">Available Tomorrow</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Available Nurses List */}
            <div className="space-y-4">
              {filteredNurses.length > 0 ? (
                filteredNurses.map((nurse) => {
                  const isSelected = selectedAvailableNurses.includes(nurse.id);
                  return (
                    <Card 
                      key={nurse.id}
                      className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                        isSelected 
                          ? 'ring-2 ring-primary border-primary shadow-md bg-primary/5' 
                          : 'border-border'
                      }`}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedAvailableNurses(prev => prev.filter(id => id !== nurse.id));
                        } else {
                          setSelectedAvailableNurses(prev => [...prev, nurse.id]);
                        }
                      }}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center space-x-4">
                            <img 
                              src={nurse.image} 
                              alt={nurse.name}
                              className="w-16 h-16 rounded-full object-cover"
                            />
                            <div>
                              <h3 className="font-semibold">{nurse.name}</h3>
                              <p className="text-primary font-medium">{nurse.specialty}</p>
                              <div className="flex items-center gap-3 mt-1">
                                <div className="flex items-center gap-1">
                                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                  <span className="text-sm">{nurse.rating}</span>
                                </div>
                                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                  <MapPin className="h-3 w-3" />
                                  <span>{nurse.location}</span>
                                </div>
                              </div>
                              <p className="text-sm text-muted-foreground mt-1">
                                Next available: {nurse.available}
                              </p>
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
                })
              ) : (
                <Card className="p-8">
                  <div className="text-center space-y-2">
                    <AlertCircle className="h-12 w-12 mx-auto text-muted-foreground" />
                    <h3 className="font-semibold">No nurses found</h3>
                    <p className="text-sm text-muted-foreground">
                      Try adjusting your filters to see more results
                    </p>
                  </div>
                </Card>
              )}
            </div>

            <div className="flex justify-between pt-6 border-t">
              <Button variant="outline" onClick={handleBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <Button 
                onClick={handleNext} 
                disabled={selectedAvailableNurses.length === 0}
                className="flex items-center space-x-2"
              >
                <span>Continue to Scheduling</span>
              </Button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-xl mb-2">Schedule Follow-Up Appointment</h2>
              <p className="text-muted-foreground">Choose a convenient date and time</p>
            </div>

            {/* Recommendation Banner */}
            <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                  <p className="text-green-800 dark:text-green-300">
                    Recommended follow-up interval: 2 weeks (based on nurse's note)
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Calendar */}
              <div>
                <h3 className="mb-4 flex items-center space-x-2">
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
                <Card className="mt-4 bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-orange-900 dark:text-orange-300">Next Available</h4>
                        <p className="text-sm text-orange-700 dark:text-orange-400">Tomorrow at 10:00 AM</p>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="border-orange-300 dark:border-orange-700 text-orange-700 dark:text-orange-400 hover:bg-orange-100 dark:hover:bg-orange-950/30"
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
                <h3 className="mb-4 flex items-center space-x-2">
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
                      <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Please select a date first</p>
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
              <h2 className="text-xl mb-2">Confirmation & Payment</h2>
              <p className="text-muted-foreground">Review your follow-up appointment details</p>
            </div>

            {/* Summary Card */}
            <Card>
              <CardHeader>
                <CardTitle>Appointment Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Nurse(s)</p>
                    <div className="font-medium">
                      {followUpType === 'same_nurse' ? (
                        selectedConsultations.map((consultation, index) => (
                          <div key={consultation.id} className="flex items-center gap-2">
                            <Heart className="h-4 w-4 text-primary" />
                            <span>{consultation.nurseName}</span>
                          </div>
                        ))
                      ) : (
                        selectedAvailableNurses.map((nurseId, index) => {
                          const nurse = availableNurses.find(n => n.id === nurseId);
                          return nurse ? (
                            <div key={nurseId} className="flex items-center gap-2">
                              <Heart className="h-4 w-4 text-primary" />
                              <span>{nurse.name}</span>
                            </div>
                          ) : null;
                        })
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Type</p>
                    <p className="font-medium">Nurse Follow-up Visit</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-medium">{selectedDate?.toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Time</p>
                    <p className="font-medium">{selectedTime}</p>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between items-center">
                  <span className="font-medium">Consultation Fee</span>
                  <span className="text-xl">₦5,000</span>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <Select defaultValue="wallet">
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="wallet">VardMD Wallet (₦25,000 available)</SelectItem>
                    <SelectItem value="card">Debit/Credit Card</SelectItem>
                    <SelectItem value="insurance">Insurance (HMO)</SelectItem>
                  </SelectContent>
                </Select>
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
                <span>Proceed to Intake Form</span>
              </Button>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-xl mb-2">Pre-Visit Intake Form</h2>
              <p className="text-muted-foreground">Help your nurse prepare for your follow-up</p>
            </div>

            {/* Info Banner */}
            <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <p className="text-blue-800 dark:text-blue-300">
                    This form will be shared with your nurse before the consultation to provide better care.
                  </p>
                </div>
              </CardContent>
            </Card>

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
                <Card className="border-dashed border-border">
                  <CardContent className="p-6 text-center">
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-2">Click to upload files or drag and drop</p>
                    <p className="text-sm text-muted-foreground">PDF, JPG, PNG files up to 10MB</p>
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
            <div className="mx-auto w-20 h-20 bg-green-100 dark:bg-green-950/30 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
            </div>
            
            <h2 className="text-2xl text-green-900 dark:text-green-300 mb-2">
              Follow-up Booked Successfully! ✅
            </h2>
            <p className="text-muted-foreground text-lg">
              Your nurse follow-up appointment has been confirmed
            </p>

            {/* Appointment Details */}
            <Card className="max-w-md mx-auto">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Appointment Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Nurse(s):</span>
                    <div className="font-medium text-right">
                      {followUpType === 'same_nurse' ? (
                        selectedConsultations.map((consultation) => (
                          <div key={consultation.id}>
                            {consultation.nurseName}
                          </div>
                        ))
                      ) : (
                        selectedAvailableNurses.map((nurseId) => {
                          const nurse = availableNurses.find(n => n.id === nurseId);
                          return nurse ? (
                            <div key={nurseId}>{nurse.name}</div>
                          ) : null;
                        })
                      )}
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
                    <span className="font-medium">Nurse Follow-up Visit</span>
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
    <div className="space-y-6">
      {renderStep()}

      {/* Confirmation Dialog */}
      <AlertDialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Follow-up Booking</AlertDialogTitle>
            <AlertDialogDescription>
              Are you ready to submit your follow-up appointment booking? Your nurse will receive the intake form and prepare for your consultation.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Review Again</AlertDialogCancel>
            <AlertDialogAction onClick={() => {
              setShowConfirmation(false);
              setCurrentStep(6);
            }}>
              Yes, Book Appointment
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
