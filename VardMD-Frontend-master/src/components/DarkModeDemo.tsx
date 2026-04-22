import React from 'react';
import { useTheme } from './ThemeProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { DarkModeToggle, DarkModeSwitch } from './DarkModeToggle';
import { 
  Palette, 
  Sun, 
  Moon, 
  Monitor, 
  Heart,
  Shield,
  Activity
} from 'lucide-react';

export function DarkModeDemo() {
  const { theme } = useTheme();

  return (
    <div className="container mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-primary" />
                MedCare Nigeria - Dark Mode Demo
              </CardTitle>
              <CardDescription>
                Experience our telemedicine platform in both light and dark themes
              </CardDescription>
            </div>
            <Badge variant={theme === 'dark' ? 'default' : 'secondary'}>
              {theme === 'dark' ? (
                <><Moon className="h-3 w-3 mr-1" /> Dark Mode</>
              ) : (
                <><Sun className="h-3 w-3 mr-1" /> Light Mode</>
              )}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Theme Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Toggle Button</h4>
                  <p className="text-sm text-muted-foreground">Icon-based toggle</p>
                </div>
                <DarkModeToggle />
              </div>
            </Card>
            
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Switch Control</h4>
                  <p className="text-sm text-muted-foreground">Animated switch</p>
                </div>
                <DarkModeSwitch />
              </div>
            </Card>
            
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Text Button</h4>
                  <p className="text-sm text-muted-foreground">Full button</p>
                </div>
                <DarkModeToggle variant="default" size="sm" showTooltip={false} />
              </div>
            </Card>
          </div>

          {/* Sample Healthcare Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="p-4 border-l-4 border-l-primary">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Heart className="h-4 w-4 text-red-500" />
                    <h4 className="font-medium">Patient Care</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Quality healthcare for all Nigerians
                  </p>
                  <Badge variant="outline">Active</Badge>
                </div>
              </div>
            </Card>

            <Card className="p-4 border-l-4 border-l-green-500">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-green-500" />
                    <h4 className="font-medium">HMO Coverage</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive insurance support
                  </p>
                  <Badge variant="outline">Verified</Badge>
                </div>
              </div>
            </Card>

            <Card className="p-4 border-l-4 border-l-blue-500">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-blue-500" />
                    <h4 className="font-medium">Real-time Monitoring</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    24/7 health tracking system
                  </p>
                  <Badge variant="outline">Online</Badge>
                </div>
              </div>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <Button variant="default">
              Primary Action
            </Button>
            <Button variant="secondary">
              Secondary Action
            </Button>
            <Button variant="outline">
              Outline Button
            </Button>
            <Button variant="ghost">
              Ghost Button
            </Button>
            <Button variant="destructive" size="sm">
              Remove
            </Button>
          </div>

          {/* Theme Information */}
          <Card className="bg-muted/50 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-primary/20">
                <Monitor className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="font-medium">
                  Currently using {theme === 'dark' ? 'dark' : 'light'} theme
                </p>
                <p className="text-sm text-muted-foreground">
                  Theme preference is automatically saved and will persist across sessions
                </p>
              </div>
            </div>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}