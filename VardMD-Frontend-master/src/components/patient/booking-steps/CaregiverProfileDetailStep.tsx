import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Separator } from "../../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { 
  ArrowLeft,
  CheckCircle,
  Star,
  MapPin,
  Clock,
  Briefcase,
  Languages,
  Shield,
  Heart,
  Home,
  Hospital,
  Calendar,
  MessageSquare,
  Award,
  FileText,
  ThumbsUp
} from "lucide-react";
import { Caregiver } from "./CaregiverDirectoryStep";

interface CaregiverProfileDetailStepProps {
  caregiver: Caregiver;
  onBack: () => void;
  onBookNow: () => void;
}

export function CaregiverProfileDetailStep({
  caregiver,
  onBack,
  onBookNow
}: CaregiverProfileDetailStepProps) {
  const [selectedTab, setSelectedTab] = useState('overview');

  const getAvailabilityBadge = (availability: Caregiver['availability']) => {
    const badges = {
      'available_now': { label: 'Available Now', color: 'bg-green-100 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400 dark:border-green-800' },
      'available_this_week': { label: 'Available This Week', color: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800' },
      'limited': { label: 'Limited Availability', color: 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950/30 dark:text-orange-400 dark:border-orange-800' },
      'fully_booked': { label: 'Fully Booked', color: 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700' }
    };
    return badges[availability];
  };

  const availabilityBadge = getAvailabilityBadge(caregiver.availability);

  // Mock reviews
  const reviews = [
    {
      id: '1',
      patientName: 'Adeola Johnson',
      rating: 5,
      date: 'Dec 15, 2024',
      comment: 'Excellent caregiver! Very professional, compassionate, and reliable. My mother feels much more comfortable and safe with their care.',
      service: 'Elderly Care'
    },
    {
      id: '2',
      patientName: 'Emeka Nwosu',
      rating: 5,
      date: 'Dec 10, 2024',
      comment: 'Outstanding service! Helped my father recover from surgery with great patience and skill. Highly recommended.',
      service: 'Post-Surgery Recovery'
    },
    {
      id: '3',
      patientName: 'Sarah Bello',
      rating: 4,
      date: 'Dec 5, 2024',
      comment: 'Very good caregiver. Professional and caring. My family is grateful for their support during a difficult time.',
      service: 'Family Support'
    }
  ];

  // Mock certifications
  const certifications = [
    {
      name: 'Certified Nursing Assistant (CNA)',
      issuer: 'Nigerian Nursing Council',
      year: '2020'
    },
    {
      name: 'First Aid & CPR Certification',
      issuer: 'Red Cross Nigeria',
      year: '2023'
    },
    {
      name: 'Dementia Care Specialist',
      issuer: 'Alzheimer\'s Care Institute',
      year: '2021'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header with Back Button */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Directory
        </Button>
        <Button onClick={onBookNow} size="lg">
          <Calendar className="h-4 w-4 mr-2" />
          Check Availability
        </Button>
      </div>

      {/* Profile Header */}
      <Card>
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar & Status */}
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                <Avatar className="h-32 w-32">
                  <AvatarImage src={caregiver.profilePhoto} alt={caregiver.name} />
                  <AvatarFallback className="text-2xl">
                    {caregiver.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                {caregiver.active && (
                  <div className="absolute bottom-2 right-2 h-6 w-6 bg-green-500 border-4 border-white dark:border-gray-800 rounded-full" />
                )}
              </div>
              
              {caregiver.verified && (
                <Badge className="bg-primary text-primary-foreground">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Verified Professional
                </Badge>
              )}
            </div>

            {/* Details */}
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-2xl mb-2">{caregiver.name}</h1>
                <div className="flex flex-wrap gap-2 mb-3">
                  {caregiver.specialization.map((spec, index) => (
                    <Badge key={index} variant="secondary">
                      {spec}
                    </Badge>
                  ))}
                </div>
                <div className={`inline-flex items-center px-3 py-1 rounded-md text-sm border ${availabilityBadge.color}`}>
                  <Clock className="h-4 w-4 mr-2" />
                  {availabilityBadge.label}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Star className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Rating</p>
                    <p className="font-semibold">{caregiver.rating} / 5.0</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Briefcase className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Experience</p>
                    <p className="font-semibold">{caregiver.experience} years</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <ThumbsUp className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Reviews</p>
                    <p className="font-semibold">{caregiver.reviewCount} reviews</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                <div>
                  <p className="font-medium">{caregiver.location.lga}, {caregiver.location.city}</p>
                  <p className="text-sm text-muted-foreground">{caregiver.location.state} State</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="services">Services & Rates</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
          <TabsTrigger value="certifications">Credentials</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <span>About</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {caregiver.bio}
              </p>

              <Separator />

              <div>
                <h4 className="font-semibold mb-3">Languages Spoken</h4>
                <div className="flex flex-wrap gap-2">
                  {caregiver.languages.map((language, index) => (
                    <div key={index} className="flex items-center space-x-2 bg-muted px-3 py-1 rounded-md">
                      <Languages className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{language}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-3">Key Specializations</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {caregiver.specialization.map((spec, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span className="text-sm">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Services & Rates Tab */}
        <TabsContent value="services" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Services Offered</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {caregiver.services.map((service, index) => (
                  <div key={index} className="flex items-center space-x-2 p-3 bg-muted rounded-lg">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">{service}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pricing & Rates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-2 border-primary/20">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Hourly Rate</h4>
                    <p className="text-3xl mb-2">₦{caregiver.hourlyRate.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">per hour</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20">
                  <CardContent className="p-6 text-center">
                    <Home className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Daily Rate</h4>
                    <p className="text-3xl mb-2">₦{caregiver.dailyRate.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">per day (8-12 hours)</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20">
                  <CardContent className="p-6 text-center">
                    <Calendar className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Weekly Rate</h4>
                    <p className="text-3xl mb-2">₦{caregiver.weeklyRate.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">per week</p>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
                  Consultation/Visit Options
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-blue-800 dark:text-blue-400">
                    <Home className="h-4 w-4" />
                    <span>Home Visit Available</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-blue-800 dark:text-blue-400">
                    <Hospital className="h-4 w-4" />
                    <span>Facility-Based Support Available</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reviews Tab */}
        <TabsContent value="reviews" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Client Reviews</CardTitle>
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{caregiver.rating}</span>
                  <span className="text-muted-foreground">({caregiver.reviewCount} reviews)</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Rating Breakdown */}
              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <div key={rating} className="flex items-center space-x-2">
                    <span className="text-sm w-12">{rating} star</span>
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-yellow-400"
                        style={{ width: `${rating === 5 ? '85%' : rating === 4 ? '12%' : '3%'}` }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground w-12 text-right">
                      {rating === 5 ? '85%' : rating === 4 ? '12%' : '3%'}
                    </span>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Individual Reviews */}
              <div className="space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold">{review.patientName}</p>
                          <p className="text-sm text-muted-foreground">{review.date}</p>
                        </div>
                        <div className="flex items-center space-x-1">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <Badge variant="secondary" className="text-xs mb-2">
                        {review.service}
                      </Badge>
                      <p className="text-sm text-muted-foreground">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Certifications Tab */}
        <TabsContent value="certifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5" />
                <span>Certifications & Credentials</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {certifications.map((cert, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <Award className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{cert.name}</h4>
                        <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                        <p className="text-xs text-muted-foreground mt-1">Issued: {cert.year}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        Verified
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Background Verification</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm">Criminal background check completed</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm">Professional references verified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm">Identity verification completed</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm">Insurance coverage confirmed</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Bottom CTA */}
      <Card className="border-2 border-primary">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold mb-1">Ready to book {caregiver.name}?</h3>
              <p className="text-sm text-muted-foreground">
                Check availability and schedule your caregiver service now
              </p>
            </div>
            <Button size="lg" onClick={onBookNow}>
              <Calendar className="h-4 w-4 mr-2" />
              Check Availability & Book
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
