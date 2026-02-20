import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { ArrowLeft, Heart, Baby, Activity, Users, Scissors, Brain, BabyIcon } from "lucide-react";

export type NurseSpecialty = 
  | 'cardiac'
  | 'pediatric' 
  | 'oncology'
  | 'geriatric'
  | 'surgical'
  | 'psychiatric'
  | 'maternity';

interface NurseSpecialistCategoryStepProps {
  selectedSpecialty: NurseSpecialty | null;
  onSelectSpecialty: (specialty: NurseSpecialty) => void;
  onNext: () => void;
  onBack: () => void;
}

export function NurseSpecialistCategoryStep({
  selectedSpecialty,
  onSelectSpecialty,
  onNext,
  onBack
}: NurseSpecialistCategoryStepProps) {
  
  const specialties = [
    {
      id: 'cardiac' as NurseSpecialty,
      title: 'Cardiac Nurse Specialist',
      icon: Heart,
      description: 'Expert care for heart conditions, blood pressure management, and cardiovascular health',
      color: 'bg-red-50 text-red-600 border-red-200',
      hoverColor: 'hover:bg-red-100',
      tags: ['Heart Health', 'Hypertension', 'ECG Monitoring']
    },
    {
      id: 'pediatric' as NurseSpecialty,
      title: 'Pediatric Nurse Specialist',
      icon: Baby,
      description: 'Specialized care for infants, children, and adolescents',
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      hoverColor: 'hover:bg-blue-100',
      tags: ['Child Care', 'Vaccinations', 'Growth Monitoring']
    },
    {
      id: 'oncology' as NurseSpecialty,
      title: 'Oncology Nurse Specialist',
      icon: Activity,
      description: 'Compassionate care for cancer patients and treatment support',
      color: 'bg-purple-50 text-purple-600 border-purple-200',
      hoverColor: 'hover:bg-purple-100',
      tags: ['Cancer Care', 'Chemotherapy', 'Pain Management']
    },
    {
      id: 'geriatric' as NurseSpecialty,
      title: 'Geriatric Nurse Specialist',
      icon: Users,
      description: 'Dedicated care for elderly patients and age-related health issues',
      color: 'bg-amber-50 text-amber-600 border-amber-200',
      hoverColor: 'hover:bg-amber-100',
      tags: ['Elder Care', 'Chronic Disease', 'Mobility Support']
    },
    {
      id: 'surgical' as NurseSpecialty,
      title: 'Surgical Nurse Specialist',
      icon: Scissors,
      description: 'Pre and post-operative care, wound management, and surgical support',
      color: 'bg-green-50 text-green-600 border-green-200',
      hoverColor: 'hover:bg-green-100',
      tags: ['Post-Op Care', 'Wound Care', 'Recovery Support']
    },
    {
      id: 'psychiatric' as NurseSpecialty,
      title: 'Psychiatric Nurse Specialist',
      icon: Brain,
      description: 'Mental health support and psychiatric care',
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
      hoverColor: 'hover:bg-indigo-100',
      tags: ['Mental Health', 'Crisis Support', 'Therapy']
    },
    {
      id: 'maternity' as NurseSpecialty,
      title: 'Maternity & Midwife Nurse',
      icon: BabyIcon,
      description: 'Prenatal, delivery, and postnatal care for mothers and newborns',
      color: 'bg-pink-50 text-pink-600 border-pink-200',
      hoverColor: 'hover:bg-pink-100',
      tags: ['Pregnancy Care', 'Delivery Support', 'Newborn Care']
    }
  ];

  const handleContinue = () => {
    if (selectedSpecialty) {
      onNext();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
      </div>

      <div className="text-center mb-8">
        <h2 className="text-2xl mb-2">Select Nurse Specialist Category</h2>
        <p className="text-muted-foreground">
          Choose the nursing specialization that matches your healthcare needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {specialties.map((specialty) => {
          const Icon = specialty.icon;
          const isSelected = selectedSpecialty === specialty.id;
          
          return (
            <Card 
              key={specialty.id}
              className={`cursor-pointer transition-all duration-200 ${specialty.hoverColor} ${
                isSelected 
                  ? 'ring-2 ring-primary border-primary shadow-lg' 
                  : 'border-border hover:shadow-md'
              }`}
              onClick={() => onSelectSpecialty(specialty.id)}
            >
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className={`rounded-lg p-3 w-fit ${specialty.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">{specialty.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {specialty.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {specialty.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {isSelected && (
                    <Button 
                      className="w-full mt-2" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleContinue();
                      }}
                    >
                      View Nurses
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {selectedSpecialty && (
        <div className="flex justify-center pt-6">
          <Button size="lg" onClick={handleContinue}>
            Continue to Nurse Selection
          </Button>
        </div>
      )}
    </div>
  );
}
