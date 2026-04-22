import { useState } from "react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Badge } from "../../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  Search, 
  Star, 
  CheckCircle, 
  ArrowLeft,
  Eye,
  Briefcase,
  MapPin,
  Award,
  Clock,
  Heart
} from "lucide-react";

export interface Therapist {
  id: string;
  name: string;
  profilePhoto: string;
  verified: boolean;
  specialization: string[];
  experience: number;
  sessionRates: {
    thirtyMin?: number;
    sixtyMin: number;
    ninetyMin: number;
    twoHours?: number;
  };
  rating: number;
  reviewCount: number;
  availability: 'available_now' | 'available_today' | 'available_this_week' | 'limited';
  location: {
    city: string;
    state: string;
    clinic: string;
  };
  certifications: string[];
  languages: string[];
  services: string[];
  bio: string;
  homeVisit: boolean;
  active: boolean;
}

interface TherapistDirectoryStepProps {
  onSelectTherapist: (therapist: Therapist) => void;
  onBack: () => void;
}

export function TherapistDirectoryStep({ 
  onSelectTherapist,
  onBack
}: TherapistDirectoryStepProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    location: 'all',
    rating: 'all',
    availability: 'all',
    specialization: 'all',
    homeVisit: 'all'
  });

  // Mock therapist data with Nigerian names and locations
  const therapists: Therapist[] = [
    {
      id: '1',
      name: 'Chidinma Okonkwo',
      profilePhoto: 'https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?w=400',
      verified: true,
      specialization: ['Therapeutic Massage', 'Sports Injury Rehabilitation'],
      experience: 9,
      sessionRates: {
        thirtyMin: 8000,
        sixtyMin: 12000,
        ninetyMin: 18000
      },
      rating: 4.9,
      reviewCount: 187,
      availability: 'available_now',
      location: {
        city: 'Lagos',
        state: 'Lagos',
        clinic: 'Wellness Haven Therapy Center, Ikeja'
      },
      certifications: ['Certified Massage Therapist', 'Sports Therapy Specialist', 'Myofascial Release'],
      languages: ['English', 'Igbo'],
      services: ['Deep Tissue Massage', 'Sports Rehabilitation', 'Injury Recovery', 'Pain Management'],
      bio: 'Experienced therapeutic massage specialist with focus on sports injury rehabilitation and chronic pain management.',
      homeVisit: true,
      active: true
    },
    {
      id: '2',
      name: 'Dr. Oluwaseun Adebayo',
      profilePhoto: 'https://images.unsplash.com/photo-1623867821208-c4d8025f8194?w=400',
      verified: true,
      specialization: ['Acupuncture', 'Traditional Chinese Medicine'],
      experience: 12,
      sessionRates: {
        sixtyMin: 15000,
        ninetyMin: 22000
      },
      rating: 5.0,
      reviewCount: 245,
      availability: 'available_today',
      location: {
        city: 'Lagos',
        state: 'Lagos',
        clinic: 'Harmony Acupuncture Clinic, Victoria Island'
      },
      certifications: ['Licensed Acupuncturist', 'TCM Practitioner', 'Herbalist Certification'],
      languages: ['English', 'Yoruba', 'Mandarin'],
      services: ['Acupuncture', 'Cupping Therapy', 'Herbal Medicine', 'Pain Relief', 'Fertility Support'],
      bio: 'Board-certified acupuncturist with extensive training in Traditional Chinese Medicine. Specialized in chronic pain and fertility treatment.',
      homeVisit: false,
      active: true
    },
    {
      id: '3',
      name: 'Fatima Hassan',
      profilePhoto: 'https://images.unsplash.com/photo-1649751361457-01d3a696c7e6?w=400',
      verified: true,
      specialization: ['Relaxation Therapy', 'Swedish Massage'],
      experience: 7,
      sessionRates: {
        sixtyMin: 10000,
        ninetyMin: 14000,
        twoHours: 20000
      },
      rating: 4.8,
      reviewCount: 156,
      availability: 'available_now',
      location: {
        city: 'Abuja',
        state: 'FCT',
        clinic: 'Serenity Spa & Wellness, Garki'
      },
      certifications: ['Swedish Massage Certified', 'Aromatherapy Specialist', 'Hot Stone Therapy'],
      languages: ['English', 'Hausa'],
      services: ['Swedish Massage', 'Aromatherapy', 'Hot Stone Massage', 'Stress Relief', 'Relaxation'],
      bio: 'Dedicated wellness therapist specializing in relaxation and stress management through therapeutic massage techniques.',
      homeVisit: true,
      active: true
    },
    {
      id: '4',
      name: 'Emeka Nwosu',
      profilePhoto: 'https://images.unsplash.com/photo-1758887248912-03a0c34a2f41?w=400',
      verified: true,
      specialization: ['Medical Massage', 'Post-Surgery Rehabilitation'],
      experience: 11,
      sessionRates: {
        sixtyMin: 13000,
        ninetyMin: 19000
      },
      rating: 4.9,
      reviewCount: 203,
      availability: 'available_this_week',
      location: {
        city: 'Port Harcourt',
        state: 'Rivers',
        clinic: 'Recovery Plus Medical Spa, GRA'
      },
      certifications: ['Medical Massage Therapist', 'Post-Op Specialist', 'Lymphatic Drainage'],
      languages: ['English', 'Igbo'],
      services: ['Post-Surgery Recovery', 'Scar Tissue Treatment', 'Lymphatic Drainage', 'Medical Massage'],
      bio: 'Specialized medical massage therapist working with post-surgical patients and chronic pain management.',
      homeVisit: true,
      active: true
    },
    {
      id: '5',
      name: 'Dr. Blessing Oladele',
      profilePhoto: 'https://images.unsplash.com/photo-1612943733919-f9661f1331f5?w=400',
      verified: true,
      specialization: ['Acupuncture', 'Pain Management'],
      experience: 10,
      sessionRates: {
        sixtyMin: 14000,
        ninetyMin: 21000
      },
      rating: 4.9,
      reviewCount: 178,
      availability: 'available_now',
      location: {
        city: 'Lagos',
        state: 'Lagos',
        clinic: 'Lagos Acupuncture & Wellness, Lekki'
      },
      certifications: ['Licensed Acupuncturist', 'Pain Management Specialist', 'Electroacupuncture'],
      languages: ['English', 'Yoruba'],
      services: ['Acupuncture', 'Pain Management', 'Migraine Treatment', 'Stress Relief', 'Digestive Health'],
      bio: 'Experienced acupuncturist specializing in chronic pain management, migraines, and stress-related conditions.',
      homeVisit: false,
      active: true
    },
    {
      id: '6',
      name: 'Adaeze Ibe',
      profilePhoto: 'https://images.unsplash.com/photo-1616291446004-b89a8453561c?w=400',
      verified: true,
      specialization: ['Prenatal Massage', "Women's Wellness"],
      experience: 8,
      sessionRates: {
        sixtyMin: 11000,
        ninetyMin: 16000
      },
      rating: 5.0,
      reviewCount: 167,
      availability: 'available_today',
      location: {
        city: 'Abuja',
        state: 'FCT',
        clinic: 'Mother & Child Wellness Center, Wuse'
      },
      certifications: ['Prenatal Massage Certified', 'Postnatal Specialist', 'Doula Training'],
      languages: ['English', 'Igbo'],
      services: ['Prenatal Massage', 'Postnatal Recovery', 'Fertility Massage', 'Pregnancy Wellness'],
      bio: 'Certified prenatal massage therapist dedicated to supporting women through pregnancy and postpartum recovery.',
      homeVisit: true,
      active: true
    },
    {
      id: '7',
      name: 'Usman Bello',
      profilePhoto: 'https://images.unsplash.com/photo-1666887360742-974c8fce8e6b?w=400',
      verified: true,
      specialization: ['Deep Tissue Massage', 'Trigger Point Therapy'],
      experience: 9,
      sessionRates: {
        thirtyMin: 7000,
        sixtyMin: 11000,
        ninetyMin: 16000
      },
      rating: 4.8,
      reviewCount: 142,
      availability: 'available_now',
      location: {
        city: 'Lagos',
        state: 'Lagos',
        clinic: 'Active Recovery Therapy, Surulere'
      },
      certifications: ['Deep Tissue Specialist', 'Trigger Point Therapy', 'Myofascial Release'],
      languages: ['English', 'Hausa', 'Yoruba'],
      services: ['Deep Tissue', 'Trigger Point Therapy', 'Chronic Pain Relief', 'Muscle Recovery'],
      bio: 'Skilled deep tissue massage therapist specializing in chronic muscle tension and trigger point relief.',
      homeVisit: true,
      active: true
    },
    {
      id: '8',
      name: 'Dr. Chiamaka Nnamdi',
      profilePhoto: 'https://images.unsplash.com/photo-1758204054877-fb1c7ba85ea1?w=400',
      verified: true,
      specialization: ['Acupuncture', 'Fertility Treatment'],
      experience: 13,
      sessionRates: {
        sixtyMin: 16000,
        ninetyMin: 24000
      },
      rating: 5.0,
      reviewCount: 289,
      availability: 'limited',
      location: {
        city: 'Lagos',
        state: 'Lagos',
        clinic: 'Fertility & Wellness Acupuncture Center, Ikoyi'
      },
      certifications: ['Licensed Acupuncturist', 'Fertility Specialist', 'Women\'s Health Expert'],
      languages: ['English', 'Igbo'],
      services: ['Fertility Acupuncture', 'IVF Support', 'Hormonal Balance', 'Reproductive Health'],
      bio: 'Highly experienced acupuncturist specializing in fertility treatment and reproductive health for both men and women.',
      homeVisit: false,
      active: true
    }
  ];

  const getAvailabilityBadge = (availability: Therapist['availability']) => {
    const badges = {
      'available_now': { label: 'Available Now', color: 'bg-green-100 text-green-700 border-green-200' },
      'available_today': { label: 'Available Today', color: 'bg-blue-100 text-blue-700 border-blue-200' },
      'available_this_week': { label: 'This Week', color: 'bg-orange-100 text-orange-700 border-orange-200' },
      'limited': { label: 'Limited', color: 'bg-gray-100 text-gray-700 border-gray-200' }
    };
    return badges[availability];
  };

  const filteredTherapists = therapists.filter(therapist => {
    const matchesSearch = therapist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         therapist.specialization.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesLocation = !filters.location || filters.location === 'all' || therapist.location.city === filters.location;
    const matchesRating = !filters.rating || filters.rating === 'all' || therapist.rating >= parseFloat(filters.rating);
    const matchesAvailability = !filters.availability || filters.availability === 'all' || therapist.availability === filters.availability;
    const matchesSpecialization = !filters.specialization || filters.specialization === 'all' ||
                                 therapist.specialization.some(s => s.toLowerCase().includes(filters.specialization.toLowerCase()));
    const matchesHomeVisit = !filters.homeVisit || filters.homeVisit === 'all' || 
                            (filters.homeVisit === 'yes' && therapist.homeVisit) ||
                            (filters.homeVisit === 'no' && !therapist.homeVisit);

    return matchesSearch && matchesLocation && matchesRating && matchesAvailability && matchesSpecialization && matchesHomeVisit;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl mb-2">Choose Your Therapist</h2>
          <p className="text-muted-foreground">Browse licensed massage therapists and acupuncturists</p>
        </div>
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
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
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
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
                  <SelectItem value="acupuncture">Acupuncture</SelectItem>
                  <SelectItem value="therapeutic">Therapeutic Massage</SelectItem>
                  <SelectItem value="relaxation">Relaxation</SelectItem>
                  <SelectItem value="medical">Medical Massage</SelectItem>
                  <SelectItem value="prenatal">Prenatal/Postnatal</SelectItem>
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
                  <SelectItem value="Lagos">Lagos</SelectItem>
                  <SelectItem value="Abuja">Abuja</SelectItem>
                  <SelectItem value="Port Harcourt">Port Harcourt</SelectItem>
                </SelectContent>
              </Select>

              {/* Home Visit Filter */}
              <Select
                value={filters.homeVisit}
                onValueChange={(value) => setFilters(prev => ({ ...prev, homeVisit: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Home Visit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="yes">Offers Home Visit</SelectItem>
                  <SelectItem value="no">Clinic Only</SelectItem>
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
                  <SelectItem value="available_today">Today</SelectItem>
                  <SelectItem value="available_this_week">This Week</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredTherapists.length} therapist{filteredTherapists.length !== 1 ? 's' : ''}
        </p>
        {Object.values(filters).some(f => f !== 'all') && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setFilters({ location: 'all', rating: 'all', availability: 'all', specialization: 'all', homeVisit: 'all' })}
          >
            Clear Filters
          </Button>
        )}
      </div>

      {/* Therapist List */}
      <div className="max-h-[600px] overflow-y-auto pr-2">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredTherapists.map((therapist) => {
            const availabilityBadge = getAvailabilityBadge(therapist.availability);
            
            return (
              <Card key={therapist.id} className="hover:shadow-lg transition-all duration-200">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Header with Avatar */}
                    <div className="flex items-start space-x-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={therapist.profilePhoto} alt={therapist.name} />
                        <AvatarFallback>{therapist.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold">{therapist.name}</h3>
                          {therapist.verified && (
                            <CheckCircle className="h-4 w-4 text-primary" />
                          )}
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mb-2">
                          {therapist.specialization.slice(0, 2).map((spec, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {spec}
                            </Badge>
                          ))}
                          {therapist.homeVisit && (
                            <Badge variant="outline" className="text-xs">
                              Home Visit
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Briefcase className="h-3 w-3" />
                            <span>{therapist.experience} years</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span>{therapist.rating} ({therapist.reviewCount})</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-2">
                      <div className="flex items-start text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{therapist.location.clinic}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className={`px-2 py-1 rounded-md text-xs border ${availabilityBadge.color}`}>
                          {availabilityBadge.label}
                        </span>
                      </div>
                    </div>

                    {/* Pricing */}
                    <div className="bg-muted rounded-lg p-3">
                      <div className="grid grid-cols-3 gap-2 text-center">
                        {therapist.sessionRates.thirtyMin && (
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">30 min</p>
                            <p className="font-semibold text-sm">₦{therapist.sessionRates.thirtyMin.toLocaleString()}</p>
                          </div>
                        )}
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">60 min</p>
                          <p className="font-semibold text-sm">₦{therapist.sessionRates.sixtyMin.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">90 min</p>
                          <p className="font-semibold text-sm">₦{therapist.sessionRates.ninetyMin.toLocaleString()}</p>
                        </div>
                        {therapist.sessionRates.twoHours && (
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">120 min</p>
                            <p className="font-semibold text-sm">₦{therapist.sessionRates.twoHours.toLocaleString()}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => onSelectTherapist(therapist)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Profile
                      </Button>
                      <Button
                        className="flex-1"
                        onClick={() => onSelectTherapist(therapist)}
                      >
                        Book Session
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {filteredTherapists.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold mb-2">No therapists found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Try adjusting your search criteria or filters
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery('');
                setFilters({ location: 'all', rating: 'all', availability: 'all', specialization: 'all', homeVisit: 'all' });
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
