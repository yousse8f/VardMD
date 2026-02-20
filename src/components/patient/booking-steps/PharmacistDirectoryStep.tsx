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
  GraduationCap,
  Award,
  Clock
} from "lucide-react";

export interface Pharmacist {
  id: string;
  name: string;
  profilePhoto: string;
  verified: boolean;
  specialization: string[];
  experience: number;
  consultationFee: number;
  rating: number;
  reviewCount: number;
  availability: 'available_now' | 'available_today' | 'available_this_week' | 'limited';
  location: {
    city: string;
    state: string;
    pharmacy: string;
  };
  qualifications: string[];
  languages: string[];
  services: string[];
  bio: string;
  licensedPharmacy: string;
  active: boolean;
}

interface PharmacistDirectoryStepProps {
  onSelectPharmacist: (pharmacist: Pharmacist) => void;
  onBack: () => void;
}

export function PharmacistDirectoryStep({ 
  onSelectPharmacist,
  onBack
}: PharmacistDirectoryStepProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    location: 'all',
    rating: 'all',
    availability: 'all',
    specialization: 'all'
  });

  // Mock pharmacist data with Nigerian names and locations
  const pharmacists: Pharmacist[] = [
    {
      id: '1',
      name: 'Pharm. Chukwuemeka Okafor',
      profilePhoto: 'https://images.unsplash.com/photo-1645066928295-2506defde470?w=400',
      verified: true,
      specialization: ['Clinical Pharmacy', 'Medication Therapy Management'],
      experience: 10,
      consultationFee: 5000,
      rating: 4.9,
      reviewCount: 234,
      availability: 'available_now',
      location: {
        city: 'Lagos',
        state: 'Lagos',
        pharmacy: 'HealthPlus Pharmacy, Ikeja'
      },
      qualifications: ['B.Pharm', 'PharmD', 'Clinical Pharmacist Certification'],
      languages: ['English', 'Igbo'],
      services: ['Medication Review', 'Drug Interaction Analysis', 'Chronic Disease Management', 'Prescription Counseling'],
      bio: 'Experienced clinical pharmacist with a decade of expertise in medication therapy management and patient counseling. Specialized in chronic disease management.',
      licensedPharmacy: 'Pharmacists Council of Nigeria',
      active: true
    },
    {
      id: '2',
      name: 'Pharm. Aisha Abdullahi',
      profilePhoto: 'https://images.unsplash.com/photo-1650784854452-6f18e97221f4?w=400',
      verified: true,
      specialization: ['Pediatric Pharmacy', 'Immunization'],
      experience: 7,
      consultationFee: 4500,
      rating: 4.8,
      reviewCount: 189,
      availability: 'available_today',
      location: {
        city: 'Abuja',
        state: 'FCT',
        pharmacy: 'Alpha Pharmacy, Garki'
      },
      qualifications: ['B.Pharm', 'Pediatric Pharmacy Certificate'],
      languages: ['English', 'Hausa'],
      services: ['Pediatric Medication', 'Immunization Counseling', 'Child Dosing', 'Parent Education'],
      bio: 'Dedicated pediatric pharmacist specializing in children\'s medication management and immunization counseling. Passionate about educating parents.',
      licensedPharmacy: 'Pharmacists Council of Nigeria',
      active: true
    },
    {
      id: '3',
      name: 'Pharm. Folake Adeyemi',
      profilePhoto: 'https://images.unsplash.com/photo-1758204054877-fb1c7ba85ea1?w=400',
      verified: true,
      specialization: ['Geriatric Pharmacy', 'Polypharmacy Management'],
      experience: 12,
      consultationFee: 6000,
      rating: 5.0,
      reviewCount: 298,
      availability: 'available_now',
      location: {
        city: 'Lagos',
        state: 'Lagos',
        pharmacy: 'MedPlus Pharmacy, Victoria Island'
      },
      qualifications: ['B.Pharm', 'M.Pharm', 'Geriatric Specialist'],
      languages: ['English', 'Yoruba'],
      services: ['Elderly Care', 'Polypharmacy Review', 'Medication Simplification', 'Cognitive Health Support'],
      bio: 'Senior pharmacist with extensive experience in geriatric care and managing complex medication regimens for elderly patients.',
      licensedPharmacy: 'Pharmacists Council of Nigeria',
      active: true
    },
    {
      id: '4',
      name: 'Pharm. Ibrahim Musa',
      profilePhoto: 'https://images.unsplash.com/photo-1612943733919-f9661f1331f5?w=400',
      verified: true,
      specialization: ['Oncology Pharmacy', 'Chemotherapy'],
      experience: 9,
      consultationFee: 7000,
      rating: 4.9,
      reviewCount: 156,
      availability: 'available_this_week',
      location: {
        city: 'Port Harcourt',
        state: 'Rivers',
        pharmacy: 'Premier Pharmacy, GRA'
      },
      qualifications: ['B.Pharm', 'PharmD', 'Oncology Certification'],
      languages: ['English', 'Hausa'],
      services: ['Cancer Medication', 'Chemotherapy Support', 'Side Effect Management', 'Patient Education'],
      bio: 'Specialized oncology pharmacist providing comprehensive support for cancer patients and their medication needs.',
      licensedPharmacy: 'Pharmacists Council of Nigeria',
      active: true
    },
    {
      id: '5',
      name: 'Pharm. Ngozi Eze',
      profilePhoto: 'https://images.unsplash.com/photo-1758691463605-f4a3a92d6d37?w=400',
      verified: true,
      specialization: ['Diabetes Management', 'Cardiovascular Care'],
      experience: 8,
      consultationFee: 5500,
      rating: 4.8,
      reviewCount: 213,
      availability: 'available_now',
      location: {
        city: 'Lagos',
        state: 'Lagos',
        pharmacy: 'Wellness Pharmacy, Lekki'
      },
      qualifications: ['B.Pharm', 'Diabetes Educator Certification'],
      languages: ['English', 'Igbo'],
      services: ['Diabetes Counseling', 'Blood Pressure Monitoring', 'Lifestyle Modification', 'Medication Adherence'],
      bio: 'Passionate about helping patients manage chronic conditions through proper medication use and lifestyle modifications.',
      licensedPharmacy: 'Pharmacists Council of Nigeria',
      active: true
    },
    {
      id: '6',
      name: 'Pharm. Oluwaseun Bakare',
      profilePhoto: 'https://images.unsplash.com/photo-1758887248912-03a0c34a2f41?w=400',
      verified: true,
      specialization: ['Mental Health Pharmacy', 'Psychiatric Medications'],
      experience: 6,
      consultationFee: 5000,
      rating: 4.7,
      reviewCount: 145,
      availability: 'available_today',
      location: {
        city: 'Abuja',
        state: 'FCT',
        pharmacy: 'Care Pharmacy, Wuse'
      },
      qualifications: ['B.Pharm', 'Psychiatric Pharmacy Certificate'],
      languages: ['English', 'Yoruba'],
      services: ['Mental Health Counseling', 'Psychiatric Medication Review', 'Substance Abuse Support', 'Mood Stabilizer Management'],
      bio: 'Specialized in mental health pharmacy with focus on psychiatric medication optimization and patient support.',
      licensedPharmacy: 'Pharmacists Council of Nigeria',
      active: true
    }
  ];

  const getAvailabilityBadge = (availability: Pharmacist['availability']) => {
    const badges = {
      'available_now': { label: 'Available Now', color: 'bg-green-100 text-green-700 border-green-200' },
      'available_today': { label: 'Available Today', color: 'bg-blue-100 text-blue-700 border-blue-200' },
      'available_this_week': { label: 'This Week', color: 'bg-orange-100 text-orange-700 border-orange-200' },
      'limited': { label: 'Limited', color: 'bg-gray-100 text-gray-700 border-gray-200' }
    };
    return badges[availability];
  };

  const filteredPharmacists = pharmacists.filter(pharmacist => {
    const matchesSearch = pharmacist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         pharmacist.specialization.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesLocation = !filters.location || filters.location === 'all' || pharmacist.location.city === filters.location;
    const matchesRating = !filters.rating || filters.rating === 'all' || pharmacist.rating >= parseFloat(filters.rating);
    const matchesAvailability = !filters.availability || filters.availability === 'all' || pharmacist.availability === filters.availability;
    const matchesSpecialization = !filters.specialization || filters.specialization === 'all' ||
                                 pharmacist.specialization.some(s => s.toLowerCase().includes(filters.specialization.toLowerCase()));

    return matchesSearch && matchesLocation && matchesRating && matchesAvailability && matchesSpecialization;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl mb-2">Choose Your Pharmacist</h2>
          <p className="text-muted-foreground">Browse and select from our licensed professional pharmacists</p>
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
                  <SelectItem value="clinical">Clinical Pharmacy</SelectItem>
                  <SelectItem value="pediatric">Pediatric Pharmacy</SelectItem>
                  <SelectItem value="geriatric">Geriatric Care</SelectItem>
                  <SelectItem value="oncology">Oncology</SelectItem>
                  <SelectItem value="mental">Mental Health</SelectItem>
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
          Showing {filteredPharmacists.length} pharmacist{filteredPharmacists.length !== 1 ? 's' : ''}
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

      {/* Pharmacist List */}
      <div className="max-h-[600px] overflow-y-auto pr-2">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredPharmacists.map((pharmacist) => {
            const availabilityBadge = getAvailabilityBadge(pharmacist.availability);
            
            return (
              <Card key={pharmacist.id} className="hover:shadow-lg transition-all duration-200">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Header with Avatar */}
                    <div className="flex items-start space-x-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={pharmacist.profilePhoto} alt={pharmacist.name} />
                        <AvatarFallback>{pharmacist.name.split(' ').slice(0, 2).map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold">{pharmacist.name}</h3>
                          {pharmacist.verified && (
                            <CheckCircle className="h-4 w-4 text-primary" />
                          )}
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mb-2">
                          {pharmacist.specialization.slice(0, 2).map((spec, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {spec}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Briefcase className="h-3 w-3" />
                            <span>{pharmacist.experience} years</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span>{pharmacist.rating} ({pharmacist.reviewCount})</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-2">
                      <div className="flex items-start text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{pharmacist.location.pharmacy}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className={`px-2 py-1 rounded-md text-xs border ${availabilityBadge.color}`}>
                          {availabilityBadge.label}
                        </span>
                        <Badge variant="outline" className="text-xs">
                          <Clock className="h-3 w-3 mr-1" />
                          ₦{pharmacist.consultationFee.toLocaleString()} consultation
                        </Badge>
                      </div>
                    </div>

                    {/* Qualifications */}
                    <div className="bg-muted rounded-lg p-3">
                      <div className="flex items-start space-x-2">
                        <GraduationCap className="h-4 w-4 text-muted-foreground mt-0.5" />
                        <div className="flex-1">
                          <p className="text-xs font-medium text-muted-foreground mb-1">Qualifications</p>
                          <p className="text-xs">{pharmacist.qualifications.join(', ')}</p>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => onSelectPharmacist(pharmacist)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Profile
                      </Button>
                      <Button
                        className="flex-1"
                        onClick={() => onSelectPharmacist(pharmacist)}
                      >
                        Book Consultation
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {filteredPharmacists.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold mb-2">No pharmacists found</h3>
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
