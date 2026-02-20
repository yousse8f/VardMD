import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { NotificationsBell } from "./patient/NotificationsBell";
import { DarkModeToggle } from "./DarkModeToggle";
import { useAuth } from "./auth/AuthProvider";
import { Menu, X, User, Stethoscope, Heart, FlaskConical, Pill, Settings, Building2, Cog, Crown, LogOut } from "lucide-react";
import vardMDLogo from 'figma:asset/eceee34fdab698873d92f579c53c3998755eedf3.png';

interface NavigationProps {
  userRole: 'patient' | 'provider' | 'lab-imaging' | 'pharmacy' | 'admin' | 'emr' | 'super-admin';
  setUserRole: (role: 'patient' | 'provider' | 'lab-imaging' | 'pharmacy' | 'admin' | 'emr' | 'super-admin') => void;
  onBackToWebsite?: () => void;
}

export function Navigation({ userRole, setUserRole }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    // Navigation back to website will be handled by App.tsx useEffect
  };

  return (
    <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src={vardMDLogo} 
              alt="VardMD" 
              className="h-12 w-auto hover:scale-105 transition-transform duration-200"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant={userRole === 'patient' ? 'default' : 'ghost'}
              onClick={() => setUserRole('patient')}
              className="flex items-center space-x-2"
            >
              <User className="h-4 w-4" />
              <span>Patient Portal</span>
            </Button>
            <Button
              variant={userRole === 'provider' ? 'default' : 'ghost'}
              onClick={() => setUserRole('provider')}
              className="flex items-center space-x-2"
            >
              <Stethoscope className="h-4 w-4" />
              <span>Provider Portal</span>
            </Button>
            <Button
              variant={userRole === 'lab-imaging' ? 'default' : 'ghost'}
              onClick={() => setUserRole('lab-imaging')}
              className="flex items-center space-x-2"
            >
              <FlaskConical className="h-4 w-4" />
              <span>Lab & Imaging</span>
            </Button>
            <Button
              variant={userRole === 'pharmacy' ? 'default' : 'ghost'}
              onClick={() => setUserRole('pharmacy')}
              className="flex items-center space-x-2"
            >
              <Pill className="h-4 w-4" />
              <span>Pharmacy</span>
            </Button>
            <Button
              variant={userRole === 'admin' ? 'default' : 'ghost'}
              onClick={() => setUserRole('admin')}
              className="flex items-center space-x-2"
            >
              <Settings className="h-4 w-4" />
              <span>Admin Portal</span>
            </Button>
            <Button
              variant={userRole === 'emr' ? 'default' : 'ghost'}
              onClick={() => setUserRole('emr')}
              className="flex items-center space-x-2"
            >
              <Building2 className="h-4 w-4" />
              <span>EMR Portal</span>
            </Button>
            <Button
              variant={userRole === 'super-admin' ? 'default' : 'ghost'}
              onClick={() => setUserRole('super-admin')}
              className="flex items-center space-x-2"
            >
              <Crown className="h-4 w-4" />
              <span>Super Admin</span>
            </Button>
            
            {/* Actions */}
            <div className="flex items-center space-x-2">
              <NotificationsBell />
              <DarkModeToggle variant="icon-only" size="md" />
              <Button
                variant="outline"
                onClick={handleLogout}
                className="flex items-center space-x-2"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Button>
            </div>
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

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <Card className="p-4">
              <div className="space-y-2">
                <Button
                  variant={userRole === 'patient' ? 'default' : 'ghost'}
                  onClick={() => {
                    setUserRole('patient');
                    setIsMenuOpen(false);
                  }}
                  className="w-full justify-start space-x-2"
                >
                  <User className="h-4 w-4" />
                  <span>Patient Portal</span>
                </Button>
                <Button
                  variant={userRole === 'provider' ? 'default' : 'ghost'}
                  onClick={() => {
                    setUserRole('provider');
                    setIsMenuOpen(false);
                  }}
                  className="w-full justify-start space-x-2"
                >
                  <Stethoscope className="h-4 w-4" />
                  <span>Provider Portal</span>
                </Button>
                <Button
                  variant={userRole === 'lab-imaging' ? 'default' : 'ghost'}
                  onClick={() => {
                    setUserRole('lab-imaging');
                    setIsMenuOpen(false);
                  }}
                  className="w-full justify-start space-x-2"
                >
                  <FlaskConical className="h-4 w-4" />
                  <span>Lab & Imaging</span>
                </Button>
                <Button
                  variant={userRole === 'pharmacy' ? 'default' : 'ghost'}
                  onClick={() => {
                    setUserRole('pharmacy');
                    setIsMenuOpen(false);
                  }}
                  className="w-full justify-start space-x-2"
                >
                  <Pill className="h-4 w-4" />
                  <span>Pharmacy</span>
                </Button>
                <Button
                  variant={userRole === 'admin' ? 'default' : 'ghost'}
                  onClick={() => {
                    setUserRole('admin');
                    setIsMenuOpen(false);
                  }}
                  className="w-full justify-start space-x-2"
                >
                  <Settings className="h-4 w-4" />
                  <span>Admin Portal</span>
                </Button>
                <Button
                  variant={userRole === 'emr' ? 'default' : 'ghost'}
                  onClick={() => {
                    setUserRole('emr');
                    setIsMenuOpen(false);
                  }}
                  className="w-full justify-start space-x-2"
                >
                  <Building2 className="h-4 w-4" />
                  <span>EMR Portal</span>
                </Button>
                <Button
                  variant={userRole === 'super-admin' ? 'default' : 'ghost'}
                  onClick={() => {
                    setUserRole('super-admin');
                    setIsMenuOpen(false);
                  }}
                  className="w-full justify-start space-x-2"
                >
                  <Crown className="h-4 w-4" />
                  <span>Super Admin</span>
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="w-full justify-start space-x-2 mt-4 border-t pt-4"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </nav>
  );
}