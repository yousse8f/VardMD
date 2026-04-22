import React from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  FileText,
  Users,
  Calendar,
  Clock,
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  TrendingUp,
  Shield,
  Stethoscope,
  Building2,
  Globe,
  Award
} from 'lucide-react';

interface BlogPageProps {
  currentSection: string;
  onReadMore?: (postId: string) => void;
  onReadCaseStudy?: (caseStudyId: string) => void;
}

export function BlogPage({ currentSection, onReadMore, onReadCaseStudy }: BlogPageProps) {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of Telemedicine in Nigeria: Trends and Opportunities",
      excerpt: "Exploring how telemedicine is reshaping healthcare delivery across Nigeria and the opportunities it presents for healthcare providers.",
      author: "Dr. Adebayo Ogundimu",
      date: "2024-01-15",
      readTime: "8 min read",
      category: "Industry Insights",
      image: "telemedicine Nigeria future",
      featured: true
    },
    {
      id: 2,
      title: "NDPR Compliance for Nigerian Healthcare Providers: A Complete Guide",
      excerpt: "Understanding Nigeria Data Protection Regulation requirements and how to ensure your healthcare organization remains compliant.",
      author: "Aisha Bello",
      date: "2024-01-10",
      readTime: "12 min read",
      category: "Compliance",
      image: "data protection healthcare Nigeria",
      featured: false
    },
    {
      id: 3,
      title: "Implementing EMR Systems in Nigerian Hospitals: Best Practices",
      excerpt: "Lessons learned from successful EMR implementations across various hospital sizes and types in Nigeria.",
      author: "Dr. Chinedu Okafor",
      date: "2024-01-05",
      readTime: "10 min read",
      category: "Technology",
      image: "EMR system hospital Nigeria",
      featured: false
    },
    {
      id: 4,
      title: "HMO Integration: Streamlining Healthcare Billing in Nigeria",
      excerpt: "How automated HMO integration can reduce administrative overhead and improve cash flow for healthcare providers.",
      author: "Fatima Al-Rashid",
      date: "2023-12-28",
      readTime: "6 min read",
      category: "Business",
      image: "HMO billing Nigeria healthcare",
      featured: false
    }
  ];

  const caseStudies = [
    {
      title: "Lagos University Teaching Hospital: 300% Increase in Patient Consultations",
      organization: "Lagos University Teaching Hospital",
      challenge: "Limited capacity for in-person consultations during pandemic",
      solution: "Implemented comprehensive telemedicine platform with EMR integration",
      results: [
        "300% increase in daily patient consultations",
        "45% reduction in patient wait times",
        "₦12M annual savings in operational costs",
        "98% patient satisfaction rating"
      ],
      image: "Lagos hospital telemedicine success",
      duration: "6 months implementation"
    },
    {
      title: "Federal Medical Centre Abuja: Complete Digital Transformation",
      organization: "Federal Medical Centre, Abuja",
      challenge: "Paper-based records and inefficient workflow management",
      solution: "Full EMR system with integrated lab, pharmacy, and billing modules",
      results: [
        "100% paperless medical records",
        "60% faster lab result turnaround",
        "40% improvement in staff productivity",
        "₦8M reduction in administrative costs"
      ],
      image: "federal medical centre digital transformation",
      duration: "8 months implementation"
    },
    {
      title: "Garki Hospital: Streamlined Multi-Location Operations",
      organization: "Garki Hospital Network",
      challenge: "Managing patient data across multiple locations",
      solution: "Multi-tenant EMR system with centralized patient records",
      results: [
        "Unified patient records across 5 locations",
        "50% reduction in duplicate tests",
        "30% improvement in care coordination",
        "₦5M savings from reduced redundancies"
      ],
      image: "multi location hospital management",
      duration: "4 months implementation"
    }
  ];

  const resources = [
    {
      title: "Healthcare Technology Implementation Guide",
      description: "Complete guide to implementing healthcare technology in Nigerian hospitals",
      type: "PDF Guide",
      size: "2.5 MB",
      icon: <BookOpen className="h-6 w-6 text-primary" />,
      downloadUrl: "#"
    },
    {
      title: "NDPR Compliance Checklist for Healthcare",
      description: "Step-by-step checklist to ensure your healthcare organization meets NDPR requirements",
      type: "PDF Checklist",
      size: "1.2 MB",
      icon: <Shield className="h-6 w-6 text-primary" />,
      downloadUrl: "#"
    },
    {
      title: "ROI Calculator for Healthcare Technology",
      description: "Calculate the return on investment for implementing telemedicine and EMR systems",
      type: "Excel Tool",
      size: "800 KB",
      icon: <TrendingUp className="h-6 w-6 text-primary" />,
      downloadUrl: "#"
    },
    {
      title: "API Documentation",
      description: "Complete technical documentation for MedCare Nigeria platform APIs",
      type: "Online Documentation",
      size: "Web Resource",
      icon: <FileText className="h-6 w-6 text-primary" />,
      downloadUrl: "#"
    }
  ];

  const webinars = [
    {
      title: "Telemedicine Best Practices for Nigerian Healthcare Providers",
      date: "2024-02-15",
      time: "2:00 PM WAT",
      duration: "60 minutes",
      presenter: "Dr. Adebayo Ogundimu",
      status: "upcoming",
      registrationUrl: "#"
    },
    {
      title: "Healthcare Data Security and NDPR Compliance",
      date: "2024-02-22",
      time: "10:00 AM WAT",
      duration: "45 minutes",
      presenter: "Aisha Bello",
      status: "upcoming",
      registrationUrl: "#"
    },
    {
      title: "EMR Implementation: Lessons from Successful Deployments",
      date: "2024-01-25",
      time: "3:00 PM WAT",
      duration: "60 minutes",
      presenter: "Dr. Chinedu Okafor",
      status: "recorded",
      registrationUrl: "#"
    }
  ];

  const renderBlogSection = () => (
    <div className="space-y-16">
      {/* Featured Post */}
      {blogPosts.filter(post => post.featured).map(post => (
        <Card key={post.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="relative h-64 lg:h-auto">
              <ImageWithFallback
                src={`https://images.unsplash.com/photo-1582750433449-648ed127bb54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU2NTM1NTAwfDA&ixlib=rb-4.1.0&q=80&w=800`}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <Badge className="absolute top-4 left-4 bg-primary">Featured</Badge>
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="space-y-4">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <Badge variant="secondary">{post.category}</Badge>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">By {post.author}</span>
                  <Button 
                    variant="ghost" 
                    className="p-0 h-auto text-primary hover:text-primary/80"
                    onClick={() => onReadMore?.(post.id.toString())}
                  >
                    Read More <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      ))}

      {/* Recent Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.filter(post => !post.featured).map(post => (
          <Card key={post.id} className="group hover:shadow-lg transition-all duration-300">
            <div className="relative h-48 overflow-hidden">
              <ImageWithFallback
                src={`https://images.unsplash.com/photo-1582750433449-648ed127bb54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU2NTM1NTAwfDA&ixlib=rb-4.1.0&q=80&w=600`}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <Badge className="absolute top-4 left-4" variant="secondary">{post.category}</Badge>
            </div>
            <CardHeader>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{post.readTime}</span>
                </div>
              </div>
              <CardTitle className="text-lg group-hover:text-primary transition-colors">{post.title}</CardTitle>
              <CardDescription>{post.excerpt}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">By {post.author}</span>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="p-0 h-auto text-primary hover:text-primary/80"
                  onClick={() => onReadMore?.(post.id.toString())}
                >
                  Read More <ArrowRight className="h-3 w-3 ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderCaseStudiesSection = () => (
    <div className="space-y-12">
      {caseStudies.map((study, index) => (
        <Card key={index} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
            <div className="relative h-64 lg:h-auto">
              <ImageWithFallback
                src={`https://images.unsplash.com/photo-1582750433449-648ed127bb54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU2NTM1NTAwfDA&ixlib=rb-4.1.0&q=80&w=800`}
                alt={study.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="lg:col-span-2 p-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 mb-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium text-primary">{study.organization}</span>
                    <Badge variant="outline" className="text-xs">{study.duration}</Badge>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">{study.title}</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Challenge</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{study.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Solution</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{study.solution}</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Results Achieved</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {study.results.map((result, resultIndex) => (
                      <div key={resultIndex} className="flex items-center space-x-2">
                        <Award className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{result}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button 
                  variant="outline" 
                  className="w-fit"
                  onClick={() => onReadCaseStudy?.(index.toString())}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Read Full Case Study
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  const renderResourcesSection = () => (
    <div className="space-y-12">
      {/* Downloadable Resources */}
      <div>
        <h3 className="text-2xl font-bold text-foreground mb-8">Downloadable Resources</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resources.map((resource, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-start space-x-4">
                  <div className="group-hover:scale-110 transition-transform duration-300">
                    {resource.icon}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{resource.title}</CardTitle>
                    <CardDescription className="mt-2">{resource.description}</CardDescription>
                    <div className="flex items-center space-x-4 mt-3 text-sm text-muted-foreground">
                      <span>{resource.type}</span>
                      <span>•</span>
                      <span>{resource.size}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Download Resource
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Webinars */}
      <div>
        <h3 className="text-2xl font-bold text-foreground mb-8">Webinars & Events</h3>
        <div className="space-y-4">
          {webinars.map((webinar, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <Badge variant={webinar.status === 'upcoming' ? 'default' : 'secondary'}>
                        {webinar.status === 'upcoming' ? 'Upcoming' : 'Recorded'}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {webinar.date} • {webinar.time} • {webinar.duration}
                      </span>
                    </div>
                    <h4 className="text-lg font-semibold text-foreground mb-1">{webinar.title}</h4>
                    <p className="text-sm text-muted-foreground">Presented by {webinar.presenter}</p>
                  </div>
                  <Button variant={webinar.status === 'upcoming' ? 'default' : 'outline'}>
                    {webinar.status === 'upcoming' ? 'Register Now' : 'Watch Recording'}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );

  const getSectionTitle = () => {
    switch (currentSection) {
      case 'blog':
        return 'Healthcare Technology Blog';
      case 'case-studies':
        return 'Success Stories & Case Studies';
      case 'docs':
        return 'Resources & Documentation';
      default:
        return 'Healthcare Technology Blog';
    }
  };

  const getSectionDescription = () => {
    switch (currentSection) {
      case 'blog':
        return 'Insights, trends, and expert perspectives on healthcare technology in Nigeria';
      case 'case-studies':
        return 'Real-world success stories from Nigerian healthcare providers using our platform';
      case 'docs':
        return 'Guides, documentation, and resources to help you succeed with healthcare technology';
      default:
        return 'Insights, trends, and expert perspectives on healthcare technology in Nigeria';
    }
  };

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'case-studies':
        return renderCaseStudiesSection();
      case 'docs':
        return renderResourcesSection();
      default:
        return renderBlogSection();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 to-orange-500/5 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <Badge variant="secondary" className="w-fit mx-auto">
              🇳🇬 {getSectionTitle()}
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
              {getSectionTitle()}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {getSectionDescription()}
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {renderCurrentSection()}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-primary to-orange-500 text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Stay Updated with Healthcare Technology Trends
          </h2>
          <p className="text-xl opacity-90 mb-8 leading-relaxed">
            Subscribe to our newsletter for the latest insights, case studies, and best practices 
            in Nigerian healthcare technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-foreground border-0 focus:outline-none focus:ring-2 focus:ring-primary-foreground"
            />
            <Button 
              size="lg" 
              variant="secondary"
              className="px-8"
            >
              Subscribe
            </Button>
          </div>
          <p className="text-sm opacity-75 mt-4">
            Join 500+ healthcare professionals receiving our weekly insights
          </p>
        </div>
      </section>
    </div>
  );
}