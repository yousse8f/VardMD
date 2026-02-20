import {
  Building2,
  ChevronDown,
  FlaskConical,
  MapPin,
  Menu,
  Pill,
  Shield,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { DarkModeToggle } from "../DarkModeToggle";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

interface WebsiteNavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onLoginToApp: () => void;
}

export function WebsiteNavigation({
  currentPage,
  onNavigate,
  onLoginToApp,
}: WebsiteNavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    {
      name: "Home",
      path: "home",
      dropdown: false,
    },
    {
      name: "Products",
      path: "products",
      dropdown: true,
      items: [
        {
          name: "VardMD Telemedicine",
          path: "telemedicine",
          icon: <Stethoscope className="h-4 w-4" />,
        },
        {
          name: "VardRx – Pharmacy",
          path: "pharmacy",
          icon: <Pill className="h-4 w-4" />,
        },
        {
          name: "VardLabs – Labs & Imaging",
          path: "labs",
          icon: <FlaskConical className="h-4 w-4" />,
        },
        {
          name: "VardEMR – Electronic Medical Records",
          path: "emr",
          icon: <Building2 className="h-4 w-4" />,
        },
        {
          name: "VardMD Places & People",
          path: "places",
          icon: <MapPin className="h-4 w-4" />,
        },
        {
          name: "Compliance Tools",
          path: "compliance",
          icon: <Shield className="h-4 w-4" />,
        },
      ],
    },
    {
      name: "Pricing",
      path: "pricing",
      dropdown: false,
    },
    {
      name: "About",
      path: "about",
      dropdown: false,
    },
    {
      name: "Contact",
      path: "contact",
      dropdown: false,
    },
  ];

  return (
    <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => onNavigate("home")}
          >
            <img
              src={
                "https://res.cloudinary.com/dmolfx909/image/upload/v1761729659/eceee34fdab698873d92f579c53c3998755eedf3_vhwkwv.avif"
              }
              alt="VardMD"
              className="h-16 w-auto group-hover:scale-105 transition-transform duration-200"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.path}>
                {item.dropdown ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className={`flex items-center space-x-1 ${
                          currentPage.startsWith(item.path)
                            ? "text-primary bg-primary/5"
                            : ""
                        }`}
                      >
                        <span>{item.name}</span>
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-56">
                      {item.items?.map((subItem) => (
                        <DropdownMenuItem
                          key={subItem.path}
                          onClick={() => onNavigate(subItem.path)}
                          className="flex items-center space-x-2 cursor-pointer"
                        >
                          {subItem.icon}
                          <span>{subItem.name}</span>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Button
                    variant="ghost"
                    onClick={() => onNavigate(item.path)}
                    className={`${
                      currentPage === item.path
                        ? "text-primary bg-primary/5"
                        : ""
                    }`}
                  >
                    {item.name}
                  </Button>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <DarkModeToggle variant="icon-only" size="md" />
            <Button
              variant="outline"
              onClick={onLoginToApp}
              className="flex items-center space-x-2"
            >
              <Users className="h-4 w-4" />
              <span>Login to App</span>
            </Button>
            <Button
              onClick={() => onNavigate("pricing")}
              className="bg-primary hover:bg-primary/90"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-2">
            <DarkModeToggle variant="icon-only" size="sm" />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 space-y-2 border-t border-border">
            {navItems.map((item) => (
              <div key={item.path}>
                {item.dropdown ? (
                  <div className="space-y-2">
                    <div className="px-3 py-2 text-sm font-medium text-muted-foreground">
                      {item.name}
                    </div>
                    {item.items?.map((subItem) => (
                      <Button
                        key={subItem.path}
                        variant="ghost"
                        onClick={() => {
                          onNavigate(subItem.path);
                          setIsMenuOpen(false);
                        }}
                        className="w-full justify-start pl-6 text-sm"
                      >
                        {subItem.icon}
                        <span className="ml-2">{subItem.name}</span>
                      </Button>
                    ))}
                  </div>
                ) : (
                  <Button
                    variant="ghost"
                    onClick={() => {
                      onNavigate(item.path);
                      setIsMenuOpen(false);
                    }}
                    className={`w-full justify-start text-sm ${
                      currentPage === item.path
                        ? "text-primary bg-primary/5"
                        : ""
                    }`}
                  >
                    {item.name}
                  </Button>
                )}
              </div>
            ))}

            <div className="pt-4 border-t border-border space-y-2">
              <Button
                variant="outline"
                onClick={() => {
                  onLoginToApp();
                  setIsMenuOpen(false);
                }}
                className="w-full justify-start"
              >
                <Users className="h-4 w-4 mr-2" />
                Login to App
              </Button>
              <Button
                onClick={() => {
                  onNavigate("pricing");
                  setIsMenuOpen(false);
                }}
                className="w-full bg-primary hover:bg-primary/90"
              >
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
