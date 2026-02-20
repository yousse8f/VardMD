import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthProvider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  Stethoscope,
  Heart,
  Pill,
  FlaskConical,
  Camera,
  User,
  ArrowRight,
  Building2,
  DollarSign
} from "lucide-react";
import { EMRDoctorDashboard } from "./dashboards/EMRDoctorDashboard";
import { EMRNurseDashboard } from "./dashboards/EMRNurseDashboard";
import { EMRAccountsDashboard } from "./dashboards/EMRAccountsDashboard";
import { PharmacyManagementDashboard } from "../pharmacy/PharmacyManagementDashboard";
import { LabImagingDashboard } from "../lab-imaging/LabImagingDashboard";
import { EMRAdminPortal } from "./EMRAdminPortal";

export type EMRRole = 'doctor' | 'nurse' | 'pharmacist' | 'lab' | 'radiology' | 'accounts' | 'admin';

interface RoleOption {
  id: EMRRole;
  label: string;
  icon: React.ElementType;
  description: string;
  color: string;
}

const roleOptions: RoleOption[] = [
  {
    id: 'doctor',
    label: 'Doctor',
    icon: Stethoscope,
    description: 'Consultations, prescriptions, and patient management',
    color: 'blue'
  },
  {
    id: 'nurse',
    label: 'Nurse',
    icon: Heart,
    description: 'Vitals, triage, nursing care, and clinical support',
    color: 'emerald'
  },
  {
    id: 'pharmacist',
    label: 'Pharmacist',
    icon: Pill,
    description: 'Prescription handling, drug inventory, and dispensing',
    color: 'purple'
  },
  {
    id: 'lab',
    label: 'Laboratory',
    icon: FlaskConical,
    description: 'Lab orders, test processing, and result validation',
    color: 'amber'
  },
  {
    id: 'radiology',
    label: 'Radiology',
    icon: Camera,
    description: 'Imaging workflows and report uploads',
    color: 'cyan'
  },
  {
    id: 'accounts',
    label: 'Accounts & Finance',
    icon: DollarSign,
    description: 'Invoices, payments, insurance claims, and financial reporting',
    color: 'green'
  },
  {
    id: 'admin',
    label: 'EMR Admin',
    icon: Building2,
    description: 'Hospital operations, ward management, and EMR system administration',
    color: 'slate'
  }
];

