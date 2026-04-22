import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Badge } from "../../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  Search, 
  Filter, 
  MapPin, 
  Star, 
  Clock, 
  CheckCircle, 
  Heart, 
  Users, 
  Home,
  Hospital,
  Baby,
  Shield,
  Calendar,
  ArrowLeft,
  List as ListIcon,
  Map as MapIcon,
  Eye,
  Briefcase
} from "lucide-react";

export interface Caregiver {
  id: string;
  name: string;
  profilePhoto: string;
  verified: boolean;
  specialization: string[];
  experience: number;
  hourlyRate: number;
  dailyRate: number;
  weeklyRate: number;
  rating: number;
  reviewCount: number;
  availability: 'available_now' | 'available_this_week' | 'limited' | 'fully_booked';
  location: {
    city: string;
    state: string;
    lga: string;
  };
  languages: string[];
  services: string[];
  bio: string;
  active: boolean;
}

interface CaregiverDirectoryStepProps {
  selectedCaregiverType: string;
  onSelectCaregiver: (caregiver: Caregiver) => void;
  onBack: () => void;
}

export function CaregiverDirectoryStep({ 
  selectedCaregiverType,
  onSelectCaregiver,
  onBack
}: CaregiverDirectoryStepProps) {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    location: 'all',
    rating: 'all',
    availability: 'all',
    specialization: 'all'
  });

  // Mock caregiver data with Nigerian names and locations
  const caregivers: Caregiver[] = [
    {
      id: '1',
      name: 'Ngozi Okonkwo',
      profilePhoto: 'https://images.unsplash.com/photo-1616291446004-b89a8453561c?w=400',
      verified: true,
      specialization: ['Elderly Care', 'Post-Surgery Recovery'],
      experience: 8,
      hourlyRate: 3500,
      dailyRate: 20000,
      weeklyRate: 120000,
      rating: 4.9,
      reviewCount: 127,
      availability: 'available_now',
      location: {
        city: 'Lagos',
        state: 'Lagos',
        lga: 'Ikeja'
      },
      languages: ['English', 'Igbo', 'Yoruba'],
      services: ['Personal Care', 'Medication Management', 'Mobility Support', 'Meal Preparation'],
      bio: 'Experienced caregiver with 8+ years specializing in elderly care and post-surgical recovery. Compassionate, reliable, and professionally trained.',
      active: true
    },
    {
      id: '1a',
      name: 'Grace Adeleke',
      profilePhoto: 'https://images.unsplash.com/photo-1559154352-06e29e1e11aa?w=400',
      verified: true,
      specialization: ['Registered Nurse', 'Home Health'],
      experience: 12,
      hourlyRate: 5000,
      dailyRate: 35000,
      weeklyRate: 200000,
      rating: 5.0,
      reviewCount: 189,
      availability: 'available_this_week',
      location: {
        city: 'Lagos',
        state: 'Lagos',
        lga: 'Lekki'
      },
      languages: ['English', 'Yoruba'],
      services: ['Vital Signs Monitoring', 'Wound Care', 'Medication Administration', 'IV Therapy', 'Post-Surgical Care'],
      bio: 'Licensed registered nurse with 12+ years experience in home healthcare. Specialized in post-operative care, chronic disease management, and elderly care.',
      active: true
    },
    {
      id: '1b',
      name: 'Chioma Nnamdi',
      profilePhoto: 'https://images.unsplash.com/photo-1758204054877-fb1c7ba85ea1?w=400',
      verified: true,
      specialization: ['Pediatric Nurse', 'Childcare'],
      experience: 7,
      hourlyRate: 4500,
      dailyRate: 30000,
      weeklyRate: 170000,
      rating: 4.9,
      reviewCount: 134,
      availability: 'available_now',
      location: {
        city: 'Lagos',
        state: 'Lagos',
        lga: 'Victoria Island'
      },
      languages: ['English', 'Igbo'],
      services: ['Newborn Care', 'Pediatric Assessment', 'Immunization Support', 'Child Health Monitoring'],
      bio: 'Certified pediatric nurse specializing in infant and child care. Experienced with premature babies, special needs children, and routine pediatric care.',
      active: true
    },
    {
      id: '1c',
      name: 'Aminat Yusuf',
      profilePhoto: 'https://images.unsplash.com/photo-1758691463605-f4a3a92d6d37?w=400',
      verified: true,
      specialization: ['Nursing Assistant', 'Geriatric Care'],
      experience: 9,
      hourlyRate: 3800,
      dailyRate: 24000,
      weeklyRate: 140000,
      rating: 4.8,
      reviewCount: 156,
      availability: 'available_now',
      location: {
        city: 'Abuja',
        state: 'FCT',
        lga: 'Garki'
      },
      languages: ['English', 'Hausa', 'Yoruba'],
      services: ['Personal Care', 'Mobility Assistance', 'Medication Reminders', 'Health Monitoring'],
      bio: 'Experienced nursing assistant with focus on geriatric care. Compassionate and patient with elderly patients, including those with dementia and mobility issues.',
      active: true
    },
    {
      id: '2',
      name: 'Fatima Abubakar',
      profilePhoto: 'https://images.unsplash.com/photo-1649751361457-01d3a696c7e6?w=400',
      verified: true,
      specialization: ['Disability Support', 'Palliative Care'],
      experience: 6,
      hourlyRate: 3000,
      dailyRate: 18000,
      weeklyRate: 100000,
      rating: 4.8,
      reviewCount: 94,
      availability: 'available_this_week',
      location: {
        city: 'Abuja',
        state: 'FCT',
        lga: 'Garki'
      },
      languages: ['English', 'Hausa'],
      services: ['Disability Support', 'Palliative Care', 'Companionship', 'Physical Therapy Support'],
      bio: 'Dedicated caregiver specializing in disability support and palliative care. Trained in physical therapy assistance and emotional support.',
      active: true
    },
    {
      id: '3',
      name: 'Chinedu Okeke',
      profilePhoto: 'https://images.unsplash.com/photo-1666887360742-974c8fce8e6b?w=400',
      verified: true,
      specialization: ['Childcare', 'Special Needs'],
      experience: 5,
      hourlyRate: 2500,
      dailyRate: 15000,
      weeklyRate: 85000,
      rating: 4.7,
      reviewCount: 68,
      availability: 'available_this_week',
      location: {
        city: 'Lagos',
        state: 'Lagos',
        lga: 'Victoria Island'
      },
      languages: ['English', 'Igbo'],
      services: ['Childcare', 'Special Needs Support', 'Educational Support', 'Behavioral Assistance'],
      bio: 'Patient and caring professional with experience in childcare and special needs support. Committed to providing safe and nurturing care.',
      active: true
    },
    {
      id: '4',
      name: 'Adebayo Ogunleye',
      profilePhoto: 'https://images.unsplash.com/photo-1548781644-08a0b5edc1e6?w=400',
      verified: true,
      specialization: ['Elderly Care', 'Alzheimer\'s/Dementia'],
      experience: 10,
      hourlyRate: 4000,
      dailyRate: 25000,
      weeklyRate: 140000,
      rating: 5.0,
      reviewCount: 156,
      availability: 'limited',
      location: {
        city: 'Lagos',
        state: 'Lagos',
        lga: 'Lekki'
      },
      languages: ['English', 'Yoruba'],
      services: ['Memory Care', 'Personal Care', 'Safety Supervision', 'Activities of Daily Living'],
      bio: 'Highly experienced caregiver specializing in Alzheimer\'s and dementia care. Known for patience, empathy, and professional excellence.',
      active: true
    },
    {
      id: '5',
      name: 'Blessing Eze',
      profilePhoto: 'https://images.unsplash.com/photo-1650784854452-6f18e97221f4?w=400',
      verified: true,
      specialization: ['Post-Hospital Care', 'Wound Care'],
      experience: 7,
      hourlyRate: 3500,
      dailyRate: 22000,
      weeklyRate: 130000,
      rating: 4.9,
      reviewCount: 112,
      availability: 'available_now',
      location: {
        city: 'Port Harcourt',
        state: 'Rivers',
        lga: 'Port Harcourt'
      },
      languages: ['English', 'Igbo'],
      services: ['Post-Surgery Care', 'Wound Dressing', 'Medication Administration', 'Mobility Assistance'],
      bio: 'Skilled caregiver with extensive post-hospital care experience. Certified in wound care and medication management.',
      active: true
    },
    {
      id: '6',
      name: 'Maryam Ibrahim',
      profilePhoto: 'https://images.unsplash.com/photo-1616291446004-b89a8453561c?w=400',
      verified: true,
      specialization: ['Family Support', 'Companionship'],
      experience: 4,
      hourlyRate: 2000,
      dailyRate: 12000,
      weeklyRate: 70000,
      rating: 4.6,
      reviewCount: 43,
      availability: 'available_now',
      location: {
        city: 'Abuja',
        state: 'FCT',
        lga: 'Wuse'
      },
      languages: ['English', 'Hausa', 'Yoruba'],
      services: ['Companionship', 'Light Housekeeping', 'Meal Preparation', 'Emotional Support'],
      bio: 'Warm and friendly caregiver providing companionship and emotional support. Dedicated to improving quality of life for seniors.',
      active: true
    },
    {
      id: '7',
      name: 'Oluwatoyin Bello',
      profilePhoto: 'https://images.unsplash.com/photo-1758887248912-03a0c34a2f41?w=400',
      verified: true,
      specialization: ['Critical Care Nurse', 'ICU Support'],
      experience: 11,
      hourlyRate: 5500,
      dailyRate: 38000,
      weeklyRate: 220000,
      rating: 5.0,
      reviewCount: 201,
      availability: 'limited',
      location: {
        city: 'Lagos',
        state: 'Lagos',
        lga: 'Ikeja'
      },
      languages: ['English', 'Yoruba'],
      services: ['Intensive Monitoring', 'Critical Care', 'Ventilator Management', 'Emergency Response'],
      bio: 'Highly skilled critical care nurse with extensive ICU experience. Available for high-acuity home care patients requiring intensive monitoring and advanced nursing care.',
      active: true
    },
    {
      id: '8',
      name: 'Emeka Obi',
      profilePhoto: 'https://images.unsplash.com/photo-1612943733919-f9661f1331f5?w=400',
      verified: true,
      specialization: ['Mental Health Nurse', 'Psychiatric Care'],
      experience: 8,
      hourlyRate: 4800,
      dailyRate: 32000,
      weeklyRate: 180000,
      rating: 4.9,
      reviewCount: 98,
      availability: 'available_this_week',
      location: {
        city: 'Port Harcourt',
        state: 'Rivers',
        lga: 'Port Harcourt'
      },
      languages: ['English', 'Igbo'],
      services: ['Mental Health Assessment', 'Behavioral Support', 'Medication Management', 'Crisis Intervention'],
      bio: 'Certified mental health nurse with expertise in psychiatric care and behavioral health. Compassionate care for patients with mental health conditions.',
      active: true
    }
  ];

  const getAvailabilityBadge = (availability: Caregiver['availability']) => {
    const badges = {
      'available_now': { label: 'Available Now', color: 'bg-green-100 text-green-700 border-green-200' },
      'available_this_week': { label: 'Available This Week', color: 'bg-blue-100 text-blue-700 border-blue-200' },
      'limited': { label: 'Limited Availability', color: 'bg-orange-100 text-orange-700 border-orange-200' },
      'fully_booked': { label: 'Fully Booked', color: 'bg-gray-100 text-gray-700 border-gray-200' }
    };
    return badges[availability];
  };

  const filteredCaregivers = caregivers.filter(caregiver => {
    const matchesSearch = caregiver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         caregiver.specialization.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesLocation = !filters.location || filters.location === 'all' || caregiver.location.lga === filters.location;
    const matchesRating = !filters.rating || filters.rating === 'all' || caregiver.rating >= parseFloat(filters.rating);
    const matchesAvailability = !filters.availability || filters.availability === 'all' || caregiver.availability === filters.availability;
    const matchesSpecialization = !filters.specialization || filters.specialization === 'all' ||
                                 caregiver.specialization.some(s => s.toLowerCase().includes(filters.specialization.toLowerCase()));

    return matchesSearch && matchesLocation && matchesRating && matchesAvailability && matchesSpecialization;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl mb-2">Choose Your Caregiver</h2>
          <p className="text-muted-foreground">Browse and select from our verified professional caregivers</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center bg-muted rounded-lg p-1">
            <Button
              size="sm"
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              onClick={() => setViewMode('list')}
              className="h-8"
            >
              <ListIcon className="h-4 w-4 mr-2" />
              List
            </Button>
            <Button
              size="sm"
              variant={viewMode === 'map' ? 'default' : 'ghost'}
              onClick={() => setViewMode('map')}
              className="h-8"
            >
              <MapIcon className="h-4 w-4 mr-2" />
              Map
            </Button>
          </div>
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filters Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Specialization Filter */}
              <Select
                value={filters.specialization}
                onValueChange={(value) => setFilters(prev => ({ ...prev, specialization: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Specialization" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specializations</SelectItem>
                  <SelectItem value="nurse">Nursing Care</SelectItem>
                  <SelectItem value="elderly">Elderly Care</SelectItem>
                  <SelectItem value="child">Childcare</SelectItem>
                  <SelectItem value="disability">Disability Support</SelectItem>
                  <SelectItem value="post-hospital">Post-Hospital Care</SelectItem>
                  <SelectItem value="palliative">Palliative Care</SelectItem>
                </SelectContent>
              </Select>

              {/* Location Filter */}
              <Select
                value={filters.location}
                onValueChange={(value) => setFilters(prev => ({ ...prev, location: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="Ikeja">Ikeja, Lagos</SelectItem>
                  <SelectItem value="Victoria Island">Victoria Island, Lagos</SelectItem>
                  <SelectItem value="Lekki">Lekki, Lagos</SelectItem>
                  <SelectItem value="Garki">Garki, Abuja</SelectItem>
                  <SelectItem value="Wuse">Wuse, Abuja</SelectItem>
                </SelectContent>
              </Select>

              {/* Rating Filter */}
              <Select
                value={filters.rating}
                onValueChange={(value) => setFilters(prev => ({ ...prev, rating: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Rating" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Ratings</SelectItem>
                  <SelectItem value="4.5">4.5+ Stars</SelectItem>
                  <SelectItem value="4.0">4.0+ Stars</SelectItem>
                  <SelectItem value="3.5">3.5+ Stars</SelectItem>
                </SelectContent>
              </Select>

              {/* Availability Filter */}
              <Select
                value={filters.availability}
                onValueChange={(value) => setFilters(prev => ({ ...prev, availability: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Availability</SelectItem>
                  <SelectItem value="available_now">Available Now</SelectItem>
                  <SelectItem value="available_this_week">This Week</SelectItem>
                  <SelectItem value="limited">Limited</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredCaregivers.length} caregiver{filteredCaregivers.length !== 1 ? 's' : ''}
        </p>
        {Object.values(filters).some(f => f !== 'all') && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setFilters({ location: 'all', rating: 'all', availability: 'all', specialization: 'all' })}
          >
            Clear Filters
          </Button>
        )}
      </div>

      {/* Caregiver List */}
      {viewMode === 'list' ? (
        <div className="max-h-[600px] overflow-y-auto pr-2">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredCaregivers.map((caregiver) => {
              const availabilityBadge = getAvailabilityBadge(caregiver.availability);
              
              return (
                <Card key={caregiver.id} className="hover:shadow-lg transition-all duration-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {/* Header with Avatar */}
                      <div className="flex items-start space-x-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={caregiver.profilePhoto} alt={caregiver.name} />
                          <AvatarFallback>{caregiver.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-semibold">{caregiver.name}</h3>
                            {caregiver.verified && (
                              <CheckCircle className="h-4 w-4 text-primary" />
                            )}
                          </div>
                          
                          <div className="flex flex-wrap gap-2 mb-2">
                            {caregiver.specialization.slice(0, 2).map((spec, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {spec}
                              </Badge>
                            ))}
                          </div>
                          
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <Briefcase className="h-3 w-3" />
                              <span>{caregiver.experience} years</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span>{caregiver.rating} ({caregiver.reviewCount})</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="space-y-2">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span>{caregiver.location.lga}, {caregiver.location.city}</span>
                        </div>
                        
                        <div className="flex items-center text-sm">
                          <span className={`px-2 py-1 rounded-md text-xs border ${availabilityBadge.color}`}>
                            {availabilityBadge.label}
                          </span>
                        </div>
                      </div>

                      {/* Pricing */}
                      <div className="bg-muted rounded-lg p-3">
                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Hourly</p>
                            <p className="font-semibold text-sm">₦{caregiver.hourlyRate.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Daily</p>
                            <p className="font-semibold text-sm">₦{caregiver.dailyRate.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Weekly</p>
                            <p className="font-semibold text-sm">₦{caregiver.weeklyRate.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => onSelectCaregiver(caregiver)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Profile
                        </Button>
                        <Button
                          className="flex-1"
                          onClick={() => onSelectCaregiver(caregiver)}
                        >
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      ) : (
        <Card>
          <CardContent className="p-6">
            <div className="h-[600px] bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center space-y-4">
                <MapIcon className="h-16 w-16 text-muted-foreground mx-auto" />
                <div>
                  <h3 className="font-semibold mb-2">Map View</h3>
                  <p className="text-sm text-muted-foreground max-w-md">
                    Interactive map showing caregiver locations would be displayed here.
                    Click on markers to view caregiver details and availability.
                  </p>
                </div>
                <Button variant="outline" onClick={() => setViewMode('list')}>
                  Switch to List View
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {filteredCaregivers.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold mb-2">No caregivers found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Try adjusting your search criteria or filters
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery('');
                setFilters({ location: 'all', rating: 'all', availability: 'all', specialization: 'all' });
              }}
            >
              Reset Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
