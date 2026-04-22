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
  Filter,
  Search,
  Map,
  CheckCircle2,
  MessageSquare,
  Calendar
} from "lucide-react";
import { CallInterfaceModal } from "./modals/CallInterfaceModal";
import { BookAppointmentModal } from "./modals/BookAppointmentModal";
import { MessageInterfaceModal } from "./modals/MessageInterfaceModal";
import { DirectionsModal } from "./modals/DirectionsModal";
import { MapViewModal } from "./modals/MapViewModal";

type PartnerType = 'hospitals' | 'pharmacies' | 'laboratories' | 'radiology';

interface Partner {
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
  image: string;
  category: PartnerType;
}

const mockPartners = {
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
      image: "https://images.unsplash.com/photo-1749387920079-b065ad55b144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzYwNzA1NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: 'hospitals' as PartnerType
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
      image: "https://images.unsplash.com/photo-1749387920079-b065ad55b144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzYwNzA1NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: 'hospitals' as PartnerType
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
      image: "https://images.unsplash.com/photo-1749387920079-b065ad55b144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzYwNzA1NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: 'hospitals' as PartnerType
    },
    {
      id: 'h4',
      name: "Eko Hospital",
      type: "General Hospital",
      distance: 6.8,
      address: "31 Mobolaji Bank Anthony Way, Ikeja",
      city: "Ikeja",
      state: "Lagos",
      rating: 4.6,
      reviews: 1543,
      services: ["Surgery", "Dental", "Ophthalmology", "Dermatology"],
      isAccredited: true,
      isOpen: true,
      phone: "+234 1 631 5200",
      openHours: "Mon-Sun: 6am-10pm",
      specialties: ["General Surgery", "Eye Care", "Dental Care"],
      image: "https://images.unsplash.com/photo-1749387920079-b065ad55b144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzYwNzA1NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: 'hospitals' as PartnerType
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
      image: "https://images.unsplash.com/photo-1592494645549-b24c87c42151?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMHN0b3JlZnJvbnR8ZW58MXx8fHwxNzYwNzA1NzY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: 'pharmacies' as PartnerType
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
      image: "https://images.unsplash.com/photo-1592494645549-b24c87c42151?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMHN0b3JlZnJvbnR8ZW58MXx8fHwxNzYwNzA1NzY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: 'pharmacies' as PartnerType
    },
    {
      id: 'p3',
      name: "PharmAccess Plus",
      type: "Community Pharmacy",
      distance: 3.5,
      address: "18 Ogudu Road, Ojota",
      city: "Ojota",
      state: "Lagos",
      rating: 4.5,
      reviews: 289,
      services: ["Prescription", "OTC", "Medical Supplies", "First Aid"],
      isAccredited: true,
      isOpen: true,
      phone: "+234 803 456 7890",
      openHours: "Mon-Sun: 7am-10pm",
      specialties: ["Medical Supplies", "First Aid Training"],
      image: "https://images.unsplash.com/photo-1592494645549-b24c87c42151?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMHN0b3JlZnJvbnR8ZW58MXx8fHwxNzYwNzA1NzY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: 'pharmacies' as PartnerType
    }
  ],
  laboratories: [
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
      image: "https://images.unsplash.com/photo-1614308456595-a59d48697ea8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwbGFib3JhdG9yeXxlbnwxfHx8fDE3NjA2MTY4MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: 'laboratories' as PartnerType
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
      image: "https://images.unsplash.com/photo-1614308456595-a59d48697ea8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwbGFib3JhdG9yeXxlbnwxfHx8fDE3NjA2MTY4MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: 'laboratories' as PartnerType
    },
    {
      id: 'l3',
      name: "Synlab Nigeria",
      type: "Medical Laboratory",
      distance: 5.5,
      address: "12 Idejo Street, Victoria Island",
      city: "Victoria Island",
      state: "Lagos",
      rating: 4.7,
      reviews: 534,
      services: ["Blood Tests", "DNA Tests", "Drug Tests", "Wellness Screening"],
      isAccredited: true,
      isOpen: true,
      phone: "+234 1 270 0909",
      openHours: "Mon-Sat: 7am-7pm",
      specialties: ["DNA Testing", "Wellness Programs", "Corporate Screening"],
      image: "https://images.unsplash.com/photo-1614308456595-a59d48697ea8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwbGFib3JhdG9yeXxlbnwxfHx8fDE3NjA2MTY4MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: 'laboratories' as PartnerType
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
      image: "https://images.unsplash.com/photo-1758206523830-a5b8afb372a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWRpb2xvZ3klMjBpbWFnaW5nJTIwY2VudGVyfGVufDF8fHx8MTc2MDcwNTc2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      category: 'radiology' as PartnerType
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
      image: "https://images.unsplash.com/photo-1758206523830-a5b8afb372a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWRpb2xvZ3klMjBpbWFnaW5nJTIwY2VudGVyfGVufDF8fHx8MTc2MDcwNTc2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      category: 'radiology' as PartnerType
    },
    {
      id: 'r3',
      name: "Vista Radiology",
      type: "Advanced Imaging Center",
      distance: 6.1,
      address: "34 Awolowo Way, Ikeja",
      city: "Ikeja",
      state: "Lagos",
      rating: 4.9,
      reviews: 623,
      services: ["MRI", "CT Scan", "PET Scan", "Digital X-Ray", "Fluoroscopy"],
      isAccredited: true,
      isOpen: true,
      phone: "+234 1 632 0000",
      openHours: "Mon-Sat: 7am-7pm",
      specialties: ["PET/CT Imaging", "Brain & Spine MRI", "Cancer Imaging"],
      image: "https://images.unsplash.com/photo-1758206523830-a5b8afb372a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWRpb2xvZ3klMjBpbWFnaW5nJTIwY2VudGVyfGVufDF8fHx8MTc2MDcwNTc2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      category: 'radiology' as PartnerType
    }
  ]
};

