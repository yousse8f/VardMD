import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { 
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  Send,
  Users,
  Heart,
  Shield,
  Globe,
  Headphones,
  Building
} from 'lucide-react';
import { toast } from "sonner";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    role: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    toast.success('Message sent successfully! We\'ll get back to you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      organization: '',
      role: '',
      subject: '',
      message: ''
    });
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Get help with technical issues and general questions',
      contact: 'support@vardmd.com',
      availability: '24/7 Response',
      color: 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400'
    },
    {
      icon: Phone,
      title: 'Sales Inquiries',
      description: 'Speak with our sales team about pricing and demos',
      contact: '+234 800 VARDMD',
      availability: '9 AM - 6 PM WAT',
      color: 'bg-green-50 dark:bg-green-950/50 text-green-600 dark:text-green-400'
    },
    {
      icon: Headphones,
      title: 'Customer Success',
      description: 'Get onboarding help and training resources',
      contact: 'success@vardmd.com',
      availability: '8 AM - 8 PM WAT',
      color: 'bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400'
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      description: 'Report security issues or compliance questions',
      contact: 'security@vardmd.com',
      availability: 'Priority Response',
      color: 'bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400'
    }
  ];

  const offices = [
    {
      city: 'Lagos (Headquarters)',
      address: 'Plot 15, VardMD House, Victoria Island, Lagos State',
      phone: '+234 1 234 5678',
      email: 'lagos@vardmd.com',
      hours: 'Mon-Fri: 8 AM - 6 PM WAT'
    },
    {
      city: 'Abuja',
      address: 'Suite 301, Central Business District, Abuja FCT',
      phone: '+234 9 876 5432',
      email: 'abuja@vardmd.com',
      hours: 'Mon-Fri: 8 AM - 6 PM WAT'
    },
    {
      city: 'Port Harcourt',
      address: 'Block 7, Garden City Plaza, Port Harcourt, Rivers State',
      phone: '+234 84 123 4567',
      email: 'portharcourt@vardmd.com',
      hours: 'Mon-Fri: 8 AM - 6 PM WAT'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950/30 dark:to-green-950/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="secondary" className="mb-6 bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            💬 Get in Touch
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            We're Here to Help
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Have questions about VardMD? Need support with your healthcare platform? 
            Our team is ready to assist you every step of the way.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Multiple Ways to Reach Us
            </h2>
            <p className="text-xl text-muted-foreground">
              Choose the best way to connect based on your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactMethods.map((method, index) => {
              const IconComponent = method.icon;
              return (
                <Card key={index} className="border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-lg">
                  <CardHeader className="text-center pb-4">
                    <div className={`w-12 h-12 ${method.color} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg">{method.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground text-sm mb-4">{method.description}</p>
                    <p className="font-semibold text-foreground mb-2">{method.contact}</p>
                    <Badge variant="outline" className="text-xs">
                      {method.availability}
                    </Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center">
                    <MessageSquare className="h-6 w-6 text-primary mr-3" />
                    Send us a Message
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your full name"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="your@email.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="organization">Organization</Label>
                        <Input
                          id="organization"
                          type="text"
                          value={formData.organization}
                          onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                          placeholder="Hospital/Clinic name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="role">Your Role</Label>
                        <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="patient">Patient</SelectItem>
                            <SelectItem value="doctor">Doctor/Physician</SelectItem>
                            <SelectItem value="nurse">Nurse</SelectItem>
                            <SelectItem value="admin">Hospital Administrator</SelectItem>
                            <SelectItem value="pharmacist">Pharmacist</SelectItem>
                            <SelectItem value="lab-tech">Lab Technician</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="subject">Subject *</Label>
                      <Select value={formData.subject} onValueChange={(value) => setFormData({ ...formData, subject: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="What can we help you with?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="demo">Request a Demo</SelectItem>
                          <SelectItem value="pricing">Pricing Information</SelectItem>
                          <SelectItem value="technical">Technical Support</SelectItem>
                          <SelectItem value="onboarding">Onboarding Help</SelectItem>
                          <SelectItem value="integration">Integration Questions</SelectItem>
                          <SelectItem value="compliance">Compliance & Security</SelectItem>
                          <SelectItem value="partnership">Partnership Opportunities</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us more about your needs or questions..."
                        rows={6}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      Send Message
                      <Send className="h-4 w-4 ml-2" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              
              {/* Quick Contact */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Phone className="h-6 w-6 text-primary mr-3" />
                    Quick Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950/50 rounded-full flex items-center justify-center">
                      <Phone className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Phone Support</div>
                      <div className="text-muted-foreground">+234 800 VARDMD (8276-3)</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-50 dark:bg-green-950/50 rounded-full flex items-center justify-center">
                      <Mail className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">General Inquiries</div>
                      <div className="text-muted-foreground">hello@vardmd.com</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-50 dark:bg-purple-950/50 rounded-full flex items-center justify-center">
                      <Users className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Sales Team</div>
                      <div className="text-muted-foreground">sales@vardmd.com</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-red-50 dark:bg-red-950/50 rounded-full flex items-center justify-center">
                      <Clock className="h-5 w-5 text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Business Hours</div>
                      <div className="text-muted-foreground">Mon-Fri: 8 AM - 8 PM WAT</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Office Locations */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="h-6 w-6 text-primary mr-3" />
                    Our Offices
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {offices.map((office, index) => (
                    <div key={index} className="border-l-4 border-primary pl-4">
                      <h4 className="font-semibold text-foreground mb-2">{office.city}</h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p className="flex items-start">
                          <MapPin className="h-4 w-4 mr-2 mt-0.5 text-muted-foreground/70" />
                          {office.address}
                        </p>
                        <p className="flex items-center">
                          <Phone className="h-4 w-4 mr-2 text-muted-foreground/70" />
                          {office.phone}
                        </p>
                        <p className="flex items-center">
                          <Mail className="h-4 w-4 mr-2 text-muted-foreground/70" />
                          {office.email}
                        </p>
                        <p className="flex items-center">
                          <Clock className="h-4 w-4 mr-2 text-muted-foreground/70" />
                          {office.hours}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Find Us on the Map</h2>
            <p className="text-lg text-muted-foreground">Visit our offices across Nigeria</p>
          </div>
          
          <div className="bg-muted/30 rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-muted-foreground/70 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Interactive Map</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Our offices are strategically located across Nigeria's major cities to serve you better. 
                Contact us to schedule a visit or demo at any of our locations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">Quick answers to common questions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div>
              <h3 className="font-semibold text-foreground mb-2">How quickly can I get started?</h3>
              <p className="text-muted-foreground text-sm">
                Most healthcare providers can be onboarded within 24-48 hours. We provide dedicated support 
                to ensure a smooth transition.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-foreground mb-2">Is VardMD NDPR compliant?</h3>
              <p className="text-muted-foreground text-sm">
                Yes, VardMD is fully compliant with Nigeria Data Protection Regulation (NDPR) and 
                international healthcare data standards.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-foreground mb-2">Do you offer training and support?</h3>
              <p className="text-muted-foreground text-sm">
                Absolutely! We provide comprehensive training, 24/7 support, and dedicated customer 
                success managers for all our clients.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-foreground mb-2">Can VardMD integrate with existing systems?</h3>
              <p className="text-muted-foreground text-sm">
                Yes, VardMD offers robust APIs and integration capabilities to work with your existing 
                healthcare systems and workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-red-50 dark:bg-red-950/30 border-t-4 border-red-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Shield className="h-8 w-8 text-red-600 dark:text-red-400 mr-3" />
            <h2 className="text-2xl font-bold text-red-900 dark:text-red-100">Emergency Support</h2>
          </div>
          <p className="text-red-800 dark:text-red-200 mb-4">
            For critical system issues or security emergencies, contact our priority support line:
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6">
            <div className="flex items-center">
              <Phone className="h-5 w-5 text-red-600 dark:text-red-400 mr-2" />
              <span className="text-red-900 dark:text-red-100 font-semibold">+234 800 EMERGENCY</span>
            </div>
            <div className="flex items-center">
              <Mail className="h-5 w-5 text-red-600 dark:text-red-400 mr-2" />
              <span className="text-red-900 dark:text-red-100 font-semibold">emergency@vardmd.com</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}