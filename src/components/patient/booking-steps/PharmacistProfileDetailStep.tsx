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
  GraduationCap,
  Award,
  Clock,
  Languages,
  MessageSquare,
  Calendar,
  Shield
} from "lucide-react";
import { Pharmacist } from "./PharmacistDirectoryStep";

interface PharmacistProfileDetailStepProps {
  pharmacist: Pharmacist;
  onBack: () => void;
  onBookNow: () => void;
}

export function PharmacistProfileDetailStep({ 
  pharmacist,
  onBack,
  onBookNow
}: PharmacistProfileDetailStepProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const getAvailabilityBadge = (availability: Pharmacist['availability']) => {
    const badges = {
      'available_now': { label: 'Available Now', color: 'bg-green-100 text-green-700 border-green-200' },
      'available_today': { label: 'Available Today', color: 'bg-blue-100 text-blue-700 border-blue-200' },
      'available_this_week': { label: 'This Week', color: 'bg-orange-100 text-orange-700 border-orange-200' },
      'limited': { label: 'Limited', color: 'bg-gray-100 text-gray-700 border-gray-200' }
    };
    return badges[availability];
  };

  const availabilityBadge = getAvailabilityBadge(pharmacist.availability);

  // Mock reviews data
  const reviews = [
    {
      id: '1',
      patientName: 'Chioma Adeyemi',
      rating: 5,
      date: 'September 28, 2025',
      comment: 'Excellent pharmacist! Very knowledgeable and took time to explain all my medications. Highly recommend for medication reviews.'
    },
    {
      id: '2',
      patientName: 'Yusuf Ibrahim',
      rating: 5,
      date: 'September 25, 2025',
      comment: 'Professional and caring. Helped me understand drug interactions and found more affordable alternatives for my prescriptions.'
    },
    {
      id: '3',
      patientName: 'Grace Okafor',
      rating: 5,
      date: 'September 20, 2025',
      comment: 'Very patient and thorough. Answered all my questions about my chronic condition medications. Great service!'
    },
    {
      id: '4',
      patientName: 'Mohammed Hassan',
      rating: 4,
      date: 'September 15, 2025',
      comment: 'Knowledgeable pharmacist with good counseling skills. Wait time was a bit long but worth it.'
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
                <AvatarImage src={pharmacist.profilePhoto} alt={pharmacist.name} />
                <AvatarFallback className="text-2xl">
                  {pharmacist.name.split(' ').slice(0, 2).map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              {pharmacist.verified && (
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Verified Pharmacist
                </Badge>
              )}
            </div>

            {/* Details */}
            <div className="flex-1 space-y-4">
              <div>
                <h2 className="text-2xl mb-2">{pharmacist.name}</h2>
                <div className="flex flex-wrap gap-2 mb-3">
                  {pharmacist.specialization.map((spec, index) => (
                    <Badge key={index} variant="secondary">
                      {spec}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Briefcase className="h-4 w-4" />
                  <span>{pharmacist.experience} years of experience</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{pharmacist.rating} ({pharmacist.reviewCount} reviews)</span>
                </div>
                <div className="flex items-start space-x-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>{pharmacist.location.pharmacy}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Languages className="h-4 w-4" />
                  <span>{pharmacist.languages.join(', ')}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <span className={`px-3 py-1.5 rounded-md text-sm border ${availabilityBadge.color}`}>
                    {availabilityBadge.label}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Consultation Fee</p>
                  <p className="text-xl font-semibold">₦{pharmacist.consultationFee.toLocaleString()}</p>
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
          <TabsTrigger value="qualifications">Qualifications</TabsTrigger>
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
                  {pharmacist.bio}
                </p>
              </div>

              {/* Services Offered */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center">
                  <Award className="h-4 w-4 mr-2" />
                  Services Offered
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {pharmacist.services.map((service, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-sm">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Licensed Pharmacy */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center">
                  <Shield className="h-4 w-4 mr-2" />
                  License & Registration
                </h3>
                <div className="bg-muted rounded-lg p-4">
                  <p className="text-sm">
                    <span className="font-medium">Licensed by:</span> {pharmacist.licensedPharmacy}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Registration verified and up to date
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Qualifications Tab */}
        <TabsContent value="qualifications" className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-6">
              {/* Education & Certifications */}
              <div>
                <h3 className="font-semibold mb-4 flex items-center">
                  <GraduationCap className="h-5 w-5 mr-2" />
                  Education & Certifications
                </h3>
                <div className="space-y-3">
                  {pharmacist.qualifications.map((qual, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                      <Award className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium">{qual}</p>
                        <p className="text-sm text-muted-foreground">Certified Professional</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specializations */}
              <div>
                <h3 className="font-semibold mb-4">Areas of Specialization</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {pharmacist.specialization.map((spec, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      <span className="font-medium">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience Summary */}
              <div>
                <h3 className="font-semibold mb-4">Professional Experience</h3>
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{pharmacist.experience} Years in Practice</span>
                    <Badge variant="outline">{pharmacist.reviewCount}+ Consultations</Badge>
                  </div>
                  <Progress value={(pharmacist.experience / 15) * 100} className="h-2" />
                  <p className="text-sm text-muted-foreground mt-2">
                    Extensive experience in pharmaceutical care and patient counseling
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
                    <span className="text-4xl font-semibold">{pharmacist.rating}</span>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-5 w-5 ${
                            star <= Math.round(pharmacist.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Based on {pharmacist.reviewCount} reviews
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
              Book Consultation - ₦{pharmacist.consultationFee.toLocaleString()}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
