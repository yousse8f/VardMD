import { useState } from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { 
  Building2, 
  Pill, 
  TestTube, 
  ScanLine,
  MapPin, 
  Star, 
  Phone, 
  Navigation, 
  Clock,
  Search,
  CheckCircle2,
  Send,
  MessageSquare
} from "lucide-react";
import { SendReferralModal } from "./modals/SendReferralModal";
import { CallInterfaceModal } from "../patient/modals/CallInterfaceModal";
import { MessageInterfaceModal } from "../patient/modals/MessageInterfaceModal";
import { DirectionsModal } from "../patient/modals/DirectionsModal";

type ProviderType = 'hospitals' | 'pharmacies' | 'labs' | 'radiology';

interface Provider {
  id: string;
  name: string;
  type: string;
  distance: number;
  address: string;
  city: string;
  state: string;
  rating: number;
  reviews: number;
  services: string[];
  isAccredited: boolean;
  isOpen: boolean;
  phone: string;
  openHours: string;
  specialties?: string[];
  acceptsReferrals: boolean;
  image: string;
}

const mockProviders = {
  hospitals: [
    {
      id: 'h1',
      name: "Lagos General Hospital",
      type: "Multi-Specialty Hospital",
      distance: 2.3,
      address: "PMB 12003, Lagos Island",
      city: "Lagos Island",
      state: "Lagos",
      rating: 4.8,
      reviews: 1234,
      services: ["24/7 Emergency", "Surgery", "Cardiology", "Pediatrics", "ICU"],
      isAccredited: true,
      isOpen: true,
      phone: "+234 1 263 6712",
      openHours: "24/7",
      specialties: ["Emergency Care", "Cardiac Surgery", "Neurosurgery"],
      acceptsReferrals: true,
      image: "https://images.unsplash.com/photo-1749387920079-b065ad55b144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzYwNzA1NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 'h2',
      name: "St. Luke's Specialist Hospital",
      type: "Specialist Hospital",
      distance: 4.5,
      address: "23 Awolowo Road, Ikoyi",
      city: "Ikoyi",
      state: "Lagos",
      rating: 4.9,
      reviews: 987,
      services: ["Orthopedics", "Oncology", "Radiology", "MRI", "CT Scan"],
      isAccredited: true,
      isOpen: true,
      phone: "+234 1 461 2020",
      openHours: "Mon-Sat: 7am-8pm",
      specialties: ["Orthopedics", "Cancer Treatment", "Advanced Imaging"],
      acceptsReferrals: true,
      image: "https://images.unsplash.com/photo-1749387920079-b065ad55b144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzYwNzA1NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 'h3',
      name: "Reddington Hospital",
      type: "Multi-Specialty Hospital",
      distance: 5.2,
      address: "12 Idowu Martins Street, Victoria Island",
      city: "Victoria Island",
      state: "Lagos",
      rating: 4.7,
      reviews: 2156,
      services: ["Maternity", "NICU", "Cardiology", "24/7", "Ambulance"],
      isAccredited: true,
      isOpen: true,
      phone: "+234 1 271 6001",
      openHours: "24/7",
      specialties: ["Maternity Care", "Cardiac Care", "Emergency Services"],
      acceptsReferrals: true,
      image: "https://images.unsplash.com/photo-1749387920079-b065ad55b144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzYwNzA1NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ],
  pharmacies: [
    {
      id: 'p1',
      name: "HealthPlus Pharmacy",
      type: "Retail Pharmacy",
      distance: 1.2,
      address: "45 Adeola Odeku Street, Victoria Island",
      city: "Victoria Island",
      state: "Lagos",
      rating: 4.7,
      reviews: 543,
      services: ["Prescription", "OTC", "Delivery", "Consultation", "24/7"],
      isAccredited: true,
      isOpen: true,
      phone: "+234 700 432 5847",
      openHours: "24/7",
      specialties: ["Home Delivery", "Pharmaceutical Consultation"],
      acceptsReferrals: true,
      image: "https://images.unsplash.com/photo-1592494645549-b24c87c42151?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMHN0b3JlZnJvbnR8ZW58MXx8fHwxNzYwNzA1NzY3fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 'p2',
      name: "MedPlus Pharmacy",
      type: "Retail Pharmacy",
      distance: 2.8,
      address: "22 Admiralty Way, Lekki Phase 1",
      city: "Lekki",
      state: "Lagos",
      rating: 4.6,
      reviews: 432,
      services: ["Prescription", "OTC", "Blood Pressure Check", "Diabetes Care"],
      isAccredited: true,
      isOpen: true,
      phone: "+234 1 270 1870",
      openHours: "Mon-Sat: 8am-9pm",
      specialties: ["Chronic Disease Management", "Health Screening"],
      acceptsReferrals: true,
      image: "https://images.unsplash.com/photo-1592494645549-b24c87c42151?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMHN0b3JlZnJvbnR8ZW58MXx8fHwxNzYwNzA1NzY3fDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ],
  labs: [
    {
      id: 'l1',
      name: "Pathcare Nigeria",
      type: "Medical Laboratory",
      distance: 3.1,
      address: "21 Adeola Hopewell Street, Victoria Island",
      city: "Victoria Island",
      state: "Lagos",
      rating: 4.8,
      reviews: 678,
      services: ["Blood Tests", "Urinalysis", "Microbiology", "Molecular Tests", "Home Service"],
      isAccredited: true,
      isOpen: true,
      phone: "+234 1 271 8352",
      openHours: "Mon-Sat: 7am-6pm",
      specialties: ["COVID-19 Testing", "Cancer Screening", "Genetic Testing"],
      acceptsReferrals: true,
      image: "https://images.unsplash.com/photo-1614308456595-a59d48697ea8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwbGFib3JhdG9yeXxlbnwxfHx8fDE3NjA2MTY4MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 'l2',
      name: "Clina-Lancet Laboratories",
      type: "Diagnostic Laboratory",
      distance: 4.2,
      address: "56 Awolowo Road, Ikoyi",
      city: "Ikoyi",
      state: "Lagos",
      rating: 4.9,
      reviews: 892,
      services: ["Hematology", "Chemistry", "Immunology", "Histopathology"],
      isAccredited: true,
      isOpen: true,
      phone: "+234 700 254 6228",
      openHours: "Mon-Fri: 7am-5pm",
      specialties: ["Advanced Diagnostics", "Specialized Testing"],
      acceptsReferrals: true,
      image: "https://images.unsplash.com/photo-1614308456595-a59d48697ea8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwbGFib3JhdG9yeXxlbnwxfHx8fDE3NjA2MTY4MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ],
  radiology: [
    {
      id: 'r1',
      name: "Medix Diagnostic Centre",
      type: "Radiology Center",
      distance: 2.7,
      address: "8 Thomas Animashaun Street, Surulere",
      city: "Surulere",
      state: "Lagos",
      rating: 4.8,
      reviews: 456,
      services: ["X-Ray", "CT Scan", "MRI", "Ultrasound", "Mammography"],
      isAccredited: true,
      isOpen: true,
      phone: "+234 1 740 4340",
      openHours: "Mon-Sat: 8am-6pm",
      specialties: ["Advanced Imaging", "3D Mammography", "Interventional Radiology"],
      acceptsReferrals: true,
      image: "https://images.unsplash.com/photo-1758206523830-a5b8afb372a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWRpb2xvZ3klMjBpbWFnaW5nJTIwY2VudGVyfGVufDF8fHx8MTc2MDcwNTc2N3ww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 'r2',
      name: "Alliance Diagnostic Centre",
      type: "Imaging Center",
      distance: 4.3,
      address: "52 Mobolaji Bank Anthony Way, Ikeja",
      city: "Ikeja",
      state: "Lagos",
      rating: 4.7,
      reviews: 387,
      services: ["X-Ray", "Ultrasound", "Doppler", "ECG", "ECHO"],
      isAccredited: true,
      isOpen: true,
      phone: "+234 1 280 8790",
      openHours: "Mon-Sun: 8am-8pm",
      specialties: ["Cardiac Imaging", "Vascular Studies"],
      acceptsReferrals: true,
      image: "https://images.unsplash.com/photo-1758206523830-a5b8afb372a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWRpb2xvZ3klMjBpbWFnaW5nJTIwY2VudGVyfGVufDF8fHx8MTc2MDcwNTc2N3ww&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ]
};

export function VardMDPartnersNearYou() {
  const [activeType, setActiveType] = useState<ProviderType>('hospitals');
  const [searchQuery, setSearchQuery] = useState('');
  const [distanceFilter, setDistanceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('nearest');

  // Modal states
  const [referralModalOpen, setReferralModalOpen] = useState(false);
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [directionsModalOpen, setDirectionsModalOpen] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);

  const getFilteredProviders = (providers: Provider[]) => {
    let filtered = [...providers];

    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.city.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (distanceFilter !== 'all') {
      const maxDistance = parseInt(distanceFilter);
      filtered = filtered.filter(p => p.distance <= maxDistance);
    }

    switch (sortBy) {
      case 'nearest':
        filtered.sort((a, b) => a.distance - b.distance);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        filtered.sort((a, b) => b.reviews - a.reviews);
        break;
    }

    return filtered;
  };

  const handleSendReferral = (provider: Provider) => {
    setSelectedProvider(provider);
    setReferralModalOpen(true);
  };

  const handleCall = (provider: Provider) => {
    setSelectedProvider(provider);
    setCallModalOpen(true);
  };

  const handleMessage = (provider: Provider) => {
    setSelectedProvider(provider);
    setMessageModalOpen(true);
  };

  const handleDirections = (provider: Provider) => {
    setSelectedProvider(provider);
    setDirectionsModalOpen(true);
  };

  const renderProviderCard = (provider: Provider) => (
    <Card key={provider.id} className="hover:shadow-lg transition-all duration-200">
      <CardContent className="p-0">
        {/* Provider Image */}
        <div className="relative h-48 w-full">
          <ImageWithFallback
            src={provider.image}
            alt={provider.name}
            className="w-full h-full object-cover rounded-t-lg"
          />
          <div className="absolute top-3 right-3">
            <Badge variant={provider.isOpen ? "default" : "secondary"} className="shadow-lg">
              {provider.isOpen ? "Open Now" : "Closed"}
            </Badge>
          </div>
          <div className="absolute top-3 left-3">
            <Badge className="bg-green-500 text-white shadow-lg">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              VardMD Accredited
            </Badge>
          </div>
        </div>

        {/* Provider Details */}
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-1">{provider.name}</h3>
          <p className="text-sm text-muted-foreground mb-3">{provider.type}</p>

          {/* Distance & Address */}
          <div className="space-y-2 mb-3">
            <div className="flex items-center gap-2 text-sm">
              <Navigation className="h-4 w-4 text-green-600" />
              <span className="font-semibold text-green-600">{provider.distance} km away</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span className="line-clamp-1">{provider.address}, {provider.city}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{provider.openHours}</span>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{provider.rating}</span>
            </div>
            <span className="text-sm text-muted-foreground">({provider.reviews} reviews)</span>
            {provider.acceptsReferrals && (
              <Badge variant="outline" className="bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 text-xs">
                Accepts Referrals
              </Badge>
            )}
          </div>

          {/* Specialties */}
          <div className="mb-4">
            <p className="text-xs text-muted-foreground mb-2">Specialties:</p>
            <div className="flex flex-wrap gap-1">
              {provider.specialties?.slice(0, 2).map((specialty, idx) => (
                <Badge key={idx} variant="outline" className="text-xs">
                  {specialty}
                </Badge>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2">
            <Button 
              size="sm" 
              className="bg-green-600 hover:bg-green-700"
              onClick={() => handleSendReferral(provider)}
            >
              <Send className="h-4 w-4 mr-1" />
              Refer
            </Button>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleCall(provider)}
            >
              <Phone className="h-4 w-4 mr-1" />
              Call
            </Button>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleMessage(provider)}
            >
              <MessageSquare className="h-4 w-4 mr-1" />
              Message
            </Button>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleDirections(provider)}
            >
              <Navigation className="h-4 w-4 mr-1" />
              Directions
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const currentProviders = getFilteredProviders(mockProviders[activeType]);

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search providers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            <Select value={distanceFilter} onValueChange={setDistanceFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Distance" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Distances</SelectItem>
                <SelectItem value="1">Within 1 km</SelectItem>
                <SelectItem value="5">Within 5 km</SelectItem>
                <SelectItem value="10">Within 10 km</SelectItem>
                <SelectItem value="20">Within 20 km</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nearest">Nearest First</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="mt-4">
            <p className="text-sm text-muted-foreground">
              Showing {currentProviders.length} VardMD accredited {activeType}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Provider Type Tabs */}
      <Tabs value={activeType} onValueChange={(v) => setActiveType(v as ProviderType)}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="hospitals" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            <span className="hidden sm:inline">Hospitals</span>
          </TabsTrigger>
          <TabsTrigger value="pharmacies" className="flex items-center gap-2">
            <Pill className="h-4 w-4" />
            <span className="hidden sm:inline">Pharmacies</span>
          </TabsTrigger>
          <TabsTrigger value="labs" className="flex items-center gap-2">
            <TestTube className="h-4 w-4" />
            <span className="hidden sm:inline">Labs</span>
          </TabsTrigger>
          <TabsTrigger value="radiology" className="flex items-center gap-2">
            <ScanLine className="h-4 w-4" />
            <span className="hidden sm:inline">Radiology</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeType} className="mt-6">
          {currentProviders.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-lg font-semibold mb-2">No providers found</p>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your filters or search query
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {currentProviders.map(renderProviderCard)}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Modals */}
      {selectedProvider && (
        <>
          <SendReferralModal
            isOpen={referralModalOpen}
            onClose={() => setReferralModalOpen(false)}
            providerName={selectedProvider.name}
            providerType={selectedProvider.type}
            providerAddress={`${selectedProvider.address}, ${selectedProvider.city}`}
            isExternal={false}
          />
          <CallInterfaceModal
            isOpen={callModalOpen}
            onClose={() => setCallModalOpen(false)}
            partnerName={selectedProvider.name}
            partnerType={selectedProvider.type}
            partnerPhone={selectedProvider.phone}
          />
          <MessageInterfaceModal
            isOpen={messageModalOpen}
            onClose={() => setMessageModalOpen(false)}
            partnerName={selectedProvider.name}
            partnerType={selectedProvider.type}
          />
          <DirectionsModal
            isOpen={directionsModalOpen}
            onClose={() => setDirectionsModalOpen(false)}
            partnerName={selectedProvider.name}
            partnerAddress={selectedProvider.address}
            partnerCity={selectedProvider.city}
            distance={selectedProvider.distance}
          />
        </>
      )}
    </div>
  );
}
