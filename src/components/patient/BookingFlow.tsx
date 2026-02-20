import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";
import { ArrowLeft, ArrowRight } from "lucide-react";

// Import all the new steps
import {
  ProviderTypeStep,
  ProviderType,
} from "./booking-steps/ProviderTypeStep";
import {
  DoctorNurseConsultationStep,
  DoctorNurseConsultationType,
} from "./booking-steps/DoctorNurseConsultationStep";
import {
  PharmacistConsultationStep,
  PharmacistConsultationType,
} from "./booking-steps/PharmacistConsultationStep";
import {
  PharmacistDirectoryStep,
  Pharmacist,
} from "./booking-steps/PharmacistDirectoryStep";
import { PharmacistProfileDetailStep } from "./booking-steps/PharmacistProfileDetailStep";
import {
  MassageAcupunctureStep,
  MassageAcupunctureType,
} from "./booking-steps/MassageAcupunctureStep";
import {
  TherapistDirectoryStep,
  Therapist,
} from "./booking-steps/TherapistDirectoryStep";
import { TherapistProfileDetailStep } from "./booking-steps/TherapistProfileDetailStep";
import {
  CaregiverSelectionStep,
  CaregiverType,
} from "./booking-steps/CaregiverSelectionStep";
import {
  CaregiverDirectoryStep,
  Caregiver,
} from "./booking-steps/CaregiverDirectoryStep";
import { CaregiverProfileDetailStep } from "./booking-steps/CaregiverProfileDetailStep";
import {
  NurseSpecialistCategoryStep,
  NurseSpecialty,
} from "./booking-steps/NurseSpecialistCategoryStep";
import { NurseDirectoryStep } from "./booking-steps/NurseDirectoryStep";
import { NurseProfileDetailStep } from "./booking-steps/NurseProfileDetailStep";
import { NurseFollowUpFlow } from "./booking-steps/NurseFollowUpFlow";
import { GeneralNurseDirectoryStep } from "./booking-steps/GeneralNurseDirectoryStep";
import { ProviderSelectionStep } from "./booking-steps/ProviderSelectionStep";
import { SchedulingStep } from "./booking-steps/SchedulingStep";
import { ConsultationModeStep } from "./booking-steps/ConsultationModeStep";
import { ConfirmationStep } from "./booking-steps/ConfirmationStep";
import { SuccessStep } from "./booking-steps/SuccessStep";
import { FollowUpFlow } from "./booking-steps/FollowUpFlow";

interface BookingFlowProps {
  onBack: () => void;
  onComplete: (data: any) => void;
  onMessage?: (consultation: any) => void; // <-- MUST MATCH PARENT TYPE
}

export type ConsultationType =
  | "general"
  | "specialist"
  | "followup"
  | "emergency";
export type ConsultationMode = "video" | "audio" | "inperson";

export interface Provider {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  availability: string;
  fee: number;
  image: string;
  languages: string[];
  experience: number;
}

export interface BookingData {
  // Provider type selection
  providerType: ProviderType | null;

  // Consultation type based on provider
  doctorNurseConsultationType: DoctorNurseConsultationType | null;
  pharmacistConsultationType: PharmacistConsultationType | null;
  massageAcupunctureType: MassageAcupunctureType | null;
  caregiverType: CaregiverType | null;

  // Nurse-specific fields
  nurseSpecialty: NurseSpecialty | null;
  selectedNurse: any | null;

  // Caregiver-specific fields
  selectedCaregiver: Caregiver | null;
  viewingCaregiverProfile: boolean;

  // Pharmacist-specific fields
  selectedPharmacist: Pharmacist | null;
  viewingPharmacistProfile: boolean;

  // Therapist-specific fields
  selectedTherapist: Therapist | null;
  viewingTherapistProfile: boolean;

  // Other booking details
  selectedProvider: Provider | null;
  selectedDate: string | null;
  selectedTime: string | null;
  consultationMode: ConsultationMode | null;
  selectedSpecialty?: string;

  pastConsultation?: {
    id: string;
    doctorName: string;
    specialty: string;
    date: string;
    diagnosis: string;
    status: "completed" | "ongoing";
  };
}

