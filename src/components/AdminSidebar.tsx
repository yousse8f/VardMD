import { ReactNode } from "react";
import { Button } from "./ui/button";
import { VardMDLogo } from "./VardMDLogo";
import { DarkModeToggle } from "./DarkModeToggle";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useAuth } from "./auth/AuthProvider";
import { LogOut, ChevronRight } from "lucide-react";
import { cn } from "./ui/utils";

interface NavItem {
  id: string;
  label: string;
  icon: ReactNode;
  badge?: string | number;
}

interface AdminSidebarProps {
  portalName: string;
  navItems: NavItem[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  className?: string;
  hideLogout?: boolean;
}

export function AdminSidebar({
  portalName,
  navItems,
  activeTab,
  onTabChange,
  className = "",
  hideLogout = false
}: AdminSidebarProps) {
  const { signOut, user } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className={cn(
      "w-64 bg-card border-r border-border flex flex-col min-h-screen",
      className
    )}>
      {/* Logo at the top */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col items-center space-y-3">
          <VardMDLogo size="lg" />
          <div className="text-center">
            <h2 className="font-semibold text-foreground">{portalName}</h2>
            <p className="text-xs text-muted-foreground">Admin Portal</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant={activeTab === item.id ? "default" : "ghost"}
            className={cn(
              "w-full justify-start text-left",
              activeTab === item.id
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "hover:bg-accent"
            )}
            onClick={() => onTabChange(item.id)}
          >
            <span className="mr-3">{item.icon}</span>
            <span className="flex-1">{item.label}</span>
            {item.badge && (
              <span className={cn(
                "ml-auto px-2 py-0.5 text-xs rounded-full",
                activeTab === item.id
                  ? "bg-primary-foreground/20 text-primary-foreground"
                  : "bg-primary/10 text-primary"
              )}>
                {item.badge}
              </span>
            )}
            {activeTab === item.id && (
              <ChevronRight className="ml-2 h-4 w-4" />
            )}
          </Button>
        ))}
      </nav>

      {/* Bottom Section - User Info and Logout */}
      <div className="border-t border-border p-4 space-y-3">
        {/* Dark Mode Toggle */}
        <div className="flex items-center justify-between px-2">
          <span className="text-sm text-muted-foreground">Theme</span>
          <DarkModeToggle variant="icon-only" size="sm" />
        </div>

        {/* User Info */}
        <div className="flex items-center space-x-3 px-2 py-2 rounded-lg bg-muted/50">
          <Avatar className="h-8 w-8">
            <AvatarImage src="" alt={user?.fullName || "User"} />
            <AvatarFallback className="bg-primary text-primary-foreground">
              {user?.fullName?.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user?.fullName || 'User'}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email || ''}</p>
          </div>
        </div>

        {/* Logout Button */}
        {!hideLogout && (
          <Button
            variant="outline"
            className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={handleLogout}
          >
            <LogOut className="mr-3 h-4 w-4" />
            Logout
          </Button>
        )}
      </div>
    </div>
  );
}
