import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CircleCheck,
  Clock,
  FlaskConical,
  Heart,
  Hospital,
  Image,
  MapPin,
  MapPin as MapPinIcon,
  MessageSquare,
  Navigation,
  Phone,
  Pill,
  Search,
  Shield,
  Sparkles,
  Star,
  Stethoscope,
  UserCog,
  Users,
} from "lucide-react";
import React, { useState } from "react";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";

interface ProductPlacesProps {
  onBack?: () => void;
}

export function ProductPlaces({ onBack }: ProductPlacesProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPeopleCategory, setSelectedPeopleCategory] = useState("All");

  const facilities = [
    {
      name: "Lagoon Hospital Apapa",
      type: "Hospital",
      image:
        "https://images.unsplash.com/photo-1637019916030-9f851c2eca13?w=400",
      rating: 4.8,
      address: "7B Marian Road, Calabar",
      city: "Lagos",
      hours: "24/7",
      phone: "+234 803 456 7890",
      services: ["Emergency Care", "Surgery", "Telemedicine", "Laboratory"],
      icon: Building2,
    },
    {
      name: "Medplus Clinic Victoria Island",
      type: "Clinic",
      image:
        "https://images.unsplash.com/photo-1596541223130-5d31a73fb6c6?w=400",
      rating: 4.5,
      address: "15 Adeola Odeku Street",
      city: "Lagos",
      hours: "Mon-Sat: 8AM-8PM",
      phone: "+234 809 123 4567",
      services: ["General Consultation", "Telemedicine", "Lab Tests"],
      icon: Hospital,
    },
    {
      name: "HealthPlus Pharmacy Ikeja",
      type: "Pharmacy",
      image:
        "https://images.unsplash.com/photo-1648091856225-dd091d7e5075?w=400",
      rating: 4.7,
      address: "42 Allen Avenue",
      city: "Lagos",
      hours: "Mon-Sun: 7AM-10PM",
      phone: "+234 802 987 6543",
      services: ["Prescription Dispensing", "OTC Sales", "Consultation"],
      icon: Pill,
    },
    {
      name: "PathCare Diagnostic Lab",
      type: "Laboratory",
      image:
        "https://images.unsplash.com/photo-1614308456595-a59d48697ea8?w=400",
      rating: 4.6,
      address: "18 Ahmadu Bello Way",
      city: "Lagos",
      hours: "Mon-Fri: 7AM-5PM",
      phone: "+234 805 654 3210",
      services: ["Blood Tests", "Microbiology", "Pathology"],
      icon: FlaskConical,
    },
    {
      name: "MRI Imaging Center Lekki",
      type: "Imaging Center",
      image:
        "https://images.unsplash.com/photo-1758206523830-a5b8afb372a6?w=400",
      rating: 4.9,
      address: "23 Admiralty Way",
      city: "Lagos",
      hours: "Mon-Sat: 8AM-6PM",
      phone: "+234 807 234 5678",
      services: ["CT Scan", "MRI", "X-Ray", "Ultrasound"],
      icon: Image,
    },
    {
      name: "St. Nicholas Hospital",
      type: "Hospital",
      image:
        "https://images.unsplash.com/photo-1637019916030-9f851c2eca13?w=400",
      rating: 4.7,
      address: "57 Campbell Street",
      city: "Lagos",
      hours: "24/7",
      phone: "+234 803 567 8901",
      services: ["Pediatrics", "Maternity", "Surgery", "Emergency"],
      icon: Building2,
    },
    {
      name: "Wellness Clinic Surulere",
      type: "Clinic",
      image:
        "https://images.unsplash.com/photo-1596541223130-5d31a73fb6c6?w=400",
      rating: 4.4,
      address: "89 Adeniran Ogunsanya Street",
      city: "Lagos",
      hours: "Mon-Fri: 8AM-6PM",
      phone: "+234 806 789 0123",
      services: ["Primary Care", "Vaccinations", "Health Screening"],
      icon: Hospital,
    },
    {
      name: "MedExpress Pharmacy Yaba",
      type: "Pharmacy",
      image:
        "https://images.unsplash.com/photo-1648091856225-dd091d7e5075?w=400",
      rating: 4.6,
      address: "12 Herbert Macaulay Way",
      city: "Lagos",
      hours: "24/7",
      phone: "+234 804 890 1234",
      services: ["24hr Service", "Home Delivery", "Prescription Refills"],
      icon: Pill,
    },
    {
      name: "ClinLab Diagnostics Ajah",
      type: "Laboratory",
      image:
        "https://images.unsplash.com/photo-1614308456595-a59d48697ea8?w=400",
      rating: 4.5,
      address: "34 Lekki-Epe Expressway",
      city: "Lagos",
      hours: "Mon-Sat: 7AM-6PM",
      phone: "+234 805 901 2345",
      services: ["DNA Testing", "Hormone Tests", "Blood Analysis"],
      icon: FlaskConical,
    },
    {
      name: "ProScan Imaging Ikoyi",
      type: "Imaging Center",
      image:
        "https://images.unsplash.com/photo-1758206523830-a5b8afb372a6?w=400",
      rating: 4.8,
      address: "5 Bourdillon Road",
      city: "Lagos",
      hours: "Mon-Fri: 8AM-5PM",
      phone: "+234 808 012 3456",
      services: ["Digital X-Ray", "3D Mammography", "Bone Density Scan"],
      icon: Image,
    },
  ];

  const professionals = [
    {
      name: "Dr. Adebayo Ogunleye",
      type: "Doctor",
      specialty: "Cardiology",
      image:
        "https://images.unsplash.com/photo-1637019916030-9f851c2eca13?w=400",
      rating: 4.9,
      experience: "12 years experience",
      availability: "Available for telemedicine",
      facilities: ["Lagoon Hospital", "Reddington Hospital"],
      icon: Stethoscope,
    },
    {
      name: "Nurse Chidinma Okeke",
      type: "Nurse",
      specialty: "Critical Care Nursing",
      image:
        "https://images.unsplash.com/photo-1596541223130-5d31a73fb6c6?w=400",
      rating: 4.8,
      experience: "8 years experience",
      availability: "Available for consultations",
      facilities: ["Lagoon Hospital"],
      icon: Heart,
    },
    {
      name: "Dr. Fatima Bello",
      type: "Doctor",
      specialty: "Pediatrics",
      image:
        "https://images.unsplash.com/photo-1648091856225-dd091d7e5075?w=400",
      rating: 4.7,
      experience: "10 years experience",
      availability: "Available for telemedicine",
      facilities: ["Medplus Clinic", "St. Nicholas Hospital"],
      icon: Stethoscope,
    },
    {
      name: "Pharmacist Emeka Nwosu",
      type: "Pharmacist",
      specialty: "Clinical Pharmacy",
      image:
        "https://images.unsplash.com/photo-1614308456595-a59d48697ea8?w=400",
      rating: 4.6,
      experience: "6 years experience",
      availability: "Available for consultations",
      facilities: ["HealthPlus Pharmacy"],
      icon: Pill,
    },
    {
      name: "Lab Scientist Tunde Adeyemi",
      type: "Lab Scientist",
      specialty: "Clinical Pathology",
      image:
        "https://images.unsplash.com/photo-1758206523830-a5b8afb372a6?w=400",
      rating: 4.8,
      experience: "9 years experience",
      availability: "Available for consultations",
      facilities: ["PathCare Diagnostic Lab"],
      icon: FlaskConical,
    },
    {
      name: "Dr. Aisha Mohammed",
      type: "Doctor",
      specialty: "Dermatology",
      image:
        "https://images.unsplash.com/photo-1637019916030-9f851c2eca13?w=400",
      rating: 4.9,
      experience: "15 years experience",
      availability: "Available for telemedicine",
      facilities: ["Wellness Clinic", "Medplus Clinic"],
      icon: Stethoscope,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-primary text-white py-16 md:py-24">
        <div className="absolute inset-0 bg-grid-white/10"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          {onBack && (
            <Button
              onClick={onBack}
              variant="ghost"
              className="mb-8 text-white hover:bg-white/10"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Products
            </Button>
          )}
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge className="bg-white/20 text-white border-white/30">
              <MapPin className="mr-2 h-4 w-4" />
              VardMD Places & People
            </Badge>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Discover Verified Healthcare Facilities & Professionals
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
              A discovery and connection layer that helps patients, providers,
              and partners find, verify, and connect with healthcare facilities
              and professionals within the VardMD ecosystem.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/80 text-base"
              >
                Explore Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                Join the Network
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What is VardMD Places & People Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              What is VardMD Places & People?
            </h2>
            <p className="text-lg text-muted-foreground">
              VardMD Places & People transforms VardMD from a platform into a
              connected healthcare ecosystem — making it easier to find care,
              collaborate, and deliver services across institutions and
              professionals.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                  <Search className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle>Find & Discover</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Search for verified healthcare facilities and professionals
                  near you or by specialty.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle>Verify & Trust</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  All facilities and professionals are verified with
                  credentials, accreditation, and ratings.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
                  <MessageSquare className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle>Connect & Engage</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Book appointments, request consultations, order prescriptions,
                  and access services directly.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Healthcare Facilities Section with Tabs */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <Tabs defaultValue="places" className="max-w-6xl mx-auto">
            <TabsList className="bg-muted text-muted-foreground h-9 items-center justify-center rounded-xl p-[3px] grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="places" className="text-base">
                <Building2 className="mr-2 h-5 w-5" />
                Places
              </TabsTrigger>
              <TabsTrigger value="people" className="text-base">
                <Users className="mr-2 h-5 w-5" />
                People
              </TabsTrigger>
            </TabsList>

            <TabsContent value="places" className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold">
                  🏥 Healthcare Facilities
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  A curated directory of verified healthcare facilities within
                  the VardMD network.
                </p>
              </div>

              {/* Search and Filters */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search for hospitals, clinics, pharmacies, labs..."
                        className="pl-9"
                      />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {[
                        "All",
                        "Hospitals",
                        "Clinics",
                        "Pharmacies",
                        "Labs",
                      ].map((category) => (
                        <Button
                          key={category}
                          variant={
                            selectedCategory === category
                              ? "default"
                              : "outline"
                          }
                          onClick={() => setSelectedCategory(category)}
                          className="h-9"
                        >
                          {category}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Category Icons */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <Card className="text-center cursor-pointer hover:border-primary transition-colors">
                  <CardHeader className="pb-3">
                    <div className="mx-auto h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-2">
                      <Building2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <CardTitle className="text-sm">Hospitals</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="text-center cursor-pointer hover:border-primary transition-colors">
                  <CardHeader className="pb-3">
                    <div className="mx-auto h-12 w-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-2">
                      <Hospital className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <CardTitle className="text-sm">Clinics</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="text-center cursor-pointer hover:border-primary transition-colors">
                  <CardHeader className="pb-3">
                    <div className="mx-auto h-12 w-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mb-2">
                      <Pill className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <CardTitle className="text-sm">Pharmacies</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="text-center cursor-pointer hover:border-primary transition-colors">
                  <CardHeader className="pb-3">
                    <div className="mx-auto h-12 w-12 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mb-2">
                      <FlaskConical className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                    </div>
                    <CardTitle className="text-sm">Laboratories</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="text-center cursor-pointer hover:border-primary transition-colors">
                  <CardHeader className="pb-3">
                    <div className="mx-auto h-12 w-12 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center mb-2">
                      <Image className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                    </div>
                    <CardTitle className="text-sm">Imaging</CardTitle>
                  </CardHeader>
                </Card>
              </div>

              {/* Facility Cards */}
              <div className="space-y-4">
                {facilities.map((facility) => {
                  const IconComponent = facility.icon;
                  return (
                    <Card
                      key={facility.name}
                      className="hover:border-primary transition-colors"
                    >
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row gap-6">
                          <div className="w-full md:w-48 h-48 flex-shrink-0">
                            <img
                              src={facility.image}
                              alt={facility.name}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          </div>
                          <div className="flex-1 space-y-3">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-start gap-3">
                                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
                                  <IconComponent className="h-5 w-5" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <h3 className="font-semibold text-lg">
                                      {facility.name}
                                    </h3>
                                    <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 border-transparent">
                                      <CircleCheck className="mr-1 h-3 w-3" />
                                      Verified
                                    </Badge>
                                  </div>
                                  <Badge variant="outline" className="text-xs">
                                    {facility.type}
                                  </Badge>
                                </div>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-semibold">
                                  {facility.rating}
                                </span>
                              </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                              <div className="flex items-start gap-2">
                                <MapPinIcon className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                                <div>
                                  <p>{facility.address}</p>
                                  <p className="text-muted-foreground">
                                    {facility.city}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                <span>{facility.hours}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                <span>{facility.phone}</span>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {facility.services.map((service) => (
                                <Badge
                                  key={service}
                                  variant="secondary"
                                  className="text-xs"
                                >
                                  {service}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex flex-col gap-2 md:w-48">
                            <Button className="w-full">
                              <Calendar className="mr-2 h-4 w-4" />
                              Book Appointment
                            </Button>
                            <Button variant="outline" className="w-full">
                              <Navigation className="mr-2 h-4 w-4" />
                              Get Directions
                            </Button>
                            <Button variant="outline" className="w-full">
                              View Details
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Features Card */}
              <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
                <CardHeader>
                  <CardTitle>Features</CardTitle>
                  <p className="text-muted-foreground">
                    What you get with VardMD Places
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-start gap-3">
                      <CircleCheck className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Location-based search</p>
                        <p className="text-muted-foreground">
                          Find facilities near you
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CircleCheck className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">
                          Accreditation & verification
                        </p>
                        <p className="text-muted-foreground">
                          Confirmed credentials
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CircleCheck className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Services offered</p>
                        <p className="text-muted-foreground">
                          Complete service catalog
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CircleCheck className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Direct contact & booking</p>
                        <p className="text-muted-foreground">
                          Book appointments instantly
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CircleCheck className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Operating hours</p>
                        <p className="text-muted-foreground">
                          Know when they're available
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CircleCheck className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Integration with services</p>
                        <p className="text-muted-foreground">
                          Labs, prescriptions, telemedicine
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="people" className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-2">
                  <Stethoscope className="h-8 w-8" />
                  Healthcare Professionals
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  A verified directory of healthcare professionals available for
                  in-person and virtual care.
                </p>
              </div>

              {/* Search and Filters */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search for doctors, nurses, pharmacists, specialists..."
                        className="pl-9"
                      />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {["All", "Doctors", "Nurses", "Pharmacists"].map(
                        (category) => (
                          <Button
                            key={category}
                            variant={
                              selectedPeopleCategory === category
                                ? "default"
                                : "outline"
                            }
                            onClick={() => setSelectedPeopleCategory(category)}
                            className="h-9"
                          >
                            {category}
                          </Button>
                        )
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Category Icons */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <Card className="text-center cursor-pointer hover:border-primary transition-colors">
                  <CardHeader className="pb-3">
                    <div className="mx-auto h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-2">
                      <Stethoscope className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <CardTitle className="text-sm">Doctors</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="text-center cursor-pointer hover:border-primary transition-colors">
                  <CardHeader className="pb-3">
                    <div className="mx-auto h-12 w-12 bg-pink-100 dark:bg-pink-900 rounded-full flex items-center justify-center mb-2">
                      <Heart className="h-6 w-6 text-pink-600 dark:text-pink-400" />
                    </div>
                    <CardTitle className="text-sm">Nurses</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="text-center cursor-pointer hover:border-primary transition-colors">
                  <CardHeader className="pb-3">
                    <div className="mx-auto h-12 w-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mb-2">
                      <Pill className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <CardTitle className="text-sm">Pharmacists</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="text-center cursor-pointer hover:border-primary transition-colors">
                  <CardHeader className="pb-3">
                    <div className="mx-auto h-12 w-12 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mb-2">
                      <FlaskConical className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                    </div>
                    <CardTitle className="text-sm">Lab Scientists</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="text-center cursor-pointer hover:border-primary transition-colors">
                  <CardHeader className="pb-3">
                    <div className="mx-auto h-12 w-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-2">
                      <UserCog className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <CardTitle className="text-sm">Caregivers</CardTitle>
                  </CardHeader>
                </Card>
              </div>

              {/* Professional Cards */}
              <div className="space-y-4">
                {professionals.map((professional) => {
                  const IconComponent = professional.icon;
                  return (
                    <Card
                      key={professional.name}
                      className="hover:border-primary transition-colors"
                    >
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row gap-6">
                          <div className="w-full md:w-48 h-48 flex-shrink-0">
                            <img
                              src={professional.image}
                              alt={professional.name}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          </div>
                          <div className="flex-1 space-y-3">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-start gap-3">
                                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
                                  <IconComponent className="h-5 w-5" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <h3 className="font-semibold text-lg">
                                      {professional.name}
                                    </h3>
                                    <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 border-transparent">
                                      <CircleCheck className="mr-1 h-3 w-3" />
                                      Verified
                                    </Badge>
                                  </div>
                                  <div className="flex flex-wrap gap-2">
                                    <Badge
                                      variant="outline"
                                      className="text-xs"
                                    >
                                      {professional.type}
                                    </Badge>
                                    <Badge
                                      variant="outline"
                                      className="text-xs"
                                    >
                                      {professional.specialty}
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-semibold">
                                  {professional.rating}
                                </span>
                              </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                <span>{professional.experience}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                <span>{professional.availability}</span>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {professional.facilities.map((facility) => (
                                <Badge
                                  key={facility}
                                  variant="secondary"
                                  className="text-xs bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                                >
                                  <Building2 className="mr-1 h-3 w-3" />
                                  {facility}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex flex-col gap-2 md:w-48">
                            <Button className="w-full">
                              <MessageSquare className="mr-2 h-4 w-4" />
                              Book Consultation
                            </Button>
                            <Button variant="outline" className="w-full">
                              <Calendar className="mr-2 h-4 w-4" />
                              View Schedule
                            </Button>
                            <Button variant="outline" className="w-full">
                              View Profile
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Why VardMD Places & People Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Why VardMD Places & People
            </h2>
            <p className="text-lg text-muted-foreground">
              It transforms VardMD from a platform into a connected healthcare
              ecosystem.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                  <Search className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle>Easier to Find Care</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Patients can quickly discover verified facilities and
                  professionals near them, with all the information they need to
                  make informed decisions.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
                  <MessageSquare className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle>Better Collaboration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Healthcare providers can find and refer to trusted colleagues
                  and facilities within the VardMD network.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto h-12 w-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
                  <Sparkles className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle>Seamless Service Delivery</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Direct integration with booking, labs, prescriptions, and
                  telemedicine makes accessing services faster and more
                  convenient.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Join the VardMD Healthcare Network
            </h2>
            <p className="text-lg md:text-xl text-white/90">
              Whether you're a patient looking for care or a provider wanting to
              expand your reach, VardMD Places & People connects you to a
              verified healthcare ecosystem.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/80 text-base"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                List Your Facility
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
