import { useState } from "react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Calendar, 
  Video, 
  Home, 
  Building2,
  Search,
  Filter,
  List,
  Map as MapIcon,
  CheckCircle2,
  Award,
  Clock
} from "lucide-react";
import { NurseSpecialty } from "./NurseSpecialistCategoryStep";

interface Nurse {
  id: string;
  name: string;
  specialty: NurseSpecialty;
  specialtyTitle: string;
  experience: number;
  fee: number;
  rating: number;
  reviewCount: number;
  availability: 'available-today' | 'available-tomorrow' | 'available-this-week';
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
  nextAvailable: string;
}

interface NurseDirectoryStepProps {
  specialty: NurseSpecialty;
  specialtyTitle: string;
  onSelectNurse: (nurse: Nurse) => void;
  onBack: () => void;
}

export function NurseDirectoryStep({
  specialty,
  specialtyTitle,
  onSelectNurse,
  onBack
}: NurseDirectoryStepProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [selectedState, setSelectedState] = useState<string>("all");
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [availabilityFilter, setAvailabilityFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("availability");
  const [showFilters, setShowFilters] = useState(false);

  // Mock nurse data
  const nurses: Nurse[] = [
    {
      id: "1",
      name: "Nurse Chioma Okafor",
      specialty: specialty,
      specialtyTitle: specialtyTitle,
      experience: 12,
      fee: 5000,
      rating: 4.9,
      reviewCount: 156,
      availability: 'available-today',
      location: {
        state: "Lagos",
        city: "Lagos",
        area: "Lekki Phase 1"
      },
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",
      verified: true,
      consultationModes: ['video', 'home', 'clinic'],
      languages: ['English', 'Igbo', 'Yoruba'],
      qualifications: ['BSN', 'RN', 'ACLS Certified'],
      nextAvailable: "Today, 2:00 PM"
    },
    {
      id: "2",
      name: "Nurse Fatima Yusuf",
      specialty: specialty,
      specialtyTitle: specialtyTitle,
      experience: 8,
      fee: 4500,
      rating: 4.8,
      reviewCount: 98,
      availability: 'available-today',
      location: {
        state: "Lagos",
        city: "Lagos",
        area: "Victoria Island"
      },
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400",
      verified: true,
      consultationModes: ['video', 'clinic'],
      languages: ['English', 'Hausa'],
      qualifications: ['BSN', 'RN', 'Pediatric Specialist'],
      nextAvailable: "Today, 4:30 PM"
    },
    {
      id: "3",
      name: "Nurse Blessing Adeyemi",
      specialty: specialty,
      specialtyTitle: specialtyTitle,
      experience: 15,
      fee: 6000,
      rating: 5.0,
      reviewCount: 203,
      availability: 'available-tomorrow',
      location: {
        state: "Lagos",
        city: "Lagos",
        area: "Ikeja"
      },
      image: "https://images.unsplash.com/photo-1638202993928-7267aad84c31?w=400",
      verified: true,
      consultationModes: ['video', 'home', 'clinic'],
      languages: ['English', 'Yoruba'],
      qualifications: ['MSN', 'RN', 'Critical Care Certified'],
      nextAvailable: "Tomorrow, 9:00 AM"
    },
    {
      id: "4",
      name: "Nurse Amaka Eze",
      specialty: specialty,
      specialtyTitle: specialtyTitle,
      experience: 10,
      fee: 5500,
      rating: 4.7,
      reviewCount: 134,
      availability: 'available-this-week',
      location: {
        state: "Lagos",
        city: "Lagos",
        area: "Ajah"
      },
      image: "https://images.unsplash.com/photo-1584467735871-8e85353a8413?w=400",
      verified: true,
      consultationModes: ['video', 'home'],
      languages: ['English', 'Igbo'],
      qualifications: ['BSN', 'RN', 'Geriatric Specialist'],
      nextAvailable: "Wed, Oct 8, 10:00 AM"
    }
  ];

  const getAvailabilityBadge = (availability: Nurse['availability']) => {
    switch (availability) {
      case 'available-today':
        return <Badge className="bg-green-100 text-green-700 border-green-300">Available Today</Badge>;
      case 'available-tomorrow':
        return <Badge className="bg-blue-100 text-blue-700 border-blue-300">Available Tomorrow</Badge>;
      case 'available-this-week':
        return <Badge variant="outline">This Week</Badge>;
    }
  };

  const getModeIcon = (mode: 'video' | 'home' | 'clinic') => {
    switch (mode) {
      case 'video':
        return <Video className="h-4 w-4" />;
      case 'home':
        return <Home className="h-4 w-4" />;
      case 'clinic':
        return <Building2 className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl">{specialtyTitle}s</h2>
        <p className="text-muted-foreground">
          Browse and select from our verified {specialtyTitle.toLowerCase()}s
        </p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-4 w-4" />
            Filters
          </Button>
          <div className="hidden md:flex border rounded-lg">
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="rounded-r-none"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'map' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('map')}
              className="rounded-l-none"
            >
              <MapIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Expandable Filters */}
        {showFilters && (
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-sm mb-2 block">State</label>
                  <Select value={selectedState} onValueChange={setSelectedState}>
                    <SelectTrigger>
                      <SelectValue placeholder="All States" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All States</SelectItem>
                      <SelectItem value="lagos">Lagos</SelectItem>
                      <SelectItem value="abuja">Abuja</SelectItem>
                      <SelectItem value="rivers">Rivers</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm mb-2 block">City</label>
                  <Select value={selectedCity} onValueChange={setSelectedCity}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Cities" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Cities</SelectItem>
                      <SelectItem value="lagos">Lagos</SelectItem>
                      <SelectItem value="ikeja">Ikeja</SelectItem>
                      <SelectItem value="lekki">Lekki</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm mb-2 block">Availability</label>
                  <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any Time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any Time</SelectItem>
                      <SelectItem value="today">Available Today</SelectItem>
                      <SelectItem value="tomorrow">Available Tomorrow</SelectItem>
                      <SelectItem value="this-week">This Week</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm mb-2 block">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="availability">Availability</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="experience">Most Experienced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Nurses List */}
      {viewMode === 'list' && (
        <div className="max-h-[600px] overflow-y-auto pr-2">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {nurses.map((nurse) => (
              <Card key={nurse.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="relative flex-shrink-0">
                      <img 
                        src={nurse.image} 
                        alt={nurse.name}
                        className="w-24 h-24 rounded-lg object-cover"
                      />
                      {nurse.verified && (
                        <div className="absolute -top-1 -right-1 bg-blue-600 rounded-full p-1">
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 space-y-3">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold">{nurse.name}</h3>
                            <p className="text-sm text-muted-foreground">{nurse.specialtyTitle}</p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-semibold">{nurse.rating}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              ({nurse.reviewCount} reviews)
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <Badge variant="outline" className="gap-1">
                            <Award className="h-3 w-3" />
                            {nurse.experience}+ years
                          </Badge>
                          {getAvailabilityBadge(nurse.availability)}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{nurse.location.area}, {nurse.location.city}</span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>Next available: {nurse.nextAvailable}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {nurse.consultationModes.map((mode) => (
                          <div 
                            key={mode}
                            className="flex items-center gap-1 px-2 py-1 bg-muted rounded text-xs"
                          >
                            {getModeIcon(mode)}
                            <span className="capitalize">{mode}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t">
                        <div>
                          <span className="text-sm text-muted-foreground">Session Fee</span>
                          <p className="font-semibold">₦{nurse.fee.toLocaleString()}</p>
                        </div>
                        <Button onClick={() => onSelectNurse(nurse)}>
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Map View (Placeholder) */}
      {viewMode === 'map' && (
        <Card className="h-96">
          <CardContent className="p-6 h-full flex items-center justify-center">
            <div className="text-center space-y-3">
              <MapIcon className="h-12 w-12 mx-auto text-muted-foreground" />
              <div>
                <h3 className="font-semibold">Map View</h3>
                <p className="text-sm text-muted-foreground">
                  Interactive map view coming soon
                </p>
              </div>
              <Button variant="outline" onClick={() => setViewMode('list')}>
                Switch to List View
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
