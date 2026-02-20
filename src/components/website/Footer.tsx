import React from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { VardMDLogo } from '../VardMDLogo';
import { 
  Heart,
  Globe,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  ExternalLink,
  ArrowRight
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Products',
      links: [
        { name: 'Telemedicine Platform', path: 'telemedicine' },
        { name: 'EMR System', path: 'emr' },
        { name: 'Compliance Tools', path: 'compliance' },
        { name: 'Mobile Apps', path: 'products' },
        { name: 'Integrations', path: 'products' }
      ]
    },
    {
      title: 'Solutions',
      links: [
        { name: 'For Hospitals', path: 'products' },
        { name: 'For Clinics', path: 'products' },
        { name: 'For Pharmacies', path: 'products' },
        { name: 'For Labs & Imaging', path: 'products' },
        { name: 'For HMO Providers', path: 'products' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Support Center', path: 'contact' },
        { name: 'Contact Us', path: 'contact' },
        { name: 'System Status', path: 'contact' },
        { name: 'Training', path: 'contact' },
        { name: 'Help Center', path: 'contact' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', path: 'about' },
        { name: 'Careers', path: 'about' },
        { name: 'Contact', path: 'contact' },
        { name: 'Privacy Policy', path: 'privacy' },
        { name: 'Terms of Service', path: 'terms' }
      ]
    }
  ];

  const offices = [
    {
      city: 'Lagos',
      address: 'Plot 15, VardMD House, Victoria Island, Lagos State',
      phone: '+234 1 234 5678'
    },
    {
      city: 'Abuja',
      address: 'Suite 301, Central Business District, Abuja FCT',
      phone: '+234 9 876 5432'
    },
    {
      city: 'Port Harcourt',
      address: 'Block 7, Garden City Plaza, Port Harcourt, Rivers State',
      phone: '+234 84 123 4567'
    }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: <Facebook className="h-5 w-5" />, url: 'https://facebook.com/vardmd' },
    { name: 'Twitter', icon: <Twitter className="h-5 w-5" />, url: 'https://twitter.com/vardmd' },
    { name: 'LinkedIn', icon: <Linkedin className="h-5 w-5" />, url: 'https://linkedin.com/company/vardmd' },
    { name: 'Instagram', icon: <Instagram className="h-5 w-5" />, url: 'https://instagram.com/vardmd' },
    { name: 'YouTube', icon: <Youtube className="h-5 w-5" />, url: 'https://youtube.com/vardmd' }
  ];

  const certifications = [
    'HIPAA Ready',
    'NDPR Compliant',
    'ISO 27001',
    'SOC 2 Type II'
  ];

  return (
    <footer className="bg-card border-t border-border">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1 space-y-6">
            <div 
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => onNavigate('home')}
            >
              <VardMDLogo className="h-12 group-hover:scale-105 transition-transform duration-200" />
              <div>
                <span className="text-xl font-bold text-foreground">VardMD</span>
                <div className="flex items-center space-x-1">
                  <Globe className="h-3 w-3 text-green-600" />
                  <span className="text-xs text-muted-foreground font-medium">Healthcare Technology</span>
                </div>
              </div>
            </div>
            
            <p className="text-muted-foreground leading-relaxed">
              Unified telemedicine and EMR platform transforming healthcare delivery across Nigeria 
              with modern, compliant, and scalable solutions for providers and patients.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a href="mailto:hello@vardmd.com" className="text-muted-foreground hover:text-primary transition-colors">
                  hello@vardmd.com
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <a href="tel:+234800VARDMD" className="text-muted-foreground hover:text-primary transition-colors">
                  +234 800 VARDMD
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {footerSections.map((section) => (
                <div key={section.title}>
                  <h3 className="font-semibold text-foreground mb-4">{section.title}</h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.name}>
                        <button
                          onClick={() => onNavigate(link.path)}
                          className="text-muted-foreground hover:text-primary transition-colors text-left"
                        >
                          {link.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Office Locations */}
        <div className="mt-16 pt-8 border-t border-border">
          <h3 className="font-semibold text-foreground mb-6 text-center">Our Offices Across Nigeria</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((office, index) => (
              <div key={index} className="text-center space-y-2">
                <h4 className="font-medium text-foreground">{office.city}</h4>
                <div className="flex items-start justify-center space-x-1 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{office.address}</span>
                </div>
                <div className="flex items-center justify-center space-x-1 text-sm text-muted-foreground">
                  <Phone className="h-3 w-3" />
                  <a href={`tel:${office.phone}`} className="hover:text-primary transition-colors">
                    {office.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 pt-8 border-t border-border">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h3 className="text-xl font-semibold text-foreground">Stay Updated</h3>
            <p className="text-muted-foreground">
              Get the latest updates on healthcare technology trends and platform features
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg border border-border bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <Button size="sm" className="px-6">
                Subscribe
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="text-center space-y-4">
            <p className="text-sm text-muted-foreground">Trusted by healthcare providers across Nigeria</p>
            <div className="flex flex-wrap justify-center gap-3">
              {certifications.map((cert) => (
                <Badge key={cert} variant="outline" className="text-xs">
                  {cert}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-muted-foreground">
              <span>© {currentYear} VardMD. All rights reserved.</span>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-primary transition-colors"
                >
                  Privacy Policy
                </button>
                <button 
                  onClick={() => onNavigate('terms')}
                  className="hover:text-primary transition-colors"
                >
                  Terms of Service
                </button>
                <button 
                  onClick={() => onNavigate('contact')}
                  className="hover:text-primary transition-colors"
                >
                  Support
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>All systems operational</span>
              </div>
              <a 
                href="https://status.vardmd.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-1 hover:text-primary transition-colors"
              >
                <span>Status Page</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}