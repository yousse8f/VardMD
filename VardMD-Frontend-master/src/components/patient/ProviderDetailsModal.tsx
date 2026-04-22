import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Separator } from "../ui/separator";
import { Provider } from "./BookingFlow";
import { 
  Star, 
  MapPin, 
  Globe, 
  Award, 
  Clock, 
  GraduationCap,
  Users,
  Calendar,
  MessageSquare
} from "lucide-react";

interface ProviderDetailsModalProps {
  provider: Provider | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectProvider: (provider: Provider) => void;
}

export function ProviderDetailsModal({ 
  provider, 
  isOpen, 
  onClose, 
  onSelectProvider 
}: ProviderDetailsModalProps) {
  if (!provider) return null;

  const mockProviderDetails = {
    bio: "Dr. " + provider.name.split(' ')[1] + " is a dedicated healthcare professional with extensive experience in " + provider.specialty.toLowerCase() + ". Known for compassionate patient care and evidence-based treatment approaches.",
    education: [
      "MBBS - University of Lagos College of Medicine",
      "Fellowship in " + provider.specialty + " - West African College of Physicians"
    ],
    certifications: [
      "Fellow of the West African College of Physicians (FWACP)",
      "Member of the Nigerian Medical Association (NMA)",
      "Board Certified in " + provider.specialty
    ],
    hospitalAffiliations: [
      "Lagos University Teaching Hospital",
      "National Hospital Abuja",
      "Eko Hospital Victoria Island"
    ],
    consultationFees: {
      video: provider.fee,
      audio: Math.round(provider.fee * 0.8),
      inPerson: Math.round(provider.fee * 1.2)
    },
    reviews: [
      {
        id: 1,
        patient: "Anonymous Patient",
        rating: 5,
        comment: "Excellent doctor! Very thorough and caring. Explained everything clearly.",
        date: "2 weeks ago"
      },
      {
        id: 2,
        patient: "Anonymous Patient", 
        rating: 5,
        comment: "Professional and knowledgeable. Would definitely recommend.",
        date: "1 month ago"
      },
      {
        id: 3,
        patient: "Anonymous Patient",
        rating: 4,
        comment: "Good consultation, helpful advice. Appointment was on time.",
        date: "2 months ago"
      }
    ],
    totalPatients: Math.floor(Math.random() * 500) + 200,
    totalConsultations: Math.floor(Math.random() * 1000) + 500,
    responseTime: "Usually responds within 2 hours"
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Provider Details</DialogTitle>
          <DialogDescription>
            View detailed information about {provider.name} including qualifications, experience, and patient reviews.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Provider Header */}
          <div className="flex items-start space-x-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={provider.image} />
              <AvatarFallback className="bg-primary/10 text-primary text-xl">
                {provider.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <h2 className="text-2xl font-semibold">{provider.name}</h2>
              <p className="text-primary font-medium text-lg">{provider.specialty}</p>
              <p className="text-gray-600">{provider.experience} years experience</p>
              
              <div className="flex items-center space-x-4 mt-3">
                <div className="flex items-center space-x-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{provider.rating}</span>
                  <span className="text-sm text-gray-600">(247 reviews)</span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{mockProviderDetails.totalPatients}+ patients</span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-green-600">{provider.availability}</span>
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-2xl font-semibold">₦{provider.fee.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Video consultation</p>
              <Button 
                className="mt-3"
                onClick={() => {
                  onSelectProvider(provider);
                  onClose();
                }}
              >
                Select Provider
              </Button>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - About & Education */}
            <div className="lg:col-span-2 space-y-6">
              {/* About */}
              <div>
                <h3 className="font-semibold text-lg mb-3">About</h3>
                <p className="text-gray-700 leading-relaxed">{mockProviderDetails.bio}</p>
              </div>

              {/* Education */}
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center space-x-2">
                  <GraduationCap className="h-5 w-5" />
                  <span>Education</span>
                </h3>
                <ul className="space-y-2">
                  {mockProviderDetails.education.map((edu, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span className="text-gray-700">{edu}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Certifications */}
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center space-x-2">
                  <Award className="h-5 w-5" />
                  <span>Certifications</span>
                </h3>
                <ul className="space-y-2">
                  {mockProviderDetails.certifications.map((cert, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <span className="text-gray-700">{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hospital Affiliations */}
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>Hospital Affiliations</span>
                </h3>
                <ul className="space-y-2">
                  {mockProviderDetails.hospitalAffiliations.map((hospital, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <span className="text-gray-700">{hospital}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recent Reviews */}
              <div>
                <h3 className="font-semibold text-lg mb-3">Recent Reviews</h3>
                <div className="space-y-4">
                  {mockProviderDetails.reviews.map((review) => (
                    <div key={review.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-4 w-4 ${
                                i < review.rating 
                                  ? 'fill-yellow-400 text-yellow-400' 
                                  : 'text-gray-300'
                              }`} 
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">{review.date}</span>
                      </div>
                      <p className="text-gray-700 text-sm">{review.comment}</p>
                      <p className="text-xs text-gray-500 mt-1">- {review.patient}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Quick Info */}
            <div className="space-y-6">
              {/* Languages */}
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center space-x-2">
                  <Globe className="h-5 w-5" />
                  <span>Languages</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {provider.languages.map((lang) => (
                    <Badge key={lang} variant="secondary">
                      {lang}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Consultation Fees */}
              <div>
                <h3 className="font-semibold text-lg mb-3">Consultation Fees</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Video Call</span>
                    <span className="font-medium">₦{mockProviderDetails.consultationFees.video.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Audio Call</span>
                    <span className="font-medium">₦{mockProviderDetails.consultationFees.audio.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">In-Person</span>
                    <span className="font-medium">₦{mockProviderDetails.consultationFees.inPerson.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div>
                <h3 className="font-semibold text-lg mb-3">Statistics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Patients</span>
                    <span className="font-medium">{mockProviderDetails.totalPatients}+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Consultations</span>
                    <span className="font-medium">{mockProviderDetails.totalConsultations}+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Response Time</span>
                    <span className="font-medium text-sm">{mockProviderDetails.responseTime}</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => {
                    onSelectProvider(provider);
                    onClose();
                  }}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Appointment
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}