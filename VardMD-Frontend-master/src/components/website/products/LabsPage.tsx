import { ArrowLeft, FlaskConical } from "lucide-react";
import { Button } from "../../ui/button";

interface LabsPageProps {
  onBack: () => void;
}

export function LabsPage({ onBack }: LabsPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button onClick={onBack} variant="ghost" className="mb-6 hover:bg-accent">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Button>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-semibold text-foreground">VardLabs — Labs & Imaging</h1>
          <p className="text-muted-foreground mt-4">
            Placeholder for the Labs & Imaging product page. Design and content will be added step-by-step.
          </p>
        </div>
      </div>
    </div>
  );
}
