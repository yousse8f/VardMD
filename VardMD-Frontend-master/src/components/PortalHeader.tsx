import { ReactNode } from "react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { VardMDLogo } from "./VardMDLogo";
import { DarkModeToggle } from "./DarkModeToggle";
import { NotificationsBell } from "./NotificationsBell";
import { useAuth } from "./auth/AuthProvider";
import { Settings, LogOut, ChevronDown } from "lucide-react";

interface PortalHeaderProps {
  portalName: string;
  portalDescription?: string;
  portalType: 'patient' | 'provider' | 'lab' | 'pharmacy' | 'emr' | 'admin' | 'super-admin';
  onSettingsClick?: () => void;
  additionalActions?: ReactNode;
  logoSize?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function PortalHeader({
  portalName,
  portalDescription,
  portalType,
  onSettingsClick,
  additionalActions,
  logoSize = "xl",
  className = ""
}: PortalHeaderProps) {
  const { signOut, user } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleSettings = () => {
    if (onSettingsClick) {
      onSettingsClick();
    }
  };

  return (
    <div className={`bg-card border-b border-border px-4 sm:px-6 py-4 sticky top-0 z-40 ${className}`}>
      <div className="flex items-center justify-between">
        {/* Left side - Logo and Portal Name */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="flex items-center space-x-2">
            <div className="flex flex-col items-center space-y-1">
              <VardMDLogo size={logoSize} />
              <div className="text-center">
                <h1 className="text-sm sm:text-lg font-semibold text-foreground">{portalName}</h1>
                {portalDescription && (
                  <p className="text-xs text-muted-foreground hidden sm:block">{portalDescription}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Actions, Dark Mode, Notifications, User */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Additional custom actions (search, buttons, etc) */}
          {additionalActions}

          {/* Dark Mode Toggle */}
          <DarkModeToggle variant="icon-only" size="sm" />

          {/* Notifications Bell */}
          <NotificationsBell portalType={portalType} />

          {/* User Avatar and Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-2 hover:bg-accent">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="" alt={user?.fullName || "User"} />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {user?.fullName?.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:block font-medium">{user?.fullName || 'User'}</span>
                <ChevronDown className="h-4 w-4 hidden md:block" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {onSettingsClick && (
                <DropdownMenuItem onClick={handleSettings}>
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}