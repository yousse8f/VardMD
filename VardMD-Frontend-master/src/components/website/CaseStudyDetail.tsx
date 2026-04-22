import { ArrowLeft, MapPin, Users, TrendingUp, Calendar, Clock, Award } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";

interface CaseStudyDetailProps {
  caseStudyId: string;
  onBack: () => void;
}

export function CaseStudyDetail({ caseStudyId, onBack }: CaseStudyDetailProps) {
  // Mock case study data - in real app this would come from API/props
  const caseStudies: Record<string, any> = {
    "1": {
      title: "Lagos University Teaching Hospital: Digital EMR Transformation",
      client: "Lagos University Teaching Hospital (LUTH)",
      industry: "Healthcare",
      location: "Lagos, Nigeria",
      duration: "18 months",
      teamSize: "25 professionals",
      projectValue: "₦850 million",
      completionDate: "September 2024",
      status: "Completed",
      featuredImage: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
      overview: "Complete digital transformation of patient records management for Nigeria's premier teaching hospital, serving over 500,000 patients annually.",
      challenge: "LUTH was operating with paper-based records and legacy systems that couldn't handle the volume of 2,000+ daily patient visits. The hospital needed a comprehensive EMR solution that could integrate with existing departments, support multiple languages, and comply with Nigerian healthcare regulations.",
      solution: "Implementation of a cloud-based EMR system with real-time patient tracking, integrated billing, pharmacy management, and telemedicine capabilities. The solution included staff training, data migration from paper records, and 24/7 technical support.",
      results: [
        {
          metric: "Patient Processing Time",
          before: "45 minutes average",
          after: "12 minutes average",
          improvement: "73% reduction"
        },
        {
          metric: "Medical Record Accuracy",
          before: "78% accuracy rate",
          after: "99.2% accuracy rate",
          improvement: "21% improvement"
        },
        {
          metric: "Staff Productivity",
          before: "60 patients/day per doctor",
          after: "95 patients/day per doctor",
          improvement: "58% increase"
        },
        {
          metric: "Cost Savings",
          before: "₦45M/year operating costs",
          after: "₦28M/year operating costs",
          improvement: "₦17M annual savings"
        }
      ],
      timeline: [
        {
          phase: "Discovery & Planning",
          duration: "3 months",
          description: "Comprehensive assessment of existing systems, stakeholder interviews, and technical requirements gathering."
        },
        {
          phase: "System Development",
          duration: "8 months",
          description: "Custom EMR development with Nigerian healthcare compliance, integration with existing infrastructure."
        },
        {
          phase: "Data Migration",
          duration: "4 months",
          description: "Secure migration of 2.5 million patient records from paper and legacy digital systems."
        },
        {
          phase: "Training & Deployment",
          duration: "3 months",
          description: "Comprehensive staff training program and phased system rollout across all departments."
        }
      ],
      technologies: [
        "React Native Mobile App",
        "Node.js Backend API",
        "PostgreSQL Database",
        "AWS Cloud Infrastructure",
        "HL7 FHIR Integration",
        "Blockchain Security",
        "AI-Powered Analytics",
        "Real-time Notifications"
      ],
      testimonial: {
        quote: "This EMR transformation has revolutionized how we deliver healthcare at LUTH. Our patients experience shorter wait times, our doctors have instant access to comprehensive medical histories, and our administrative efficiency has improved dramatically. The system's ability to handle our complex workflows while maintaining the highest security standards has exceeded our expectations.",
        author: "Prof. Wasiu Adeyemo",
        title: "Chief Medical Director",
        organization: "Lagos University Teaching Hospital"
      },
      impact: {
        patients: "500,000+ patients served annually",
        doctors: "350+ healthcare providers using system",
        departments: "28 departments fully integrated",
        uptime: "99.8% system uptime achieved"
      }
    },
    "2": {
      title: "Telemedicine Network Expansion Across Northern Nigeria",
      client: "Federal Ministry of Health Nigeria",
      industry: "Public Healthcare",
      location: "Northern Nigeria (12 States)",
      duration: "24 months",
      teamSize: "45 professionals",
      projectValue: "₦2.1 billion",
      completionDate: "November 2024",
      status: "Completed",
      featuredImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
      overview: "Comprehensive telemedicine infrastructure deployment connecting rural health centers with specialist doctors in major Northern Nigerian cities.",
      challenge: "Limited specialist healthcare access in rural Northern Nigeria, with some communities traveling 200+ kilometers for specialized consultations. High maternal mortality rates and chronic disease management challenges due to geographic barriers.",
      solution: "Deployment of satellite-connected telemedicine stations in 120 rural health centers, connecting patients with specialists in Kaduna, Kano, and Abuja. Integration with mobile health units and community health worker programs.",
      // Additional properties would be defined here
    }
  };

  const caseStudy = caseStudies[caseStudyId];

  if (!caseStudy) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Button onClick={onBack} variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Careers
          </Button>
          <div className="text-center">
            <h1>Case study not found</h1>
            <p className="text-muted-foreground mt-4">The requested case study could not be found.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button onClick={onBack} variant="ghost" className="mb-6 hover:bg-accent">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Careers
        </Button>

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Badge variant="secondary" className="mb-4">
                  {caseStudy.industry}
                </Badge>
                <h1 className="mb-4">{caseStudy.title}</h1>
                <p className="text-xl text-muted-foreground mb-6">
                  {caseStudy.overview}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <MapPin className="h-5 w-5 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">{caseStudy.location}</p>
                    <p className="text-xs text-muted-foreground">Location</p>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <Clock className="h-5 w-5 text-green-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">{caseStudy.duration}</p>
                    <p className="text-xs text-muted-foreground">Duration</p>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <Users className="h-5 w-5 text-purple-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">{caseStudy.teamSize}</p>
                    <p className="text-xs text-muted-foreground">Team Size</p>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-orange-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">{caseStudy.projectValue}</p>
                    <p className="text-xs text-muted-foreground">Project Value</p>
                  </div>
                </div>
              </div>
              <div>
                <img 
                  src={caseStudy.featuredImage} 
                  alt={caseStudy.title}
                  className="w-full h-80 object-cover rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">The Challenge</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{caseStudy.challenge}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-green-600">Our Solution</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{caseStudy.solution}</p>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="mb-16">
            <h2 className="mb-8 text-center">Project Results & Impact</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {caseStudy.results.map((result: any, index: number) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{result.metric}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Before:</span>
                        <span className="font-medium">{result.before}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">After:</span>
                        <span className="font-medium text-green-600">{result.after}</span>
                      </div>
                      <Separator />
                      <div className="text-center">
                        <Badge variant="outline" className="text-blue-600 border-blue-200">
                          {result.improvement}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-16">
            <h2 className="mb-8">Project Timeline</h2>
            <div className="space-y-6">
              {caseStudy.timeline.map((phase: any, index: number) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="font-semibold">{phase.phase}</h3>
                      <Badge variant="outline" className="mt-1 sm:mt-0">
                        {phase.duration}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mt-2">{phase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Used */}
          <Card className="mb-16">
            <CardHeader>
              <CardTitle>Technologies & Tools Used</CardTitle>
              <CardDescription>
                Cutting-edge technology stack deployed for this project
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {caseStudy.technologies.map((tech: string, index: number) => (
                  <Badge key={index} variant="secondary" className="px-3 py-1">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Testimonial */}
          <Card className="mb-16 border-2 border-blue-100 dark:border-blue-900/20">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <Award className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3>Client Testimonial</h3>
              </div>
              <blockquote className="text-lg text-muted-foreground italic text-center mb-6">
                "{caseStudy.testimonial.quote}"
              </blockquote>
              <div className="text-center">
                <div className="font-semibold">{caseStudy.testimonial.author}</div>
                <div className="text-sm text-muted-foreground">{caseStudy.testimonial.title}</div>
                <div className="text-sm text-blue-600">{caseStudy.testimonial.organization}</div>
              </div>
            </CardContent>
          </Card>

          {/* Impact Metrics */}
          <div className="mb-16">
            <h2 className="mb-8 text-center">Overall Impact</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="text-center">
                <CardContent className="p-6">
                  <Users className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-blue-600 mb-1">500K+</div>
                  <div className="text-sm text-muted-foreground">Patients Served</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-green-600 mb-1">350+</div>
                  <div className="text-sm text-muted-foreground">Healthcare Providers</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <MapPin className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-purple-600 mb-1">28</div>
                  <div className="text-sm text-muted-foreground">Departments Integrated</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <Award className="h-8 w-8 text-orange-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-orange-600 mb-1">99.8%</div>
                  <div className="text-sm text-muted-foreground">System Uptime</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white p-12 rounded-xl">
            <h2 className="mb-4 text-white">Ready to Transform Your Healthcare Facility?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Let's discuss how we can help you achieve similar results
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Start Your Project
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-600">
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}