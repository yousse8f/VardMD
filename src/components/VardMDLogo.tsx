import { cn } from "./ui/utils";

interface VardMDLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "default" | "white";
  className?: string;
}

export function VardMDLogo({ size = "md", variant = "default", className }: VardMDLogoProps) {
  const sizeClasses = {
    sm: "h-10 w-auto",
    md: "h-16 w-auto", 
    lg: "h-20 w-auto",
    xl: "h-24 w-auto"
  };

  return (
    <div className={cn("flex items-center justify-center", className)}>
      <img
        src={"https://res.cloudinary.com/dmolfx909/image/upload/v1761729659/eceee34fdab698873d92f579c53c3998755eedf3_vhwkwv.avif"}
        alt="VardMD - Powered by care"
        className={cn(
          "object-contain",
          sizeClasses[size],
          variant === "white" && "filter brightness-0 invert"
        )}
      />
    </div>
  );
}

interface HospitalLogoProps {
  hospitalName: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function HospitalLogo({ hospitalName, size = "md", className }: HospitalLogoProps) {
  const sizeClasses = {
    sm: "h-6 w-auto",
    md: "h-8 w-auto", 
    lg: "h-12 w-auto"
  };

  const textSizeClasses = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-2xl"
  };

  return (
    <div className={cn("flex items-center space-x-2", className)}>
      {/* Hospital Building Icon */}
      <div className={cn(
        "relative flex items-center justify-center rounded-lg bg-blue-600",
        sizeClasses[size]
      )}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={cn(
            "p-1",
            size === "sm" ? "h-6 w-6" : size === "md" ? "h-8 w-8" : "h-12 w-12"
          )}
        >
          <path
            d="M3 21h18v-2H3v2zM5 19h14V5H5v14zM8 7h2v2H8V7zM8 11h2v2H8v-2zM8 15h2v2H8v-2zM14 7h2v2h-2V7zM14 11h2v2h-2v-2zM14 15h2v2h-2v-2zM11 7h2v2h-2V7zM11 11h2v2h-2v-2z"
            fill="white"
          />
          <path
            d="M11 3h2v4h-2V3zM9 5h2v2H9V5zM13 5h2v2h-2V5z"
            fill="white"
          />
        </svg>
      </div>
      
      {/* Hospital Name */}
      <div className="flex flex-col">
        <span className={cn(
          "font-bold leading-none text-primary",
          textSizeClasses[size]
        )}>
          {hospitalName}
        </span>
        {size !== "sm" && (
          <span className="text-xs leading-none mt-0.5 text-muted-foreground">
            Medical Center
          </span>
        )}
      </div>
    </div>
  );
}