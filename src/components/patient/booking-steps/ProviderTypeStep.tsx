import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import {
  ChevronRight,
  Stethoscope,
  Heart,
  Pill,
  Hand,
  UserCheck,
} from "lucide-react";

export type ProviderType =
  | "doctors"
  | "nurses"
  | "pharmacists"
  | "massage_acupuncture"
  | "caregivers";

interface ProviderTypeStepProps {
  selectedProviderType: ProviderType | null;
  onSelect: (type: ProviderType) => void;
  onNext: () => void;
}

export function ProviderTypeStep({
  selectedProviderType,
  onSelect,
  onNext,
}: ProviderTypeStepProps) {
  const providerTypes = [
    {
      id: "doctors" as ProviderType,
      title: "Doctors",
      description:
        "Medical diagnosis, treatment planning, prescriptions, and general healthcare",
      icon: Stethoscope,
      color: "bg-blue-50 text-blue-600 border-blue-200",
      hoverColor: "hover:bg-blue-100",
      features: [
        "Medical diagnosis",
        "Treatment plans",
        "Prescriptions",
        "Health assessments",
      ],
    },
    {
      id: "nurses" as ProviderType,
      title: "Nurses",
      description:
        "Patient monitoring, care coordination, health education, and preventive care",
      icon: Heart,
      color: "bg-green-50 text-green-600 border-green-200",
      hoverColor: "hover:bg-green-100",
      features: [
        "Health monitoring",
        "Care coordination",
        "Patient education",
        "Preventive care",
      ],
    },
    {
      id: "pharmacists" as ProviderType,
      title: "Pharmacists",
      description:
        "Medication review, drug interactions, refills, and pharmacy consultations",
      icon: Pill,
      color: "bg-purple-50 text-purple-600 border-purple-200",
      hoverColor: "hover:bg-purple-100",
      features: [
        "Medication review",
        "Drug interactions",
        "Prescription refills",
        "Medication counseling",
      ],
    },
    {
      id: "massage_acupuncture" as ProviderType,
      title: "Medical Massage / Acupuncture",
      description:
        "Physical therapy, pain management, rehabilitation, and traditional medicine",
      icon: Hand,
      color: "bg-orange-50 text-orange-600 border-orange-200",
      hoverColor: "hover:bg-orange-100",
      features: [
        "Pain management",
        "Physical therapy",
        "Acupuncture",
        "Rehabilitation",
      ],
    },
    {
      id: "caregivers" as ProviderType,
      title: "Caregivers",
      description:
        "Home care assistance, daily support, monitoring, and long-term care",
      icon: UserCheck,
      color: "bg-teal-50 text-teal-600 border-teal-200",
      hoverColor: "hover:bg-teal-100",
      features: [
        "Home care",
        "Daily assistance",
        "Health monitoring",
        "Long-term support",
      ],
    },
  ];

  const canProceed = selectedProviderType !== null;

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold mb-2">
          Choose Your Healthcare Provider
        </h2>
        <p className="text-gray-600">
          Select the type of healthcare professional you'd like to consult with
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {providerTypes.map((type) => {
          const Icon = type.icon;
          const isSelected = selectedProviderType === type.id;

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
              onClick={ () => {
                console.log("🩺 Selected provider type:", type.id);
                onSelect(type.id);
              }}
            >
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <div className={`rounded-lg p-3 mx-auto w-fit ${type.color}`}>
                    <Icon className="h-8 w-8" />
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">{type.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {type.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Services include:
                    </p>
                    <div className="space-y-1">
                      {type.features.slice(0, 2).map((feature, index) => (
                        <p key={index} className="text-xs text-gray-600">
                          • {feature}
                        </p>
                      ))}
                      {type.features.length > 2 && (
                        <p className="text-xs text-gray-500">
                          +{type.features.length - 2} more services
                        </p>
                      )}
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