export function VardMDPartners() {
  const [activeTab, setActiveTab] = useState<PartnerType>('hospitals');
  const [searchQuery, setSearchQuery] = useState('');
  const [distanceFilter, setDistanceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('nearest');
  const [showMap, setShowMap] = useState(false);
  
  // Modal states
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [directionsModalOpen, setDirectionsModalOpen] = useState(false);
  const [mapViewModalOpen, setMapViewModalOpen] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);

  const getFilteredPartners = (partners: Partner[]) => {
    let filtered = [...partners];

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
      case 'open':
        filtered.sort((a, b) => (b.isOpen ? 1 : 0) - (a.isOpen ? 1 : 0));
        break;
    }

    return filtered;
  };

  const handleCall = (partner: Partner) => {
    setSelectedPartner(partner);
    setCallModalOpen(true);
  };

  const handleBookAppointment = (partner: Partner) => {
    setSelectedPartner(partner);
    setAppointmentModalOpen(true);
  };

  const handleMessage = (partner: Partner) => {
    setSelectedPartner(partner);
    setMessageModalOpen(true);
  };

  const handleDirections = (partner: Partner) => {
    setSelectedPartner(partner);
    setDirectionsModalOpen(true);
  };

  const handleMapView = () => {
    const allPartners = [
      ...mockPartners.hospitals,
      ...mockPartners.pharmacies,
      ...mockPartners.laboratories,
      ...mockPartners.radiology
    ];
    setMapViewModalOpen(true);
  };

  const renderPartnerCard = (partner: Partner) => (
    <Card key={partner.id} className="hover:shadow-lg transition-all duration-200">
      <CardContent className="p-0">
        {/* Partner Image */}
        <div className="relative h-48 w-full">
          <ImageWithFallback
            src={partner.image}
            alt={partner.name}
            className="w-full h-full object-cover rounded-t-lg"
          />
          <div className="absolute top-3 right-3">
            <Badge variant={partner.isOpen ? "default" : "secondary"} className="shadow-lg">
              {partner.isOpen ? "Open Now" : "Closed"}
            </Badge>
          </div>
          <div className="absolute top-3 left-3">
            <Badge className="bg-green-500 text-white shadow-lg">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              VardMD Accredited
            </Badge>
          </div>
        </div>

        {/* Partner Details */}
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-1">{partner.name}</h3>
          <p className="text-sm text-muted-foreground mb-3">{partner.type}</p>

          {/* Distance & Address */}
          <div className="space-y-2 mb-3">
            <div className="flex items-center gap-2 text-sm">
              <Navigation className="h-4 w-4 text-blue-600" />
              <span className="font-semibold text-blue-600">{partner.distance} km away</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span className="line-clamp-1">{partner.address}, {partner.city}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{partner.openHours}</span>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{partner.rating}</span>
            </div>
            <span className="text-sm text-muted-foreground">({partner.reviews} reviews)</span>
          </div>

          {/* Services */}
          <div className="mb-4">
            <p className="text-xs text-muted-foreground mb-2">Services:</p>
            <div className="flex flex-wrap gap-1">
              {partner.services.slice(0, 3).map((service, idx) => (
                <Badge key={idx} variant="outline" className="text-xs">
                  {service}
                </Badge>
              ))}
              {partner.services.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{partner.services.length - 3}
                </Badge>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2">
            <Button 
              size="sm" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => handleCall(partner)}
            >
              <Phone className="h-4 w-4 mr-1" />
              Call
            </Button>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleBookAppointment(partner)}
            >
              <Calendar className="h-4 w-4 mr-1" />
              Book
            </Button>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleMessage(partner)}
            >
              <MessageSquare className="h-4 w-4 mr-1" />
              Message
            </Button>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleDirections(partner)}
            >
              <Navigation className="h-4 w-4 mr-1" />
              Directions
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const currentPartners = getFilteredPartners(mockPartners[activeTab]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold mb-2">VardMD Partners</h1>
        <p className="text-muted-foreground">
          Discover verified and accredited medical service providers near you
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            {/* Distance Filter */}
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

            {/* Sort By */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nearest">Nearest First</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="open">Open Now</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Map Toggle */}
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {currentPartners.length} {activeTab}
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={handleMapView}
            >
              <Map className="h-4 w-4 mr-2" />
              View on Map
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as PartnerType)}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="hospitals" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            <span className="hidden sm:inline">Hospitals</span>
          </TabsTrigger>
          <TabsTrigger value="pharmacies" className="flex items-center gap-2">
            <Pill className="h-4 w-4" />
            <span className="hidden sm:inline">Pharmacies</span>
          </TabsTrigger>
          <TabsTrigger value="laboratories" className="flex items-center gap-2">
            <TestTube className="h-4 w-4" />
            <span className="hidden sm:inline">Laboratories</span>
          </TabsTrigger>
          <TabsTrigger value="radiology" className="flex items-center gap-2">
            <ScanLine className="h-4 w-4" />
            <span className="hidden sm:inline">Radiology</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {currentPartners.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-semibold mb-2">No partners found</p>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your filters or search query
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {currentPartners.map(renderPartnerCard)}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Modals */}
      {selectedPartner && (
        <>
          <CallInterfaceModal
            isOpen={callModalOpen}
            onClose={() => setCallModalOpen(false)}
            partnerName={selectedPartner.name}
            partnerType={selectedPartner.type}
            partnerPhone={selectedPartner.phone}
          />
          <BookAppointmentModal
            isOpen={appointmentModalOpen}
            onClose={() => setAppointmentModalOpen(false)}
            partnerName={selectedPartner.name}
            partnerType={selectedPartner.type}
            partnerAddress={`${selectedPartner.address}, ${selectedPartner.city}`}
          />
          <MessageInterfaceModal
            isOpen={messageModalOpen}
            onClose={() => setMessageModalOpen(false)}
            partnerName={selectedPartner.name}
            partnerType={selectedPartner.type}
          />
          <DirectionsModal
            isOpen={directionsModalOpen}
            onClose={() => setDirectionsModalOpen(false)}
            partnerName={selectedPartner.name}
            partnerAddress={selectedPartner.address}
            partnerCity={selectedPartner.city}
            distance={selectedPartner.distance}
          />
        </>
      )}
      
      <MapViewModal
        isOpen={mapViewModalOpen}
        onClose={() => setMapViewModalOpen(false)}
        partners={[
          ...mockPartners.hospitals,
          ...mockPartners.pharmacies,
          ...mockPartners.laboratories,
          ...mockPartners.radiology
        ]}
        onSelectPartner={(partner) => {
          setSelectedPartner(partner);
        }}
      />
    </div>
  );
}
