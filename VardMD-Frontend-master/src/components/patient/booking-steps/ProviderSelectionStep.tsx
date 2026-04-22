import { useState, useEffect } from "react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { BookingData, Provider } from "../BookingFlow";
import { apiRequest } from "../../../lib/api/client";
import { API_BASE_URL } from "../../../lib/api/config";
import { ProviderDetailsModal } from "../ProviderDetailsModal";
import { LoadingSpinner } from "../../LoadingSpinner";

import {
  Search,
  Star,
  Clock,
  ChevronRight,
  Filter,
  Globe,
  Award,
} from "lucide-react";

interface ProviderSelectionStepProps {
  bookingData: BookingData;
  updateBookingData: (updates: Partial<BookingData>) => void;
  onNext: () => void;
}

export function ProviderSelectionStep({
  bookingData,
  updateBookingData,
  onNext,
}: ProviderSelectionStepProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("all");
  const [genderFilter, setGenderFilter] = useState("all");
  const [sortBy, setSortBy] = useState("availability");
  const [isLoading, setIsLoading] = useState(false);
  const [allProviders, setAllProviders] = useState([]);
const [specialtiesList, setSpecialtiesList] = useState<string[]>([]);
  const [selectedProviderForDetails, setSelectedProviderForDetails] =
    useState<Provider | null>(null);
  const [showProviderDetails, setShowProviderDetails] = useState(false);

  // Mock provider data
  // const allProviders: Provider[] = [];

  
  const [filteredProviders, setFilteredProviders] = useState(allProviders);

  const specialties = [
    "All",
    "Family Medicine",
    "Cardiology",
    "Dermatology",
    "Pediatrics",
  ];

  // useEffect(() => {
  //   let filtered = allProviders;

  //   // Filter by consultation type
  //   if (
  //     bookingData.consultationType === "specialist" &&
  //     bookingData.selectedSpecialty
  //   ) {
  //     filtered = filtered.filter(
  //       (p) => p.specialty === bookingData.selectedSpecialty
  //     );
  //   } else if (bookingData.consultationType === "general") {
  //     filtered = filtered.filter(
  //       (p) =>
  //         p.specialty === "General Practice" ||
  //         p.specialty === "Family Medicine"
  //     );
  //   }

  //   // Filter by search query
  //   if (searchQuery) {
  //     filtered = filtered.filter(
  //       (p) =>
  //         p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //         p.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  //     );
  //   }

  //   // Filter by specialty
  //   if (specialtyFilter !== "all") {
  //     filtered = filtered.filter((p) => p.specialty === specialtyFilter);
  //   }

  //   // Sort providers
  //   switch (sortBy) {
  //     case "rating":
  //       filtered.sort((a, b) => b.rating - a.rating);
  //       break;
  //     case "experience":
  //       filtered.sort((a, b) => b.experience - a.experience);
  //       break;
  //     case "fee":
  //       filtered.sort((a, b) => a.fee - b.fee);
  //       break;
  //     default:
  //       break;
  //   }

  //   setFilteredProviders(filtered);
  // }, [
  //   searchQuery,
  //   specialtyFilter,
  //   genderFilter,
  //   sortBy,
  //   bookingData.consultationType,
  //   bookingData.selectedSpecialty,
  // ]);

  // const getProviders = async () => {
  //   const url = `https://api-vardmd.quantumbytesolution.site/api/v1/consultation?consultationType=general`;
  //   setIsLoading(true);

  //   let token = localStorage.getItem("accessToken");
  //   if (!token) {
  //     const authSessionStr = localStorage.getItem("auth-session");
  //     const authSession = authSessionStr ? JSON.parse(authSessionStr) : null;
  //     token = authSession?.accessToken;
  //   }

  //   if (!token) {
  //     alert("Please login first before continuing.");
  //     return;
  //   }

  //   try {
  //     const response = await fetch(url, {
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });

  //     const data = await response.json();

  //     if (!data.success) {
  //       alert(data.message || "Failed to fetch consultations");
  //       return;
  //     }

  //     const docs = data.data?.docs || [];

  //     // 🔥 TRANSFORM API DATA TO UI FORMAT
  //     const formatted = docs.map((item: any) => {
  //       const p = item.provider;

  //       return {
  //         id: p.id,
  //         name: `${p?.user?.firstName || ""} ${p?.user?.lastName || ""}`,
  //         specialty: p.specialties || "General",
  //         experience: p.yearsExperience || 0,
  //         rating: p.rating || 0,
  //         fee: p.fee || 0,
  //         availability:
  //           item.status === "PENDING"
  //             ? "Pending Consultation"
  //             : "Available Now",
  //         languages: p.languages || ["English"],
  //         image: p.user?.profileImage || null,

  //         // Store raw provider if needed later
  //         raw: item,
  //       };
  //     });

  //     setFilteredProviders(formatted);
  //     console.log("Formatted Providers:", formatted);
  //   } catch (error) {
  //     console.error(error);
  //     alert("Something went wrong while fetching consultations.");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };


