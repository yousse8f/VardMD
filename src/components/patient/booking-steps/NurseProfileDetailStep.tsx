import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Video, 
  Home, 
  Building2,
  CheckCircle2,
  Award,
  Languages,
  GraduationCap,
  Calendar,
  Clock,
  DollarSign
} from "lucide-react";

interface NurseProfile {
  id: string;
  name: string;
  specialtyTitle: string;
  experience: number;
  fee: number;
  rating: number;
  reviewCount: number;
  location: {
    state: string;
    city: string;
    area: string;
  };
  image: string;
  verified: boolean;
  consultationModes: Array<'video' | 'home' | 'clinic'>;
  languages: string[];
  qualifications: string[];
  bio: string;
  sessionDuration: string;
  reviews: Array<{
    id: string;
    patientName: string;
    rating: number;
    comment: string;
    date: string;
  }>;
}

interface NurseProfileDetailStepProps {
  nurse: NurseProfile;
  onCheckAvailability: () => void;
  onBack: () => void;
}

export function NurseProfileDetailStep({
  nurse,
  onCheckAvailability,
  onBack
}: NurseProfileDetailStepProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const getModeIcon = (mode: 'video' | 'home' | 'clinic') => {
    switch (mode) {
      case 'video':
        return { icon: Video, label: 'Video Consultation' };
      case 'home':
        return { icon: Home, label: 'Home Visit' };
      case 'clinic':
        return { icon: Building2, label: 'In-Clinic Visit' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Nurses
        </Button>
      </div>

      {/* Profile Header Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="relative flex-shrink-0">
              <img 
                src={nurse.image} 
                alt={nurse.name}
                className="w-32 h-32 rounded-lg object-cover"
              />
              {nurse.verified && (
                <div className="absolute -top-2 -right-2 bg-blue-600 rounded-full p-2">
                  <CheckCircle2 className="h-5 w-5 text-white" />
                </div>
              )}
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h2 className="text-2xl mb-1">{nurse.name}</h2>
                    <p className="text-muted-foreground">{nurse.specialtyTitle}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-xl">{nurse.rating}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {nurse.reviewCount} reviews
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="gap-1">
                    <Award className="h-3 w-3" />
                    {nurse.experience}+ years experience
                  </Badge>
                  {nurse.verified && (
                    <Badge className="bg-blue-100 text-blue-700 border-blue-300">
                      Verified Professional
                    </Badge>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
                <div className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Location</p>
                    <p className="text-sm text-muted-foreground">
                      {nurse.location.area}, {nurse.location.city}, {nurse.location.state}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <DollarSign className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Consultation Fee</p>
                    <p className="text-sm text-muted-foreground">
                      ₦{nurse.fee.toLocaleString()} per session
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Session Duration</p>
                    <p className="text-sm text-muted-foreground">
                      {nurse.sessionDuration}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Languages className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Languages</p>
                    <p className="text-sm text-muted-foreground">
                      {nurse.languages.join(', ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Information Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="qualifications">Qualifications</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {nurse.bio}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Consultation Modes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {nurse.consultationModes.map((mode) => {
                  const { icon: Icon, label } = getModeIcon(mode);
                  return (
                    <div 
                      key={mode}
                      className="flex items-center gap-3 p-4 border rounded-lg bg-muted/30"
                    >
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="font-medium">{label}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="qualifications">
          <Card>
            <CardHeader>
              <CardTitle>Professional Qualifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {nurse.qualifications.map((qual, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-3 border rounded-lg"
                  >
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <GraduationCap className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-medium">{qual}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="space-y-4">
          {nurse.reviews.map((review) => (
            <Card key={review.id}>
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{review.patientName}</p>
                      <p className="text-sm text-muted-foreground">{review.date}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating 
                              ? 'fill-yellow-400 text-yellow-400' 
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground">{review.comment}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Bottom Action Bar */}
      <div className="sticky bottom-0 bg-background border-t pt-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Consultation Fee</p>
            <p className="text-2xl">₦{nurse.fee.toLocaleString()}</p>
          </div>
          <Button size="lg" onClick={onCheckAvailability} className="gap-2">
            <Calendar className="h-5 w-5" />
            Check Availability
          </Button>
        </div>
      </div>
    </div>
  );
}
