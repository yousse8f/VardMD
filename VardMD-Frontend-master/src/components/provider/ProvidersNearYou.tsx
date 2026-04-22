import { useState } from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Building2, 
  Pill, 
  TestTube, 
  ScanLine,
  ArrowLeft
} from "lucide-react";
import { VardMDPartnersNearYou } from "./VardMDPartnersNearYou";
import { NonVardMDPartnersNearYou } from "./NonVardMDPartnersNearYou";

type PartnerCategory = 'vardmd' | 'non-vardmd';

export function ProvidersNearYou({ onBack }: { onBack?: () => void }) {
  const [activeCategory, setActiveCategory] = useState<PartnerCategory>('vardmd');

  return (
    <div className="space-y-6 w-full min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4">
        {onBack && (
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
        )}
        <div className="flex-1">
          <h1 className="text-3xl font-semibold mb-2">Providers Near You</h1>
          <p className="text-muted-foreground">
            Connect with other healthcare providers in your area for referrals and collaboration
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <Tabs value={activeCategory} onValueChange={(v) => setActiveCategory(v as PartnerCategory)}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="vardmd" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            VardMD Partners Near You
          </TabsTrigger>
          <TabsTrigger value="non-vardmd" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            Non-VardMD Partners Near You
          </TabsTrigger>
        </TabsList>

        <TabsContent value="vardmd" className="mt-6">
          <VardMDPartnersNearYou />
        </TabsContent>

        <TabsContent value="non-vardmd" className="mt-6">
          <NonVardMDPartnersNearYou />
        </TabsContent>
      </Tabs>
    </div>
  );
}
