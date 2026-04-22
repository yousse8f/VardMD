import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { 
  Building2, 
  Stethoscope, 
  Bed, 
  Users, 
  Bell, 
  CreditCard, 
  FileText,
  ChevronRight,
  Activity,
  ShieldCheck,
  Globe,
  Palette,
  UserCog,
  AlertTriangle,
  DollarSign,
  BarChart3,
  Clock,
  CheckCircle,
  ArrowRight,
  Zap,
  Database,
  Wifi,
  HardDrive,
  TrendingUp
} from "lucide-react";
import type { SettingsSection } from "./EMRSettings";

interface SettingsDashboardProps {
  onNavigateToSection: (section: SettingsSection) => void;
  recentActivities: Array<{
    id: string;
    type: string;
    action: string;
    user: string;
    timestamp: string;
    status: string;
  }>;
  currentTenant: {
    id: string;
    name: string;
    location: string;
    type: string;
    status: string;
  };
}

export function SettingsDashboard({ 
  onNavigateToSection, 
  recentActivities, 
  currentTenant 
}: SettingsDashboardProps) {
  
  // Mock system health data
  const systemHealth = {
    overall: 98,
    database: 99,
    api: 97,
    storage: 95,
    network: 98
  };

  // Mock configuration completion data
  const configCompleteness = {
    general: 100,
    clinical: 85,
    wardBed: 70,
    userRole: 90,
    alerts: 60,
    billing: 45,
    audit: 95
  };

  const settingsCards = [
    {
      id: 'general',
      title: 'General Settings',
      description: 'Hospital profile, branding, timezone, and consultation defaults',
      icon: Building2,
      color: 'bg-blue-500',
      completeness: configCompleteness.general,
      lastUpdated: '2 hours ago',
      items: ['Hospital profile', 'Logo & branding', 'Timezone settings', 'Consultation defaults'],
      status: 'complete'
    },
    {
      id: 'clinical',
      title: 'Clinical Configuration',
      description: 'Vitals setup, procedures, medication formulary, and charting templates',
      icon: Stethoscope,
      color: 'bg-green-500',
      completeness: configCompleteness.clinical,
      lastUpdated: '4 hours ago',
      items: ['Vitals configuration', 'Procedure catalog', 'Medication formulary', 'Chart templates'],
      status: 'in-progress'
    },
    {
      id: 'ward-bed',
      title: 'Ward & Bed Setup',
      description: 'Ward configuration, bed allocation rules, and capacity management',
      icon: Bed,
      color: 'bg-purple-500',
      completeness: configCompleteness.wardBed,
      lastUpdated: '1 day ago',
      items: ['Ward setup', 'Bed allocation', 'Capacity rules', 'Transfer policies'],
      status: 'needs-attention'
    },
    {
      id: 'user-role',
      title: 'User & Role Management',
      description: 'Staff management, role definitions, and permission matrix',
      icon: Users,
      color: 'bg-orange-500',
      completeness: configCompleteness.userRole,
      lastUpdated: '3 hours ago',
      items: ['User management', 'Role definitions', 'Permission matrix', 'Access control'],
      status: 'in-progress'
    },
    {
      id: 'alerts',
      title: 'Alerts & Notifications',
      description: 'Clinical alerts, notification channels, and escalation policies',
      icon: Bell,
      color: 'bg-red-500',
      completeness: configCompleteness.alerts,
      lastUpdated: '5 hours ago',
      items: ['Clinical alerts', 'Notification channels', 'Escalation rules', 'Alert thresholds'],
      status: 'needs-attention'
    },
    {
      id: 'billing',
      title: 'Billing & Insurance',
      description: 'Billing codes, insurance payers, claims management, and pricing',
      icon: CreditCard,
      color: 'bg-yellow-500',
      completeness: configCompleteness.billing,
      lastUpdated: '2 days ago',
      items: ['Billing codes', 'Insurance payers', 'Claims config', 'Pricing models'],
      status: 'incomplete'
    },
    {
      id: 'audit',
      title: 'Audit & Compliance',
      description: 'Audit logs, compliance rules, data retention, and security policies',
      icon: FileText,
      color: 'bg-gray-500',
      completeness: configCompleteness.audit,
      lastUpdated: '1 hour ago',
      items: ['Audit logs', 'Compliance rules', 'Data retention', 'Security policies'],
      status: 'complete'
    },
    {
      id: 'rules-automation',
      title: 'Rules & Automation',
      description: 'Create automated workflows, alerts, and system rules for EMR operations',
      icon: Zap,
      color: 'bg-indigo-500',
      completeness: 100,
      lastUpdated: 'Just now',
      items: ['Automation rules', 'Alert triggers', 'Workflow automation', 'Task escalation'],
      status: 'complete'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'complete':
        return <Badge variant="default" className="bg-green-100 text-green-800">Complete</Badge>;
      case 'in-progress':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">In Progress</Badge>;
      case 'needs-attention':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800">Needs Attention</Badge>;
      case 'incomplete':
        return <Badge variant="destructive" className="bg-red-100 text-red-800">Incomplete</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getHealthColor = (percentage: number) => {
    if (percentage >= 95) return 'text-green-600';
    if (percentage >= 85) return 'text-yellow-600';
    return 'text-red-600';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-NG', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'general':
        return <Building2 className="h-4 w-4 text-blue-500" />;
      case 'clinical':
        return <Stethoscope className="h-4 w-4 text-green-500" />;
      case 'ward-bed':
        return <Bed className="h-4 w-4 text-purple-500" />;
      case 'user-role':
        return <Users className="h-4 w-4 text-orange-500" />;
      case 'alerts':
        return <Bell className="h-4 w-4 text-red-500" />;
      case 'billing':
        return <CreditCard className="h-4 w-4 text-yellow-500" />;
      case 'audit':
        return <FileText className="h-4 w-4 text-gray-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* System Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="card-green">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <Activity className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemHealth.overall}%</div>
            <p className="text-xs">All systems operational</p>
            <div className="mt-2">
              <Progress value={systemHealth.overall} className="h-2 bg-white/20" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-blue">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Configuration Complete</CardTitle>
            <CheckCircle className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78%</div>
            <p className="text-xs">5 of 7 sections complete</p>
            <div className="mt-2">
              <Progress value={78} className="h-2 bg-white/20" />
            </div>
          </CardContent>
        </Card>

        <Card className="card-purple">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">145</div>
            <p className="text-xs">+12 from last week</p>
            <div className="flex items-center gap-1 text-xs mt-1">
              <TrendingUp className="h-3 w-3" />
              +8.3%
            </div>
          </CardContent>
        </Card>

        <Card className="card-amber">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alerts Today</CardTitle>
            <Bell className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs">8 critical, 15 warnings</p>
            <div className="flex items-center gap-1 text-xs mt-1">
              <AlertTriangle className="h-3 w-3" />
              Needs attention
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Settings Categories */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Configuration Categories</h2>
            <p className="text-gray-600">Configure your EMR system settings and preferences</p>
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            Backup Configuration
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {settingsCards.map((card, index) => {
            const IconComponent = card.icon;
            const cardColors = ['card-blue', 'card-green', 'card-purple', 'card-orange', 'card-red', 'card-amber', 'card-teal'];
            const cardClass = cardColors[index % cardColors.length];
            
            return (
              <Card 
                key={card.id} 
                className={`${cardClass} hover:shadow-lg transition-all duration-200 cursor-pointer group`}
                onClick={() => onNavigateToSection(card.id as SettingsSection)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="p-3 rounded-lg bg-white/20 mb-3">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-white/20 text-white border-white/30">{card.status.replace('-', ' ')}</Badge>
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                  <CardTitle className="text-lg">{card.title}</CardTitle>
                  <CardDescription className="text-white/90 text-sm">
                    {card.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Configuration Progress</span>
                        <span className="text-sm">{card.completeness}%</span>
                      </div>
                      <Progress value={card.completeness} className="h-2 bg-white/20" />
                    </div>
                    
                    <div>
                      <p className="text-xs mb-2">Key components:</p>
                      <div className="grid grid-cols-2 gap-1">
                        {card.items.slice(0, 4).map((item, idx) => (
                          <div key={idx} className="text-xs flex items-center gap-1">
                            <div className="h-1 w-1 bg-white/80 rounded-full" />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center pt-2 border-t border-white/20">
                      <span className="text-xs">Last updated: {card.lastUpdated}</span>
                      <Button variant="ghost" size="sm" className="h-auto p-1 bg-white/10 hover:bg-white/20">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Recent Activities and System Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Configuration Changes
            </CardTitle>
            <CardDescription>Latest updates to your EMR settings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 p-3 border rounded-lg">
                  {getActivityIcon(activity.type)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-gray-500">by {activity.user}</p>
                    <p className="text-xs text-gray-400">{formatDate(activity.timestamp)}</p>
                  </div>
                  <Badge variant={activity.status === 'completed' ? 'default' : 'secondary'} className="text-xs">
                    {activity.status}
                  </Badge>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t">
              <Button variant="outline" className="w-full" onClick={() => onNavigateToSection('audit')}>
                View Full Audit Log
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* System Status Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              System Performance
            </CardTitle>
            <CardDescription>Real-time system health metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Database className="h-4 w-4 text-blue-500" />
                  <div>
                    <p className="text-sm font-medium">Database</p>
                    <p className={`text-sm ${getHealthColor(systemHealth.database)}`}>
                      {systemHealth.database}%
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Wifi className="h-4 w-4 text-green-500" />
                  <div>
                    <p className="text-sm font-medium">API Services</p>
                    <p className={`text-sm ${getHealthColor(systemHealth.api)}`}>
                      {systemHealth.api}%
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <HardDrive className="h-4 w-4 text-purple-500" />
                  <div>
                    <p className="text-sm font-medium">Storage</p>
                    <p className={`text-sm ${getHealthColor(systemHealth.storage)}`}>
                      {systemHealth.storage}%
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-orange-500" />
                  <div>
                    <p className="text-sm font-medium">Network</p>
                    <p className={`text-sm ${getHealthColor(systemHealth.network)}`}>
                      {systemHealth.network}%
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Overall System Health</span>
                  <span className={`text-sm font-semibold ${getHealthColor(systemHealth.overall)}`}>
                    {systemHealth.overall}%
                  </span>
                </div>
                <Progress value={systemHealth.overall} className="h-3" />
                <p className="text-xs text-gray-500 mt-2">
                  Last updated: {new Date().toLocaleTimeString('en-NG')}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}