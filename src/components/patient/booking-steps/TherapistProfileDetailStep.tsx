import { useState } from "react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Progress } from "../../ui/progress";
import { 
  ArrowLeft,
  Star,
  CheckCircle,
  MapPin,
  Briefcase,
  Award,
  Clock,
  Languages,
  MessageSquare,
  Calendar,
  Home,
  Heart
} from "lucide-react";
import { Therapist } from "./TherapistDirectoryStep";

interface TherapistProfileDetailStepProps {
  therapist: Therapist;
  onBack: () => void;
  onBookNow: () => void;
}

export function TherapistProfileDetailStep({ 
  therapist,
  onBack,
  onBookNow
}: TherapistProfileDetailStepProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const getAvailabilityBadge = (availability: Therapist['availability']) => {
    const badges = {
      'available_now': { label: 'Available Now', color: 'bg-green-100 text-green-700 border-green-200' },
      'available_today': { label: 'Available Today', color: 'bg-blue-100 text-blue-700 border-blue-200' },
      'available_this_week': { label: 'This Week', color: 'bg-orange-100 text-orange-700 border-orange-200' },
      'limited': { label: 'Limited', color: 'bg-gray-100 text-gray-700 border-gray-200' }
    };
    return badges[availability];
  };

  const availabilityBadge = getAvailabilityBadge(therapist.availability);

  // Mock reviews data
  const reviews = [
    {
      id: '1',
      patientName: 'Adaeze Nwosu',
      rating: 5,
      date: 'September 30, 2025',
      comment: 'Amazing therapist! Very skilled and professional. My back pain improved significantly after just a few sessions.'
    },
    {
      id: '2',
      patientName: 'Tunde Bakare',
      rating: 5,
      date: 'September 27, 2025',
      comment: 'Excellent acupuncture treatment. Very knowledgeable and caring. Highly recommend for chronic pain management.'
    },
    {
      id: '3',
      patientName: 'Fatima Abubakar',
      rating: 5,
      date: 'September 22, 2025',
      comment: 'Best massage therapist I\'ve found in Lagos! Very thorough and takes time to understand your needs.'
    },
    {
      id: '4',
      patientName: 'Chidi Okonkwo',
      rating: 4,
      date: 'September 18, 2025',
      comment: 'Great service and very professional. The home visit option was very convenient. Will book again!'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Directory
        </Button>
      </div>

      {/* Profile Header Card */}
      <Card>
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar and Basic Info */}
            <div className="flex flex-col items-center md:items-start gap-4">
              <Avatar className="h-32 w-32">
                <AvatarImage src={therapist.profilePhoto} alt={therapist.name} />
                <AvatarFallback className="text-2xl">
                  {therapist.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-2">
                {therapist.verified && (
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Verified Therapist
                  </Badge>
                )}
                {therapist.homeVisit && (
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <Home className="h-3 w-3 mr-1" />
                    Offers Home Visit
                  </Badge>
                )}
              </div>
            </div>

            {/* Details */}
            <div className="flex-1 space-y-4">
              <div>
                <h2 className="text-2xl mb-2">{therapist.name}</h2>
                <div className="flex flex-wrap gap-2 mb-3">
                  {therapist.specialization.map((spec, index) => (
                    <Badge key={index} variant="secondary">
                      {spec}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Briefcase className="h-4 w-4" />
                  <span>{therapist.experience} years of experience</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{therapist.rating} ({therapist.reviewCount} reviews)</span>
                </div>
                <div className="flex items-start space-x-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>{therapist.location.clinic}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Languages className="h-4 w-4" />
                  <span>{therapist.languages.join(', ')}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <span className={`px-3 py-1.5 rounded-md text-sm border ${availabilityBadge.color}`}>
                    {availabilityBadge.label}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="rates">Services & Rates</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-6">
              {/* About */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  About
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {therapist.bio}
                </p>
              </div>

              {/* Services Offered */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center">
                  <Heart className="h-4 w-4 mr-2" />
                  Services Offered
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {therapist.services.map((service, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-sm">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center">
                  <Award className="h-4 w-4 mr-2" />
                  Professional Certifications
                </h3>
                <div className="space-y-2">
                  {therapist.certifications.map((cert, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                      <Award className="h-4 w-4 text-primary mt-0.5" />
                      <span className="text-sm">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Services & Rates Tab */}
        <TabsContent value="rates" className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-6">
              {/* Session Rates */}
              <div>
                <h3 className="font-semibold mb-4 flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Session Rates
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {therapist.sessionRates.thirtyMin && (
                    <div className="p-4 border rounded-lg text-center">
                      <p className="text-sm text-muted-foreground mb-1">30 Minutes</p>
                      <p className="text-2xl font-semibold">₦{therapist.sessionRates.thirtyMin.toLocaleString()}</p>
                    </div>
                  )}
                  <div className="p-4 border rounded-lg text-center">
                    <p className="text-sm text-muted-foreground mb-1">60 Minutes</p>
                    <p className="text-2xl font-semibold">₦{therapist.sessionRates.sixtyMin.toLocaleString()}</p>
                  </div>
                  <div className="p-4 border rounded-lg text-center">
                    <p className="text-sm text-muted-foreground mb-1">90 Minutes</p>
                    <p className="text-2xl font-semibold">₦{therapist.sessionRates.ninetyMin.toLocaleString()}</p>
                  </div>
                  {therapist.sessionRates.twoHours && (
                    <div className="p-4 border rounded-lg text-center">
                      <p className="text-sm text-muted-foreground mb-1">120 Minutes</p>
                      <p className="text-2xl font-semibold">₦{therapist.sessionRates.twoHours.toLocaleString()}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Service Options */}
              <div>
                <h3 className="font-semibold mb-4">Service Options</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                    <MapPin className="h-5 w-5 text-primary mb-2" />
                    <h4 className="font-medium mb-1">In-Clinic Sessions</h4>
                    <p className="text-sm text-muted-foreground">
                      Professional environment with full equipment access
                    </p>
                  </div>
                  {therapist.homeVisit && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <Home className="h-5 w-5 text-green-700 mb-2" />
                      <h4 className="font-medium mb-1">Home Visit Available</h4>
                      <p className="text-sm text-muted-foreground">
                        Convenient therapy sessions at your location
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Experience Summary */}
              <div>
                <h3 className="font-semibold mb-4">Professional Experience</h3>
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{therapist.experience} Years in Practice</span>
                    <Badge variant="outline">{therapist.reviewCount}+ Sessions</Badge>
                  </div>
                  <Progress value={(therapist.experience / 15) * 100} className="h-2" />
                  <p className="text-sm text-muted-foreground mt-2">
                    Extensive experience in therapeutic care and patient wellness
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reviews Tab */}
        <TabsContent value="reviews" className="space-y-6">
          <Card>
            <CardContent className="p-6">
              {/* Overall Rating */}
              <div className="flex items-center justify-between pb-6 border-b">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-4xl font-semibold">{therapist.rating}</span>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-5 w-5 ${
                            star <= Math.round(therapist.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Based on {therapist.reviewCount} reviews
                  </p>
                </div>
                <Button variant="outline">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Write a Review
                </Button>
              </div>

              {/* Individual Reviews */}
              <div className="space-y-4 mt-6">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b last:border-0 pb-4 last:pb-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium">{review.patientName}</p>
                        <p className="text-sm text-muted-foreground">{review.date}</p>
                      </div>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.comment}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <Button
              variant="outline"
              className="flex-1"
              onClick={onBack}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Directory
            </Button>
            <Button
              className="flex-1"
              size="lg"
              onClick={onBookNow}
            >
              <Calendar className="h-4 w-4 mr-2" />
              Book Session - From ₦{therapist.sessionRates.sixtyMin.toLocaleString()}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
