import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Badge } from "../../ui/badge";
import { Card, CardContent } from "../../ui/card";
import { 
  Map,
  MapPin,
  Navigation,
  Star,
  Phone,
  Search,
  X,
  Building2,
  Pill,
  TestTube,
  ScanLine
} from "lucide-react";

interface Partner {
  id: string;
  name: string;
  type: string;
  distance: number;
  address: string;
  city: string;
  rating: number;
  isOpen: boolean;
  phone: string;
  category: 'hospitals' | 'pharmacies' | 'laboratories' | 'radiology';
}

interface MapViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  partners: Partner[];
  onSelectPartner: (partner: Partner) => void;
}

export function MapViewModal({ 
  isOpen, 
  onClose, 
  partners,
  onSelectPartner 
}: MapViewModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);

  const filteredPartners = partners.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCategoryIcon = (category: Partner['category']) => {
    switch (category) {
      case 'hospitals':
        return Building2;
      case 'pharmacies':
        return Pill;
      case 'laboratories':
        return TestTube;
      case 'radiology':
        return ScanLine;
    }
  };

  const getCategoryColor = (category: Partner['category']) => {
    switch (category) {
      case 'hospitals':
        return 'text-red-600';
      case 'pharmacies':
        return 'text-green-600';
      case 'laboratories':
        return 'text-purple-600';
      case 'radiology':
        return 'text-blue-600';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-6xl h-[80vh] p-0">
        <DialogHeader className="px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="flex items-center gap-2">
                <Map className="h-5 w-5" />
                Map View - VardMD Partners
              </DialogTitle>
              <DialogDescription>View all partners on an interactive map</DialogDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="flex h-full">
          {/* Map Area */}
          <div className="flex-1 relative bg-muted">
            {/* Search Bar */}
            <div className="absolute top-4 left-4 right-4 z-10">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search partners on map..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-background shadow-lg"
                />
              </div>
            </div>

            {/* Map Placeholder with Pins */}
            <div className="w-full h-full flex items-center justify-center p-8">
              <div className="text-center">
                <Map className="h-24 w-24 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Interactive Map</h3>
                <p className="text-muted-foreground mb-4">
                  Google Maps integration showing all {partners.length} nearby partners
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {filteredPartners.slice(0, 8).map((partner) => {
                    const Icon = getCategoryIcon(partner.category);
                    const colorClass = getCategoryColor(partner.category);
                    return (
                      <Button
                        key={partner.id}
                        variant={selectedPartner?.id === partner.id ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedPartner(partner)}
                        className="gap-2"
                      >
                        <Icon className={`h-4 w-4 ${selectedPartner?.id === partner.id ? '' : colorClass}`} />
                        {partner.name}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-background rounded-lg shadow-lg p-3">
              <p className="text-xs font-semibold mb-2">Legend</p>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs">
                  <Building2 className="h-3 w-3 text-red-600" />
                  <span>Hospitals</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Pill className="h-3 w-3 text-green-600" />
                  <span>Pharmacies</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <TestTube className="h-3 w-3 text-purple-600" />
                  <span>Laboratories</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <ScanLine className="h-3 w-3 text-blue-600" />
                  <span>Radiology</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-80 border-l bg-background flex flex-col">
            <div className="p-4 border-b">
              <h3 className="font-semibold mb-1">Nearby Partners</h3>
              <p className="text-xs text-muted-foreground">
                {filteredPartners.length} locations found
              </p>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="p-4 space-y-3">
                {filteredPartners.map((partner) => {
                  const Icon = getCategoryIcon(partner.category);
                  const isSelected = selectedPartner?.id === partner.id;
                  
                  return (
                    <Card
                      key={partner.id}
                      className={`cursor-pointer transition-all ${
                        isSelected ? 'border-blue-600 shadow-md' : 'hover:shadow-md'
                      }`}
                      onClick={() => setSelectedPartner(partner)}
                    >
                      <CardContent className="p-3">
                        <div className="flex gap-2">
                          <div className="flex-shrink-0">
                            <div className={`h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center`}>
                              <Icon className="h-5 w-5 text-white" />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-sm mb-1">{partner.name}</h4>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                              <Navigation className="h-3 w-3 text-blue-600" />
                              <span className="font-semibold text-blue-600">{partner.distance} km</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span>{partner.rating}</span>
                              <Badge variant={partner.isOpen ? "default" : "secondary"} className="text-xs h-4">
                                {partner.isOpen ? "Open" : "Closed"}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {selectedPartner && (
              <div className="p-4 border-t bg-muted/30">
                <Button 
                  className="w-full mb-2"
                  onClick={() => {
                    onSelectPartner(selectedPartner);
                    onClose();
                  }}
                >
                  View Details
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    const query = encodeURIComponent(`${selectedPartner.name}, ${selectedPartner.address}`);
                    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
                  }}
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Get Directions
                </Button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