export function RoleBasedDashboardRouter() {
  const { user } = useAuth();
  const [selectedRole, setSelectedRole] = useState<EMRRole | null>(null);
  const [userRoles, setUserRoles] = useState<EMRRole[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log('🔍 RoleBasedDashboardRouter - User:', user);
    setIsLoading(true);
    
    // For EMR portal users (role='emr'), show all available EMR roles
    // In a real app, this would come from user permissions/assignments
    if (user?.role === 'emr' || user?.role === 'emr-admin') {
      // Show all roles for demo - in production, this would be based on user's actual assigned roles
      console.log('✅ EMR user detected, showing all roles');
      setUserRoles(['doctor', 'nurse', 'pharmacist', 'lab', 'radiology', 'accounts', 'admin']);
    } else {
      // For users with specific EMR roles already assigned, auto-select that role
      // This would be for users who have a direct EMR sub-role
      console.log('⚠️ Non-EMR user, showing default roles');
      setUserRoles(['doctor', 'nurse']); // Default to showing doctor and nurse options
    }
    
    setIsLoading(false);
  }, [user]);

  // Auto-select if user has only one role
  useEffect(() => {
    if (userRoles.length === 1 && !selectedRole) {
      setSelectedRole(userRoles[0]);
    }
  }, [userRoles, selectedRole]);

  const handleRoleSelect = (role: EMRRole) => {
    setSelectedRole(role);
    // In a real app, you might want to store this in localStorage or session
    localStorage.setItem('selectedEMRRole', role);
  };

  const handleBackToSelection = () => {
    setSelectedRole(null);
    localStorage.removeItem('selectedEMRRole');
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your portal...</p>
        </div>
      </div>
    );
  }

  // Render the appropriate dashboard based on selected role
  if (selectedRole) {
    console.log('📊 Rendering dashboard for role:', selectedRole);
    switch (selectedRole) {
      case 'doctor':
        return <EMRDoctorDashboard />;
      case 'nurse':
        return <EMRNurseDashboard />;
      case 'pharmacist':
        return <PharmacyManagementDashboard />;
      case 'lab':
      case 'radiology':
        return <LabImagingDashboard />;
      case 'accounts':
        return <EMRAccountsDashboard />;
      case 'admin':
        return <EMRAdminPortal />;
      default:
        return null;
    }
  }

  // Show role selection screen
  console.log('🎭 Showing role selection screen for roles:', userRoles);
  
  const filteredRoles = roleOptions.filter(option => userRoles.includes(option.id));
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-background to-purple-50 dark:from-slate-950 dark:via-background dark:to-slate-900 flex items-center justify-center p-4 md:p-6">
      <Card className="w-full max-w-5xl shadow-2xl border-2 backdrop-blur-sm bg-background/95">
        <CardHeader className="text-center border-b bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 pb-8 pt-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full"></div>
              <div className="relative bg-gradient-to-br from-primary to-primary/80 p-5 rounded-2xl shadow-lg">
                <User className="h-10 w-10 text-primary-foreground" />
              </div>
            </div>
          </div>
          <CardTitle className="text-3xl md:text-4xl bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
            Welcome back, {user?.fullName || 'User'}! 👋
          </CardTitle>
          <CardDescription className="text-base md:text-lg mt-3 max-w-2xl mx-auto">
            Select your role to access your personalized dashboard and start your workflow
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-8 pb-8 px-6 md:px-8">
          <div className={`grid gap-5 ${
            filteredRoles.length === 1 ? 'grid-cols-1 max-w-md mx-auto' :
            filteredRoles.length === 2 ? 'grid-cols-1 md:grid-cols-2 max-w-2xl mx-auto' :
            'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}>
            {filteredRoles.map((option) => {
                const Icon = option.icon;
                
                // Map colors to actual Tailwind classes
                const colorClasses = {
                  blue: {
                    bg: 'bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/30',
                    icon: 'text-blue-600 dark:text-blue-400',
                    border: 'border-blue-200 dark:border-blue-800',
                    hoverBorder: 'hover:border-blue-500 dark:hover:border-blue-400',
                    hoverShadow: 'hover:shadow-blue-500/20'
                  },
                  emerald: {
                    bg: 'bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/30',
                    icon: 'text-emerald-600 dark:text-emerald-400',
                    border: 'border-emerald-200 dark:border-emerald-800',
                    hoverBorder: 'hover:border-emerald-500 dark:hover:border-emerald-400',
                    hoverShadow: 'hover:shadow-emerald-500/20'
                  },
                  purple: {
                    bg: 'bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/40 dark:to-purple-800/30',
                    icon: 'text-purple-600 dark:text-purple-400',
                    border: 'border-purple-200 dark:border-purple-800',
                    hoverBorder: 'hover:border-purple-500 dark:hover:border-purple-400',
                    hoverShadow: 'hover:shadow-purple-500/20'
                  },
                  amber: {
                    bg: 'bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/40 dark:to-amber-800/30',
                    icon: 'text-amber-600 dark:text-amber-400',
                    border: 'border-amber-200 dark:border-amber-800',
                    hoverBorder: 'hover:border-amber-500 dark:hover:border-amber-400',
                    hoverShadow: 'hover:shadow-amber-500/20'
                  },
                  cyan: {
                    bg: 'bg-gradient-to-br from-cyan-100 to-cyan-200 dark:from-cyan-900/40 dark:to-cyan-800/30',
                    icon: 'text-cyan-600 dark:text-cyan-400',
                    border: 'border-cyan-200 dark:border-cyan-800',
                    hoverBorder: 'hover:border-cyan-500 dark:hover:border-cyan-400',
                    hoverShadow: 'hover:shadow-cyan-500/20'
                  },
                  green: {
                    bg: 'bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/40 dark:to-green-800/30',
                    icon: 'text-green-600 dark:text-green-400',
                    border: 'border-green-200 dark:border-green-800',
                    hoverBorder: 'hover:border-green-500 dark:hover:border-green-400',
                    hoverShadow: 'hover:shadow-green-500/20'
                  },
                  slate: {
                    bg: 'bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800/40 dark:to-slate-700/30',
                    icon: 'text-slate-600 dark:text-slate-400',
                    border: 'border-slate-200 dark:border-slate-700',
                    hoverBorder: 'hover:border-slate-500 dark:hover:border-slate-400',
                    hoverShadow: 'hover:shadow-slate-500/20'
                  }
                };
                
                const colors = colorClasses[option.color as keyof typeof colorClasses] || colorClasses.blue;
                
                return (
                  <Card
                    key={option.id}
                    className={`group relative overflow-hidden cursor-pointer transition-all duration-300 border-2 ${colors.border} ${colors.hoverBorder} hover:shadow-2xl ${colors.hoverShadow} hover:-translate-y-1 active:scale-95`}
                    onClick={() => handleRoleSelect(option.id)}
                  >
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-transparent transition-all duration-300"></div>
                    
                    <CardContent className="relative p-6 flex flex-col items-center text-center gap-4">
                      {/* Icon with animated background */}
                      <div className="relative">
                        <div className={`absolute inset-0 ${colors.bg} blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-300 rounded-full`}></div>
                        <div className={`relative ${colors.bg} p-5 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className={`h-9 w-9 ${colors.icon}`} />
                        </div>
                      </div>
                      
                      {/* Text content */}
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold tracking-tight">
                          {option.label}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {option.description}
                        </p>
                      </div>
                      
                      {/* Arrow indicator */}
                      <div className="mt-2 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-1">
                        <span className="text-sm font-medium">Continue</span>
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
          </div>

          {userRoles.length > 1 && (
            <div className="mt-8 p-5 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-xl border-2 border-primary/20">
              <div className="flex items-center justify-center gap-3 text-sm">
                <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                  <Building2 className="h-3 w-3 mr-1" />
                  Multi-Role Access
                </Badge>
                <span className="text-muted-foreground">
                  You have access to <strong className="text-foreground">{userRoles.length} roles</strong>. Choose one to continue.
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