// State


// Effect for filtering providers



 // Effect for filtering providers

  useEffect(() => {
    let filtered = allProviders;

    // Filter by consultation type
    if (
      bookingData.consultationType === "specialist" &&
      bookingData.selectedSpecialty
    ) {
      filtered = filtered.filter((p) =>
        p.specialty.includes(bookingData.selectedSpecialty)
      );
    } else if (bookingData.consultationType === "general") {
      filtered = filtered.filter(
        (p) =>
          p.specialty.toLowerCase().includes("general") ||
          p.specialty.toLowerCase().includes("family medicine")
      );
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.specialty.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by specialty dropdown dynamically
    if (specialtyFilter !== "all") {
      filtered = filtered.filter((p) => p.specialty.includes(specialtyFilter));
    }

    // Sort providers
    switch (sortBy) {
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "experience":
        filtered.sort((a, b) => b.experience - a.experience);
        break;
      case "fee":
        filtered.sort((a, b) => a.fee - b.fee);
        break;
      default:
        break;
    }

    setFilteredProviders(filtered);
  }, [
    searchQuery,
    specialtyFilter,
    genderFilter,
    sortBy,
    bookingData.consultationType,
    bookingData.selectedSpecialty,
    allProviders,
  ]);

  // Fetch providers from API (default to general)
  const getProviders = async () => {
    // Use selected specialty if available, otherwise default to 'general'
    const selectedSpecialty = bookingData.selectedSpecialty || "general";

    const url = `/providers?profession=doctor&specialties=${encodeURIComponent(
      selectedSpecialty
    )}`;

    setIsLoading(true);

    try {
      const providers = await apiRequest<any[]>(url);

      // Transform API data
      const formatted = providers.map((p: any) => ({
        id: p.id,
        name: `${p.user?.firstName || ""} ${p.user?.lastName || ""}`,
        specialty: Array.isArray(p.specialties)
          ? p.specialties.join(", ")
          : p.specialties || "General",
        experience: p.yearsExperience || 0,
        rating: p.rating || 0,
        fee: p.fee || 0,
        availability:
          p.status === "PENDING" ? "Pending Consultation" : "Available Now",
        languages: p.languages || ["English"],
       image: p.user?.profilePicture || null,
        raw: p,
      }));

      setAllProviders(formatted);

      // Generate dynamic specialty list
      const uniqueSpecialties = Array.from(
        new Set(
          providers.flatMap((p: any) =>
            Array.isArray(p.specialties) ? p.specialties : [p.specialties]
          )
        )
      );
      setSpecialtiesList(uniqueSpecialties);

      console.log("Formatted Providers:", formatted);
      console.log("Dynamic Specialties:", uniqueSpecialties);
    } catch (error: any) {
      console.error("Error fetching providers:", error);
      alert(error?.message || "Something went wrong while fetching providers.");
    } finally {
      setIsLoading(false);
    }
  };






  useEffect(() => {
    getProviders();
  }, []);

  const handleProviderSelect = (provider: Provider) => {
    console.log("Selected provider:", provider.id);
    updateBookingData({ selectedProvider: provider });
  };

  const handleViewProfile = (provider: Provider, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedProviderForDetails(provider);
    setShowProviderDetails(true);
  };

  const handleSelectFromModal = (provider: Provider) => {
    updateBookingData({ selectedProvider: provider });
  };

  const canProceed = bookingData.selectedProvider !== null;

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold mb-2">Choose Your Provider</h2>
        <p className="text-gray-600">
          {bookingData.consultationType === "specialist"
            ? "Select a specialist for your consultation"
            : "Find the right doctor for your needs"}
        </p>
      </div>

      {/* Specialty Selection for Specialist Consultation */}
      {bookingData.consultationType === "specialist" &&
        !bookingData.selectedSpecialty && (
          <Card className="mb-6">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">
                First, select your specialty:
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  "Cardiology",
                  "Dermatology",
                  "Pediatrics",
                  "Neurology",
                  "Orthopedics",
                  "Psychiatry",
                  "Surgeon",
                ].map((specialty) => (
                  <Button
                    key={specialty}
                    variant="outline"
                    className="justify-start"
                    onClick={() =>
                      updateBookingData({ selectedSpecialty: specialty })
                    }
                  >
                    {specialty}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search by doctor name or specialty..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex gap-2">
          <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Specialty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Specialties</SelectItem>
              {specialties.slice(1).map((specialty) => (
                <SelectItem key={specialty} value={specialty}>
                  {specialty}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="availability">Availability</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
              <SelectItem value="experience">Experience</SelectItem>
              <SelectItem value="fee">Price</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* AI Recommendation */}
      {bookingData.consultationType === "general" && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 rounded-full p-2">
                <Award className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-blue-900">
                  Recommended for you
                </h4>
                <p className="text-sm text-blue-700">
                  Based on your health history, we recommend Dr. Chinedu Okafor
                  for general consultations
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Provider List */}
      <div className="max-h-[600px] overflow-y-auto pr-2">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <LoadingSpinner className="h-8 w-8 text-primary" />
          </div>
        ) : filteredProviders.length === 0 ? (
          // 2️⃣ No providers found
          <div className="text-center py-8">
            <p className="text-gray-500">
              No providers found matching your criteria.
            </p>
            <Button
              variant="outline"
              className="mt-2"
              onClick={() => {
                setSearchQuery("");
                setSpecialtyFilter("all");
              }}
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProviders.map((provider) => {
              const isSelected =
                bookingData.selectedProvider &&
                bookingData.selectedProvider.id?.toString() ===
                  provider.id?.toString();
              return (
                <Card
                  key={provider.id}
                  className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                    isSelected
                      ? "ring-2 ring-primary border-primary shadow-md"
                      : "border-gray-200"
                  }`}
                  onClick={() => handleProviderSelect(provider)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={provider.image || ""} alt={provider.name} />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {provider.name
                            ?.split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">
                              {provider.name}
                            </h3>
                            <p className="text-primary font-medium">
                              {provider.specialty}
                            </p>
                            <p className="text-sm text-gray-600">
                              {provider.experience} years experience
                            </p>
                          </div>

                          <div className="text-right">
                            <div className="flex items-center space-x-1 mb-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-medium">
                                {provider.rating}
                              </span>
                            </div>
                            <p className="text-lg font-semibold">
                              ₦{provider.fee?.toLocaleString()}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 mt-3">
                          <Clock className="h-4 w-4 text-green-600" />
                          <span className="text-sm text-green-600 font-medium">
                            {provider.availability}
                          </span>
                        </div>

                        <div className="flex items-center space-x-2 mt-2">
                          <Globe className="h-4 w-4 text-gray-500" />
                          <div className="flex gap-1">
                            {provider.languages?.map((lang) => (
                              <Badge
                                key={lang}
                                variant="secondary"
                                className="text-xs"
                              >
                                {lang}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-3"
                          onClick={(e) => handleViewProfile(provider, e)}
                        >
                          View Profile
                        </Button>
                      </div>

                      {isSelected && (
                        <div className="text-primary">
                          <ChevronRight className="h-5 w-5" />
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>


      <div className="flex justify-end pt-6 border-t">
        <Button
          onClick={() => {
            // fetchProviderAvailability(); // call API
            onNext(); // then run next function
          }}
          disabled={!canProceed}
          className="flex items-center space-x-2"
        >
          <span>Continue</span>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Provider Details Modal */}
      <ProviderDetailsModal
        provider={selectedProviderForDetails}
        isOpen={showProviderDetails}
        onClose={() => setShowProviderDetails(false)}
        onSelectProvider={handleSelectFromModal}
      />
    </div>
  );
}
