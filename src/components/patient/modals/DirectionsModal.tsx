import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Badge } from "../../ui/badge";
import { 
  Navigation, 
  MapPin, 
  Car,
  Bike,
  Footprints,
  Clock,
  ExternalLink,
  Copy,
  CheckCircle2
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface DirectionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  partnerName: string;
  partnerAddress: string;
  partnerCity: string;
  distance: number;
}

export function DirectionsModal({ 
  isOpen, 
  onClose, 
  partnerName, 
  partnerAddress,
  partnerCity,
  distance 
}: DirectionsModalProps) {
  const [startLocation, setStartLocation] = useState('My Current Location');
  const [transportMode, setTransportMode] = useState<'car' | 'bike' | 'walk'>('car');
  const [copied, setCopied] = useState(false);

  const transportModes = [
    { id: 'car', label: 'Drive', icon: Car, time: Math.ceil(distance * 3) },
    { id: 'bike', label: 'Bike', icon: Bike, time: Math.ceil(distance * 5) },
    { id: 'walk', label: 'Walk', icon: Footprints, time: Math.ceil(distance * 12) }
  ];

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(`${partnerAddress}, ${partnerCity}`);
    setCopied(true);
    toast.success('Address copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenInGoogleMaps = () => {
    const query = encodeURIComponent(`${partnerName}, ${partnerAddress}, ${partnerCity}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Directions to {partnerName}</DialogTitle>
          <DialogDescription>Get directions and travel information</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Destination */}
          <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-blue-600 mt-0.5" />
              <div className="flex-1">
                <p className="font-semibold">{partnerName}</p>
                <p className="text-sm text-muted-foreground">{partnerAddress}</p>
                <p className="text-sm text-muted-foreground">{partnerCity}</p>
                <Badge className="mt-2 bg-blue-600">
                  <Navigation className="h-3 w-3 mr-1" />
                  {distance} km away
                </Badge>
              </div>
            </div>
          </div>

          {/* Start Location */}
          <div>
            <Label>Starting Location</Label>
            <Input
              value={startLocation}
              onChange={(e) => setStartLocation(e.target.value)}
              placeholder="Enter your location"
            />
          </div>

          {/* Transport Mode */}
          <div>
            <Label className="mb-2 block">Travel Mode</Label>
            <div className="grid grid-cols-3 gap-2">
              {transportModes.map((mode) => {
                const Icon = mode.icon;
                const isActive = transportMode === mode.id;
                return (
                  <Button
                    key={mode.id}
                    variant={isActive ? "default" : "outline"}
                    className="flex flex-col h-auto py-3"
                    onClick={() => setTransportMode(mode.id as typeof transportMode)}
                  >
                    <Icon className="h-5 w-5 mb-1" />
                    <span className="text-xs">{mode.label}</span>
                    <span className="text-xs flex items-center mt-1">
                      <Clock className="h-3 w-3 mr-1" />
                      {mode.time} min
                    </span>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-muted rounded-lg h-48 flex items-center justify-center border-2 border-dashed">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Map Preview</p>
              <p className="text-xs text-muted-foreground">
                (Google Maps integration will be displayed here)
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            <Button 
              className="w-full bg-green-600 hover:bg-green-700"
              onClick={handleOpenInGoogleMaps}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Open in Google Maps
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full"
              onClick={handleCopyAddress}
            >
              {copied ? (
                <>
                  <CheckCircle2 className="h-4 w-4 mr-2 text-green-600" />
                  Address Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Address
                </>
              )}
            </Button>
          </div>

          {/* Additional Info */}
          <div className="text-xs text-muted-foreground text-center">
            Estimated travel time is based on current traffic conditions
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
