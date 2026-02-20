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
  Send,
  UserPlus,
  MessageSquare,
  AlertCircle
} from "lucide-react";
import { SendReferralModal } from "./modals/SendReferralModal";
import { InviteToVardMDModal } from "./modals/InviteToVardMDModal";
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
  isOpen: boolean;
  phone: string;
  openHours: string;
  specialties?: string[];
  image: string;
}

const mockProviders = {
  hospitals: [
    {
      id: 'h1',
      name: "Mainland Medical Centre",
      type: "General Hospital",
      distance: 1.8,
      address: "15 Obafemi Awolowo Way, Ikeja",
      city: "Ikeja",
      state: "Lagos",
      rating: 4.5,
      reviews: 456,
      services: ["Emergency", "Surgery", "Outpatient", "Inpatient"],
      isOpen: true,
      phone: "+234 803 123 4567",
      openHours: "Mon-Sun: 7am-10pm",
      specialties: ["General Practice", "Emergency Care"],
      image: "https://images.unsplash.com/photo-1749387920079-b065ad55b144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzYwNzA1NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 'h2',
      name: "City View Clinic",
      type: "Private Clinic",
      distance: 3.2,
      address: "42 Allen Avenue, Ikeja",
      city: "Ikeja",
      state: "Lagos",
      rating: 4.3,
      reviews: 234,
      services: ["Consultation", "Laboratory", "Pharmacy"],
      isOpen: true,
      phone: "+234 805 234 5678",
      openHours: "Mon-Sat: 8am-6pm",
      specialties: ["Family Medicine", "Pediatrics"],
      image: "https://images.unsplash.com/photo-1749387920079-b065ad55b144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzYwNzA1NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 'h3',
      name: "Premier Health Hospital",
      type: "Multi-Specialty Hospital",
      distance: 5.5,
      address: "78 Ikorodu Road, Maryland",
      city: "Maryland",
      state: "Lagos",
      rating: 4.4,
      reviews: 567,
      services: ["Surgery", "Radiology", "Laboratory", "ICU"],
      isOpen: true,
      phone: "+234 807 345 6789",
      openHours: "24/7",
      specialties: ["Surgery", "Internal Medicine", "Radiology"],
      image: "https://images.unsplash.com/photo-1749387920079-b065ad55b144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzYwNzA1NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ],
  pharmacies: [
    {
      id: 'p1',
      name: "Green Cross Pharmacy",
      type: "Community Pharmacy",
      distance: 0.8,
      address: "5 Medical Road, Ikeja",
      city: "Ikeja",
      state: "Lagos",
      rating: 4.2,
      reviews: 189,
      services: ["Prescription", "OTC", "Consultation"],
      isOpen: true,
      phone: "+234 802 456 7890",
      openHours: "Mon-Sat: 8am-8pm",
      specialties: ["Prescription Dispensing", "Health Consultation"],
      image: "https://images.unsplash.com/photo-1592494645549-b24c87c42151?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMHN0b3JlZnJvbnR8ZW58MXx8fHwxNzYwNzA1NzY3fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 'p2',
      name: "Wellness Pharmacy",
      type: "Retail Pharmacy",
      distance: 2.3,
      address: "23 Opebi Road, Ikeja",
      city: "Ikeja",
      state: "Lagos",
      rating: 4.0,
      reviews: 145,
      services: ["Prescription", "OTC", "Diabetes Care"],
      isOpen: true,
      phone: "+234 809 567 8901",
      openHours: "Mon-Sun: 7am-9pm",
      specialties: ["Chronic Disease Management"],
      image: "https://images.unsplash.com/photo-1592494645549-b24c87c42151?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMHN0b3JlZnJvbnR8ZW58MXx8fHwxNzYwNzA1NzY3fDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ],
  labs: [
    {
      id: 'l1',
      name: "Alpha Diagnostics",
      type: "Medical Laboratory",
      distance: 2.5,
      address: "34 Medical Avenue, Ikeja",
      city: "Ikeja",
      state: "Lagos",
      rating: 4.4,
      reviews: 312,
      services: ["Blood Tests", "Urinalysis", "Stool Analysis"],
      isOpen: true,
      phone: "+234 803 678 9012",
      openHours: "Mon-Sat: 7am-5pm",
      specialties: ["Clinical Chemistry", "Hematology"],
      image: "https://images.unsplash.com/photo-1614308456595-a59d48697ea8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwbGFib3JhdG9yeXxlbnwxfHx8fDE3NjA2MTY4MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 'l2',
      name: "MediLab Centre",
      type: "Diagnostic Laboratory",
      distance: 4.1,
      address: "67 Lagos-Abeokuta Expressway",
      city: "Agege",
      state: "Lagos",
      rating: 4.2,
      reviews: 234,
      services: ["Blood Tests", "Microbiology", "Serology"],
      isOpen: true,
      phone: "+234 806 789 0123",
      openHours: "Mon-Fri: 7am-6pm",
      specialties: ["Microbiology", "Immunology"],
      image: "https://images.unsplash.com/photo-1614308456595-a59d48697ea8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwbGFib3JhdG9yeXxlbnwxfHx8fDE3NjA2MTY4MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ],
  radiology: [
    {
      id: 'r1',
      name: "Scan Plus Imaging",
      type: "Imaging Center",
      distance: 3.3,
      address: "19 Hospital Road, Ikeja",
      city: "Ikeja",
      state: "Lagos",
      rating: 4.5,
      reviews: 278,
      services: ["X-Ray", "Ultrasound", "CT Scan"],
      isOpen: true,
      phone: "+234 804 890 1234",
      openHours: "Mon-Sat: 8am-6pm",
      specialties: ["General Radiology", "Ultrasound"],
      image: "https://images.unsplash.com/photo-1758206523830-a5b8afb372a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWRpb2xvZ3klMjBpbWFnaW5nJTIwY2VudGVyfGVufDF8fHx8MTc2MDcwNTc2N3ww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 'r2',
      name: "Advanced Imaging Centre",
      type: "Radiology Center",
      distance: 5.8,
      address: "91 Ikorodu Road, Palmgrove",
      city: "Palmgrove",
      state: "Lagos",
      rating: 4.3,
      reviews: 198,
      services: ["X-Ray", "MRI", "CT Scan", "Mammography"],
      isOpen: true,
      phone: "+234 808 901 2345",
      openHours: "Mon-Sat: 7am-7pm",
      specialties: ["MRI", "CT Imaging"],
      image: "https://images.unsplash.com/photo-1758206523830-a5b8afb372a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWRpb2xvZ3klMjBpbWFnaW5nJTIwY2VudGVyfGVufDF8fHx8MTc2MDcwNTc2N3ww&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ]
};

export function NonVardMDPartnersNearYou() {
  const [activeType, setActiveType] = useState<ProviderType>('hospitals');
  const [searchQuery, setSearchQuery] = useState('');
  const [distanceFilter, setDistanceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('nearest');

  // Modal states
  const [referralModalOpen, setReferralModalOpen] = useState(false);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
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

  const handleInvite = (provider: Provider) => {
    setSelectedProvider(provider);
    setInviteModalOpen(true);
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
    <Card key={provider.id} className="hover:shadow-lg transition-all duration-200 border-2 border-amber-200 dark:border-amber-800">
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
            <Badge className="bg-amber-500 text-white shadow-lg">
              <AlertCircle className="h-3 w-3 mr-1" />
              External Provider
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
              <Navigation className="h-4 w-4 text-amber-600" />
              <span className="font-semibold text-amber-600">{provider.distance} km away</span>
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
          </div>

          {/* Services */}
          <div className="mb-4">
            <p className="text-xs text-muted-foreground mb-2">Services:</p>
            <div className="flex flex-wrap gap-1">
              {provider.services.slice(0, 3).map((service, idx) => (
                <Badge key={idx} variant="outline" className="text-xs">
                  {service}
                </Badge>
              ))}
            </div>
          </div>

          {/* Notice */}
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-2 mb-3">
            <p className="text-xs text-amber-800 dark:text-amber-200">
              <AlertCircle className="h-3 w-3 inline mr-1" />
              Not VardMD affiliated. Referrals tagged as external.
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <Button 
                size="sm" 
                className="bg-amber-600 hover:bg-amber-700"
                onClick={() => handleSendReferral(provider)}
              >
                <Send className="h-4 w-4 mr-1" />
                Refer
              </Button>
              <Button 
                size="sm" 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => handleInvite(provider)}
              >
                <UserPlus className="h-4 w-4 mr-1" />
                Invite
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => handleCall(provider)}
              >
                <Phone className="h-3 w-3" />
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => handleMessage(provider)}
              >
                <MessageSquare className="h-3 w-3" />
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => handleDirections(provider)}
              >
                <Navigation className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const currentProviders = getFilteredProviders(mockProviders[activeType]);

  return (
    <div className="space-y-6">
      {/* Info Banner */}
      <Card className="border-2 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30">
        <CardContent className="p-4">
          <p className="text-sm text-blue-900 dark:text-blue-100">
            <AlertCircle className="h-4 w-4 inline mr-2" />
            These providers are not affiliated with VardMD. You can still send patient referrals, but they will be tagged as "External Provider". 
            Consider inviting them to join the VardMD network for seamless collaboration.
          </p>
        </CardContent>
      </Card>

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
              Showing {currentProviders.length} non-VardMD {activeType}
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
            isExternal={true}
          />
          <InviteToVardMDModal
            isOpen={inviteModalOpen}
            onClose={() => setInviteModalOpen(false)}
            providerName={selectedProvider.name}
            providerType={selectedProvider.type}
            providerAddress={`${selectedProvider.address}, ${selectedProvider.city}`}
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