export function BookingFlow({ onBack,onComplete, onMessage }: BookingFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    providerType: null,
    doctorNurseConsultationType: null,
    pharmacistConsultationType: null,
    massageAcupunctureType: null,
    caregiverType: null,
    nurseSpecialty: null,
    selectedNurse: null,
    selectedCaregiver: null,
    viewingCaregiverProfile: false,
    selectedPharmacist: null,
    viewingPharmacistProfile: false,
    selectedTherapist: null,
    viewingTherapistProfile: false,
    selectedProvider: null,
    selectedDate: null,
    selectedTime: null,
    consultationMode: null,
  });
  const [providersList, setProvidersList] = useState([]);

  const getTotalSteps = () => {
    // For nurse specialist consultations, we have extra steps
    if (
      bookingData.providerType === "nurses" &&
      bookingData.doctorNurseConsultationType === "specialist"
    ) {
      // Provider Type (1) + Consultation Type (2) + Specialty Category (3) +
      // Nurse Directory (4) + Profile Detail (5) + Scheduling (6) + Mode (7) + Confirmation (8) + Success (9)
      return 9;
    }
    // Provider Type (1) + Consultation Type (2) + Provider Selection (3) + Scheduling (4) + Mode (5) + Confirmation (6) + Success (7)
    return 7;
  };

  const totalSteps = getTotalSteps();
  const progress = (currentStep / totalSteps) * 100;

  const getStepTitle = () => {
    if (
      bookingData.providerType === "nurses" &&
      bookingData.doctorNurseConsultationType === "specialist"
    ) {
      switch (currentStep) {
        case 1:
          return "Choose Provider Type";
        case 2:
          return "Select Consultation Type";
        case 3:
          return "Choose Nurse Specialty";
        case 4:
          return "Browse Nurses";
        case 5:
          return "Nurse Profile";
        case 6:
          return "Pick Date & Time";
        case 7:
          return "Choose Mode";
        case 8:
          return "Confirm Booking";
        case 9:
          return "Booking Confirmed";
        default:
          return "Book Consultation";
      }
    }

    switch (currentStep) {
      case 1:
        return "Choose Provider Type";
      case 2:
        return "Select Consultation Type";
      case 3:
        return "Choose Provider";
      case 4:
        return "Pick Date & Time";
      case 5:
        return "Choose Mode";
      case 6:
        return "Confirm Booking";
      case 7:
        return "Booking Confirmed";
      default:
        return "Book Consultation";
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateBookingData = (updates: Partial<BookingData>) => {
    setBookingData((prev) => ({ ...prev, ...updates }));
  };

  const handleFollowUpComplete = (followUpData: Partial<BookingData>) => {
    setBookingData((prev) => ({ ...prev, ...followUpData }));
    setCurrentStep(7); // Go to success step
  };

  // If follow-up consultation is selected, show the appropriate follow-up flow
  if (bookingData.doctorNurseConsultationType === "followup") {
    const isNurseFollowUp = bookingData.providerType === "nurses";

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {isNurseFollowUp ? (
            <NurseFollowUpFlow
              onBack={onBack}
              onComplete={handleFollowUpComplete}
              onGoToConsultations={onBack}
            />
          ) : (
            <FollowUpFlow
              onBack={onBack}
              onComplete={handleFollowUpComplete}
              onGoToConsultations={onBack}
            />
          )}
        </div>
      </div>
    );
  }

  const renderStep = () => {
    // Handle nurse specialist flow differently
    const isNurseSpecialistFlow =
      bookingData.providerType === "nurses" &&
      bookingData.doctorNurseConsultationType === "specialist";

    switch (currentStep) {
      case 1:
        return (
          <ProviderTypeStep
            selectedProviderType={bookingData.providerType}
            onSelect={(type: ProviderType) =>
              updateBookingData({ providerType: type })
            }
            onNext={handleNext}
          />
        );
      case 2:
        // Render different consultation type steps based on provider type
        if (
          bookingData.providerType === "doctors" ||
          bookingData.providerType === "nurses"
        ) {
          return (
            <DoctorNurseConsultationStep
              providerType={bookingData.providerType}
              selectedConsultationType={bookingData.doctorNurseConsultationType}
              selectedSpecialty={bookingData.selectedSpecialty || null}
              onSelectConsultationType={(type: DoctorNurseConsultationType) =>
                updateBookingData({ doctorNurseConsultationType: type })
              }
              onSelectSpecialty={(specialty: string) =>
                updateBookingData({ selectedSpecialty: specialty })
              }
              setProvidersList={setProvidersList}
              onNext={handleNext}
              onBack={handleBack}
            />
          );
        } else if (bookingData.providerType === "pharmacists") {
          return (
            <PharmacistConsultationStep
              selectedConsultationType={bookingData.pharmacistConsultationType}
              onSelectConsultationType={(type: PharmacistConsultationType) =>
                updateBookingData({ pharmacistConsultationType: type })
              }
              onNext={handleNext}
              onBack={handleBack}
            />
          );
        } else if (bookingData.providerType === "massage_acupuncture") {
          return (
            <MassageAcupunctureStep
              selectedTherapyType={bookingData.massageAcupunctureType}
              onSelectTherapyType={(type: MassageAcupunctureType) =>
                updateBookingData({ massageAcupunctureType: type })
              }
              onNext={handleNext}
              onBack={handleBack}
            />
          );
        } else if (bookingData.providerType === "caregivers") {
          return (
            <CaregiverSelectionStep
              selectedCaregiverType={bookingData.caregiverType}
              onSelectCaregiverType={(type: CaregiverType) =>
                updateBookingData({ caregiverType: type })
              }
              onNext={handleNext}
              onBack={handleBack}
            />
          );
        }
        return null;
      case 3:
        // If nurse specialist, show specialty category selection
        if (isNurseSpecialistFlow) {
          return (
            <NurseSpecialistCategoryStep
              selectedSpecialty={bookingData.nurseSpecialty}
              onSelectSpecialty={(specialty: NurseSpecialty) =>
                updateBookingData({ nurseSpecialty: specialty })
              }
              onNext={handleNext}
              onBack={handleBack}
            />
          );
        }
        // If nurse general consultation, show general nurse directory
        if (
          bookingData.providerType === "nurses" &&
          bookingData.doctorNurseConsultationType === "general"
        ) {
          return (
            <GeneralNurseDirectoryStep
              onSelectNurse={(nurse) => {
                updateBookingData({ selectedNurse: nurse });
                handleNext();
              }}
              onBack={handleBack}
            />
          );
        }
        // If pharmacist flow, show pharmacist directory or profile
        if (
          bookingData.providerType === "pharmacists" &&
          bookingData.pharmacistConsultationType
        ) {
          if (
            bookingData.viewingPharmacistProfile &&
            bookingData.selectedPharmacist
          ) {
            return (
              <PharmacistProfileDetailStep
                pharmacist={bookingData.selectedPharmacist}
                onBack={() =>
                  updateBookingData({
                    viewingPharmacistProfile: false,
                    selectedPharmacist: null,
                  })
                }
                onBookNow={handleNext}
              />
            );
          }
          return (
            <PharmacistDirectoryStep
              onSelectPharmacist={(pharmacist) => {
                updateBookingData({
                  selectedPharmacist: pharmacist,
                  viewingPharmacistProfile: true,
                });
              }}
              onBack={handleBack}
            />
          );
        }
        // If massage/acupuncture flow, show therapist directory or profile
        if (
          bookingData.providerType === "massage_acupuncture" &&
          bookingData.massageAcupunctureType
        ) {
          if (
            bookingData.viewingTherapistProfile &&
            bookingData.selectedTherapist
          ) {
            return (
              <TherapistProfileDetailStep
                therapist={bookingData.selectedTherapist}
                onBack={() =>
                  updateBookingData({
                    viewingTherapistProfile: false,
                    selectedTherapist: null,
                  })
                }
                onBookNow={handleNext}
              />
            );
          }
          return (
            <TherapistDirectoryStep
              onSelectTherapist={(therapist) => {
                updateBookingData({
                  selectedTherapist: therapist,
                  viewingTherapistProfile: true,
                });
              }}
              onBack={handleBack}
            />
          );
        }
        // If caregiver flow, show caregiver directory or profile
        if (
          bookingData.providerType === "caregivers" &&
          bookingData.caregiverType
        ) {
          if (
            bookingData.viewingCaregiverProfile &&
            bookingData.selectedCaregiver
          ) {
            return (
              <CaregiverProfileDetailStep
                caregiver={bookingData.selectedCaregiver}
                onBack={() =>
                  updateBookingData({
                    viewingCaregiverProfile: false,
                    selectedCaregiver: null,
                  })
                }
                onBookNow={handleNext}
              />
            );
          }
          return (
            <CaregiverDirectoryStep
              selectedCaregiverType={bookingData.caregiverType}
              onSelectCaregiver={(caregiver) => {
                updateBookingData({
                  selectedCaregiver: caregiver,
                  viewingCaregiverProfile: true,
                });
              }}
              onBack={handleBack}
            />
          );
        }
        return (
          <ProviderSelectionStep
            bookingData={bookingData}
            updateBookingData={updateBookingData}
            onNext={handleNext}
          />
        );
      case 4:
        // If nurse specialist flow, show nurse directory
        if (isNurseSpecialistFlow && bookingData.nurseSpecialty) {
          const specialtyTitles = {
            cardiac: "Cardiac Nurse Specialist",
            pediatric: "Pediatric Nurse Specialist",
            oncology: "Oncology Nurse Specialist",
            geriatric: "Geriatric Nurse Specialist",
            surgical: "Surgical Nurse Specialist",
            psychiatric: "Psychiatric Nurse Specialist",
            maternity: "Maternity & Midwife Nurse",
          };

          return (
            <NurseDirectoryStep
              specialty={bookingData.nurseSpecialty}
              specialtyTitle={specialtyTitles[bookingData.nurseSpecialty]}
              onSelectNurse={(nurse) => {
                updateBookingData({ selectedNurse: nurse });
                handleNext();
              }}
              onBack={handleBack}
            />
          );
        }
        return (
          <SchedulingStep
            bookingData={bookingData}
            updateBookingData={updateBookingData}
            onNext={handleNext}
          />
        );
      case 5:
        // If nurse specialist flow, show nurse profile details
        if (isNurseSpecialistFlow && bookingData.selectedNurse) {
          const nurseWithBio = {
            ...bookingData.selectedNurse,
            bio: `With over ${
              bookingData.selectedNurse.experience
            } years of experience in ${bookingData.selectedNurse.specialtyTitle.toLowerCase()}, I am dedicated to providing compassionate, evidence-based care to all my patients. I believe in a holistic approach to healthcare and work closely with patients to achieve their health goals.`,
            sessionDuration: "45-60 minutes",
            reviews: [
              {
                id: "1",
                patientName: "Aisha Mohammed",
                rating: 5,
                comment:
                  "Excellent care and very professional. Made me feel comfortable throughout my treatment.",
                date: "September 20, 2025",
              },
              {
                id: "2",
                patientName: "Chukwudi Obi",
                rating: 5,
                comment:
                  "Very knowledgeable and took time to explain everything in detail. Highly recommended!",
                date: "September 15, 2025",
              },
              {
                id: "3",
                patientName: "Grace Adebayo",
                rating: 4,
                comment:
                  "Great experience. Very caring and attentive to my needs.",
                date: "September 10, 2025",
              },
            ],
          };

          return (
            <NurseProfileDetailStep
              nurse={nurseWithBio}
              onCheckAvailability={handleNext}
              onBack={handleBack}
            />
          );
        }
        return (
          <ConsultationModeStep
            bookingData={bookingData}
            updateBookingData={updateBookingData}
            onNext={handleNext}
          />
        );
      case 6:
        // If nurse specialist flow, show scheduling
        if (isNurseSpecialistFlow) {
          return (
            <SchedulingStep
              bookingData={bookingData}
              updateBookingData={updateBookingData}
              onNext={handleNext}
            />
          );
        }
        return (
          <ConfirmationStep bookingData={bookingData} onNext={handleNext} />
        );
      case 7:
        // If nurse specialist flow, show consultation mode
        if (isNurseSpecialistFlow) {
          return (
            <ConsultationModeStep
              bookingData={bookingData}
              updateBookingData={updateBookingData}
              onNext={handleNext}
              
            />
          );
        }
        return (
          <SuccessStep
            bookingData={bookingData}
            onBackToHome={onBack}
            onMessage={onMessage} // <-- MUST PASS DOWN
          />
        );
      case 8:
        // Nurse specialist flow: confirmation
        if (isNurseSpecialistFlow) {
          return (
            <ConfirmationStep bookingData={bookingData} onNext={handleNext} />
          );
        }
        return null;
      case 9:
        // Nurse specialist flow: success
        if (isNurseSpecialistFlow) {
          return (
            <SuccessStep
              bookingData={bookingData}
              onBackToHome={onBack}
              onMessage={onMessage}
            />
          );
        }
        return null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={currentStep === 1 ? onBack : handleBack}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-semibold">Book a Consultation</h1>
              <p className="text-gray-600">{getStepTitle()}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>
                Step {currentStep} of {totalSteps}
              </span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        {/* Step Content */}
        <Card>
          <CardContent className="p-6">{renderStep()}</CardContent>
        </Card>
      </div>
    </div>
  );
}
