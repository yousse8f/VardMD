import { useState } from "react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import {
  ChevronRight,
  Stethoscope,
  UserCheck,
  RotateCcw,
  Sparkles,
  ArrowLeft,
  ClipboardList,
} from "lucide-react";
import { ProviderType } from "./ProviderTypeStep";
import { Provider } from "../BookingFlow";

export type DoctorNurseConsultationType = "general" | "specialist" | "followup";

interface DoctorNurseConsultationStepProps {
  providerType: ProviderType;
  selectedConsultationType: DoctorNurseConsultationType | null;
  selectedSpecialty: string | null;
  onSelectConsultationType: (type: DoctorNurseConsultationType) => void;
  onSelectSpecialty: (specialty: string) => void;
  setProvidersList: Array<any> | null;
  onNext: () => void;
  onBack: () => void;
}

export function DoctorNurseConsultationStep({
  providerType,
  selectedConsultationType,
  selectedSpecialty,
  onSelectConsultationType,
  onSelectSpecialty,
  setProvidersList,
  onBack,
  onNext,
}: DoctorNurseConsultationStepProps) {
  const isNurse = providerType === "nurses";

 


  const consultationTypes = [
    {
      id: "general" as DoctorNurseConsultationType,
      title: "General Consultation",
      description: isNurse
        ? "For routine nursing care, general health checks, and basic medical concerns"
        : "For common health concerns, routine check-ups, and general medical advice",
      icon: Stethoscope,
      color: "bg-blue-50 text-blue-600 border-blue-200",
      hoverColor: "hover:bg-blue-100",
      examples: isNurse
        ? [
            "Vital signs check",
            "Medication assistance",
            "Wound care",
            "Health education",
          ]
        : [
            "General check-up",
            "Cold & flu",
            "Minor ailments",
            "Health screening",
          ],
    },
    {
      id: "specialist" as DoctorNurseConsultationType,
      title: "Specialist Consultation",
      description: isNurse
        ? "For targeted nursing care (Cardiac, Pediatric, Psychiatric, etc.)"
        : "Consult with specialists for specific medical conditions and expert care",
      icon: Sparkles,
      color: "bg-purple-50 text-purple-600 border-purple-200",
      hoverColor: "hover:bg-purple-100",
      examples: isNurse
        ? [
            "Cardiac Care",
            "Pediatric Care",
            "Surgical Care",
            "Psychiatric Care",
          ]
        : ["Cardiology", "Pediatrics", "Orthopedics", "Dermatology"],
    },
    {
      id: "followup" as DoctorNurseConsultationType,
      title: "Follow-up Visit",
      description: isNurse
        ? "For continuity of a past consultation with a specific nurse"
        : "Continue care with your previous provider or review test results",
      icon: RotateCcw,
      color: "bg-green-50 text-green-600 border-green-200",
      hoverColor: "hover:bg-green-100",
      examples: [
        "Review test results",
        "Treatment progress",
        "Medication adjustments",
        "Care plan updates",
      ],
    },
  ];

 const [consultations, setConsultations] = useState<Provider[]>([]);

const handleContinue = async () => {
        onNext?.(); // move to next step

  // const url = `https://api-vardmd.quantumbytesolution.site/api/v1/consultation?consultationType=general`;

  // let token = localStorage.getItem("accessToken");
  // if (!token) {
  //   const authSessionStr = localStorage.getItem("auth-session");
  //   const authSession = authSessionStr ? JSON.parse(authSessionStr) : null;
  //   token = authSession?.accessToken;
  // }

  // if (!token) {
  //   alert("Please login first before continuing.");
  //   return;
  // }

  // try {
  //   const response = await fetch(url, {
  //     headers: { 
  //       "Content-Type": "application/json",
  //       Authorization: `Bearer ${token}`
  //     }
  //   });
  //   const data = await response.json();

  //   if (data.success) {
  //     setConsultations(data.data?.docs || []); // store API response
  //     console.log("Api resonse", data.data?.docs )
  //     onNext?.(); // move to next step
  //   } else {
  //     alert(data.message || "Failed to fetch consultations");
  //   }
  // } catch (error) {
  //   console.error(error);
  //   alert("Something went wrong while fetching consultations.");
  // }
};





  const specialties = [
    "Cardiology",
    "Pediatrics",
    "Orthopedics",
    "Dermatology",
    "Neurology",
    "Gastroenterology",
    "Endocrinology",
    "Oncology",
    "Psychiatry",
    "Ophthalmology",
    "ENT (Ear, Nose, Throat)",
    "Gynecology",
    "Urology",
    "Pulmonology",
    "Rheumatology",
  ];

  // For nurses, we don't need specialty selection at this step
  // For general consultation, we also don't need specialty selection
  const canProceed = isNurse
    ? selectedConsultationType !== null
    : selectedConsultationType &&
      (selectedConsultationType === "general" ||
        selectedConsultationType === "followup" ||
        (selectedConsultationType === "specialist" && selectedSpecialty));

  const providerTitle = providerType === "doctors" ? "Doctor" : "Nurse";

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold mb-2">
          {providerTitle} Consultation Type
        </h2>
        <p className="text-gray-600">
          What type of {providerTitle.toLowerCase()} consultation do you need?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {consultationTypes.map((type) => {
          const Icon = type.icon;
          const isSelected = selectedConsultationType === type.id;

          return (
            <Card
              key={type.id}
              className={`cursor-pointer transition-all duration-200 ${
                type.hoverColor
              } ${
                isSelected
                  ? "ring-2 ring-primary border-primary shadow-md"
                  : "border-gray-200 hover:shadow-md"
              }`}
              onClick={() => onSelectConsultationType(type.id)}
            >
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <div className={`rounded-lg p-3 mx-auto w-fit ${type.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">{type.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      {type.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Examples:
                    </p>
                    <div className="flex flex-wrap gap-1 justify-center">
                      {type.examples.slice(0, 2).map((example, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="text-xs"
                        >
                          {example}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {isSelected && (
                    <div className="flex justify-center pt-2">
                      <div className="bg-primary text-white rounded-full p-1">
                        <ChevronRight className="h-4 w-4" />
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Specialty Selection for Specialist Consultation - Only for Doctors */}
      {selectedConsultationType === "specialist" && !isNurse && (
        <Card className="border-2 border-primary/20 bg-primary/5">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Select Medical Specialty</h3>
                <p className="text-sm text-gray-600">
                  Choose the specialty that best matches your needs
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                {specialties.map((specialty) => (
                  <Button
                    key={specialty}
                    variant={
                      selectedSpecialty === specialty ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => onSelectSpecialty(specialty)}
                    className="text-left justify-start h-auto py-2 px-3"
                  >
                    {specialty}
                  </Button>
                ))}
              </div>

              {selectedSpecialty && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <UserCheck className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-800">
                      Selected: {selectedSpecialty}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* For Nurses, show info message */}
      {selectedConsultationType === "specialist" && isNurse && (
        <Card className="border-2 border-primary/20 bg-primary/5">
          <CardContent className="p-6">
            <div className="text-center space-y-2">
              <Sparkles className="h-12 w-12 mx-auto text-primary" />
              <h3 className="font-semibold">
                Ready to Choose Your Nurse Specialist
              </h3>
              <p className="text-sm text-muted-foreground">
                In the next step, you'll select from various nursing
                specializations including Cardiac, Pediatric, Oncology,
                Geriatric, Surgical, Psychiatric, and Maternity care.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-between pt-6 border-t">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <Button
          onClick={handleContinue}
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
