import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { NotificationsBell } from "./patient/NotificationsBell";
import { DarkModeToggle } from "./DarkModeToggle";
import { useAuth } from "./auth/AuthProvider";
import { Menu, X, User, Stethoscope, FlaskConical, Pill, Settings, Building2, Crown, LogOut, Shield, UserCog } from "lucide-react";
import { UserRole } from "../types/auth";
// import { VardMDLogo } from "./VardMDLogo";

interface PortalNavigationProps {
  userRole: UserRole;
}

const portalConfig = {
  'patient': {
    title: 'Patient Portal',
    icon: User,
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-950'
  },
  'provider': {
    title: 'Provider Portal',
    icon: Stethoscope,
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-50 dark:bg-green-950'
  },
  'provider-admin': {
    title: 'Provider Admin',
    icon: UserCog,
    color: 'text-green-700 dark:text-green-300',
    bgColor: 'bg-green-100 dark:bg-green-900'
  },
  'lab-imaging': {
    title: 'Lab & Imaging Portal',
    icon: FlaskConical,
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-50 dark:bg-purple-950'
  },
  'lab-admin': {
    title: 'Lab Admin',
    icon: UserCog,
    color: 'text-purple-700 dark:text-purple-300',
    bgColor: 'bg-purple-100 dark:bg-purple-900'
  },
  'pharmacy': {
    title: 'Pharmacy Portal',
    icon: Pill,
    color: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-orange-50 dark:bg-orange-950'
  },
  'pharmacy-admin': {
    title: 'Pharmacy Admin',
    icon: UserCog,
    color: 'text-orange-700 dark:text-orange-300',
    bgColor: 'bg-orange-100 dark:bg-orange-900'
  },
  'admin': {
    title: 'Admin Portal',
    icon: Settings,
    color: 'text-gray-600 dark:text-gray-400',
    bgColor: 'bg-gray-50 dark:bg-gray-950'
  },
  'emr': {
    title: 'EMR/Hospital Ops Portal',
    icon: Building2,
    color: 'text-indigo-600 dark:text-indigo-400',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950'
  },
  'emr-admin': {
    title: 'EMR Admin',
    icon: UserCog,
    color: 'text-indigo-700 dark:text-indigo-300',
    bgColor: 'bg-indigo-100 dark:bg-indigo-900'
  },
  'super-admin': {
    title: 'Super Admin Portal',
    icon: Crown,
    color: 'text-yellow-600 dark:text-yellow-400',
    bgColor: 'bg-yellow-50 dark:bg-yellow-950'
  }
};

export function PortalNavigation({ userRole }: PortalNavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { signOut, user } = useAuth();

  const config = portalConfig[userRole] || portalConfig['patient'];
  const Icon = config.icon;

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Portal Title */}
          <div className="flex items-center space-x-4">
            {/* <img 
              src={vardMDLogo} 
              alt="VardMD" 
              className="h-12 w-auto hover:scale-105 transition-transform duration-200"
            /> */}
            <div className="hidden sm:flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${config.bgColor}`}>
                <Icon className={`h-5 w-5 ${config.color}`} />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground">{config.title}</h1>
                <p className="text-sm text-muted-foreground">Welcome, {user?.fullName}</p>
              </div>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <NotificationsBell />
            <DarkModeToggle variant="icon-only" size="md" />
            <Button
              variant="outline"
              onClick={handleLogout}
              className="flex items-center space-x-2 hover:bg-destructive hover:text-destructive-foreground transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <DarkModeToggle variant="icon-only" size="sm" />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Portal Info & Actions */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <Card className="p-4">
              <div className="space-y-4">
                {/* Mobile Portal Title */}
                <div className="flex items-center space-x-3 pb-3 border-b border-border">
                  <div className={`p-2 rounded-lg ${config.bgColor}`}>
                    <Icon className={`h-5 w-5 ${config.color}`} />
                  </div>
                  <div>
                    <h2 className="font-semibold text-foreground">{config.title}</h2>
                    <p className="text-sm text-muted-foreground">Welcome, {user?.fullName}</p>
                  </div>
                </div>
                
                {/* Mobile Actions */}
                <div className="space-y-2">
                  <NotificationsBell />
                  <Button
                    variant="outline"
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="w-full justify-start space-x-2 hover:bg-destructive hover:text-destructive-foreground transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </nav>
  );
}