import { useState } from "react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Video, 
  Home, 
  Building2,
  Search,
  Award,
  Clock,
  Stethoscope
} from "lucide-react";

interface GeneralNurse {
  id: string;
  name: string;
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

interface GeneralNurseDirectoryStepProps {
  onSelectNurse: (nurse: GeneralNurse) => void;
  onBack: () => void;
}

export function GeneralNurseDirectoryStep({
  onSelectNurse,
  onBack
}: GeneralNurseDirectoryStepProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedState, setSelectedState] = useState<string>("all");
  const [availabilityFilter, setAvailabilityFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("availability");

  // Mock general nurse data
  const nurses: GeneralNurse[] = [
    {
      id: "1",
      name: "Nurse Chioma Okafor",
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
      qualifications: ['BSN', 'RN', 'General Nursing'],
      nextAvailable: "Today, 2:00 PM"
    },
    {
      id: "2",
      name: "Nurse Fatima Yusuf",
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
      qualifications: ['BSN', 'RN', 'General Nursing'],
      nextAvailable: "Today, 4:30 PM"
    },
    {
      id: "3",
      name: "Nurse Blessing Adeyemi",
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
      qualifications: ['MSN', 'RN', 'General Nursing'],
      nextAvailable: "Tomorrow, 9:00 AM"
    },
    {
      id: "4",
      name: "Nurse Amaka Eze",
      experience: 10,
      fee: 5500,
      rating: 4.7,
      reviewCount: 134,
      availability: 'available-this-week',
      location: {
        state: "Lagos",
        city: "Lagos",
        area: "Surulere"
      },
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400",
      verified: true,
      consultationModes: ['video', 'home'],
      languages: ['English', 'Igbo'],
      qualifications: ['BSN', 'RN', 'General Nursing'],
      nextAvailable: "Jan 16, 10:00 AM"
    },
    {
      id: "5",
      name: "Nurse Ibrahim Musa",
      experience: 9,
      fee: 4800,
      rating: 4.8,
      reviewCount: 112,
      availability: 'available-today',
      location: {
        state: "Lagos",
        city: "Lagos",
        area: "Yaba"
      },
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400",
      verified: true,
      consultationModes: ['video', 'clinic'],
      languages: ['English', 'Hausa', 'Yoruba'],
      qualifications: ['BSN', 'RN', 'General Nursing', 'First Aid Certified'],
      nextAvailable: "Today, 3:00 PM"
    }
  ];

  // Filter nurses based on search and filters
  const filteredNurses = nurses.filter(nurse => {
    const matchesSearch = nurse.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         nurse.location.area.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesState = selectedState === "all" || nurse.location.state === selectedState;
    const matchesAvailability = availabilityFilter === "all" || nurse.availability === availabilityFilter;
    
    return matchesSearch && matchesState && matchesAvailability;
  }).sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating;
      case "experience":
        return b.experience - a.experience;
      case "fee-low":
        return a.fee - b.fee;
      case "fee-high":
        return b.fee - a.fee;
      default: // availability
        const order = { 'available-today': 0, 'available-tomorrow': 1, 'available-this-week': 2 };
        return order[a.availability] - order[b.availability];
    }
  });

  const getAvailabilityBadge = (availability: string) => {
    switch (availability) {
      case 'available-today':
        return <Badge className="bg-green-500 text-white">Available Today</Badge>;
      case 'available-tomorrow':
        return <Badge className="bg-blue-500 text-white">Available Tomorrow</Badge>;
      default:
        return <Badge variant="outline">This Week</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
          <h2 className="text-2xl font-semibold">General Nurses</h2>
          <p className="text-muted-foreground">
            Browse and select from {filteredNurses.length} available general nurses
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search by name or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Availability" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Availability</SelectItem>
            <SelectItem value="available-today">Available Today</SelectItem>
            <SelectItem value="available-tomorrow">Available Tomorrow</SelectItem>
            <SelectItem value="available-this-week">This Week</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger>
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="availability">Availability</SelectItem>
            <SelectItem value="rating">Rating</SelectItem>
            <SelectItem value="experience">Experience</SelectItem>
            <SelectItem value="fee-low">Price: Low to High</SelectItem>
            <SelectItem value="fee-high">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Nurses List */}
      <div className="max-h-[600px] overflow-y-auto pr-2">
        <div className="space-y-4">
          {filteredNurses.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground">No nurses found matching your criteria</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedState("all");
                    setAvailabilityFilter("all");
                  }}
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          ) : (
            filteredNurses.map((nurse) => (
              <Card 
                key={nurse.id} 
                className="cursor-pointer hover:shadow-md transition-all duration-200 hover:border-primary"
                onClick={() => onSelectNurse(nurse)}
              >
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    {/* Nurse Avatar */}
                    <div className="flex-shrink-0">
                      <Avatar className="h-24 w-24">
                        <AvatarImage src={nurse.image} alt={nurse.name} />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {nurse.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                    </div>

                    {/* Nurse Details */}
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg">{nurse.name}</h3>
                            {nurse.verified && (
                              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                                <Award className="h-3 w-3 mr-1" />
                                Verified
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Stethoscope className="h-4 w-4" />
                            <span>General Nurse • {nurse.experience} years experience</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 mb-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">{nurse.rating}</span>
                            <span className="text-sm text-muted-foreground">({nurse.reviewCount})</span>
                          </div>
                          <p className="text-lg font-semibold text-primary">₦{nurse.fee.toLocaleString()}</p>
                        </div>
                      </div>

                      {/* Qualifications */}
                      <div className="flex flex-wrap gap-2">
                        {nurse.qualifications.map((qual, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {qual}
                          </Badge>
                        ))}
                      </div>

                      {/* Location & Availability */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>{nurse.location.area}, {nurse.location.city}</span>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>{nurse.nextAvailable}</span>
                          </div>
                        </div>
                        {getAvailabilityBadge(nurse.availability)}
                      </div>

                      {/* Consultation Modes */}
                      <div className="flex items-center gap-2">
                        {nurse.consultationModes.includes('video') && (
                          <Badge variant="outline" className="text-xs">
                            <Video className="h-3 w-3 mr-1" />
                            Video
                          </Badge>
                        )}
                        {nurse.consultationModes.includes('home') && (
                          <Badge variant="outline" className="text-xs">
                            <Home className="h-3 w-3 mr-1" />
                            Home Visit
                          </Badge>
                        )}
                        {nurse.consultationModes.includes('clinic') && (
                          <Badge variant="outline" className="text-xs">
                            <Building2 className="h-3 w-3 mr-1" />
                            Clinic
                          </Badge>
                        )}
                      </div>

                      {/* Languages */}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>Languages:</span>
                        <span>{nurse.languages.join(', ')}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      {filteredNurses.length > 0 && (
        <div className="text-center text-sm text-muted-foreground">
          Showing {filteredNurses.length} of {nurses.length} nurses
        </div>
      )}
    </div>
  );
}
