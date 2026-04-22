import {
  ArrowRight,
  Award,
  CheckCircle,
  Globe,
  Heart,
  Linkedin,
  Mail,
  Shield,
  Users,
  Zap,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";

interface AboutPageProps {
  onGetStarted: () => void;
}

export function AboutPage({ onGetStarted }: AboutPageProps) {
  const values = [
    {
      icon: Heart,
      title: "Patient-First",
      description:
        "Every decision we make is centered around improving patient outcomes and experience.",
      color: "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/50",
    },
    {
      icon: Shield,
      title: "Compliance-Driven",
      description:
        "We prioritize security, privacy, and regulatory compliance in everything we build.",
      color: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50",
    },
    {
      icon: Zap,
      title: "Innovation",
      description:
        "Continuously evolving healthcare technology to meet the changing needs of Nigeria.",
      color:
        "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/50",
    },
  ];

  const leadership = [
    {
      name: "Valentine Mayomi",
      role: "Chief Executive Officer & Co-Founder",
      bio: "15+ years in various health care delivery system across the US and Canada. Primary care and Geriatric specialist",
      initials: "VM",
      email: "valentine@vardmd.com",
      image: "/images/team/ValentineMayomi.avif",
    },

    {
      name: "Pascal Uzoukwu",
      role: "Chief Operating Officer & Co-Founder",
      bio: "15+ years experience and Specialty in General Medicine & Medical/Surgical Oncology",
      initials: "PU",
      email: "pascal@vardmd.com",
      image: "/images/team/PascalUzoukwu.jpg",
    },

    {
      name: "Dr. Edet N. Jacob",
      role: "Chief Medical Officer & Co-Founder",
      bio: "15+ years in U.S. healthcare systems, serving hospitals in New York and Texas with expertise in clinical leadership and healthcare strategy.",
      initials: "ENJ",
      email: "edet@vardmd.com",
      image: "/images/team/DrEdetNJacob.jpg",
    },
  ];

  const milestones = [
    {
      year: "2022",
      title: "Company Founded",
      description:
        "VardMD established with mission to transform Nigerian healthcare",
    },
    {
      year: "2023",
      title: "First 100 Providers",
      description:
        "Successfully onboarded first 100 healthcare providers across Lagos",
    },
    {
      year: "2024",
      title: "National Expansion",
      description: "Expanded to all 36 states with 500+ healthcare providers",
    },
    {
      year: "2025",
      title: "EMR Integration",
      description: "Launched comprehensive EMR and hospital management suite",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950/30 dark:to-green-950/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <Badge
              variant="secondary"
              className="mb-6 bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
            >
              🏥 About VardMD
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Transforming Healthcare Delivery Across Nigeria
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're on a mission to make quality healthcare accessible to every
              Nigerian through innovative technology that connects patients with
              providers, streamlines hospital operations, and ensures compliance
              with healthcare regulations.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Our Mission
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Simplifying healthcare delivery with unified Telemedicine &
                  EMR solutions. We believe every Nigerian deserves access to
                  quality healthcare, regardless of their location or economic
                  status.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  What Drives Us
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-muted-foreground">
                      Bridging the healthcare access gap in Nigeria
                    </span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-muted-foreground">
                      Empowering healthcare providers with modern tools
                    </span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-muted-foreground">
                      Ensuring patient data security and privacy
                    </span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-muted-foreground">
                      Building a healthier Nigeria through technology
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-100 to-green-100 dark:from-blue-950/50 dark:to-green-950/50 rounded-2xl p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-foreground mb-8">
                  Our Impact
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-card rounded-lg p-6 shadow-sm">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                      500+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Healthcare Providers
                    </div>
                  </div>
                  <div className="bg-card rounded-lg p-6 shadow-sm">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                      50K+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Patient Consultations
                    </div>
                  </div>
                  <div className="bg-card rounded-lg p-6 shadow-sm">
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                      36
                    </div>
                    <div className="text-sm text-muted-foreground">
                      States Covered
                    </div>
                  </div>
                  <div className="bg-card rounded-lg p-6 shadow-sm">
                    <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                      99.9%
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Platform Uptime
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The principles that guide everything we do at VardMD
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="border-0 shadow-lg">
                  <CardHeader className="text-center pb-4">
                    <div
                      className={`w-16 h-16 ${value.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                    >
                      <IconComponent className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">
                      {value.title}
                    </h3>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founding Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Our Story
              </h2>
              <p className="text-xl text-muted-foreground">
                How VardMD came to be
              </p>
            </div>

            <div className="prose prose-lg max-w-none">
              <div className="bg-blue-50 dark:bg-blue-950/30 rounded-2xl p-8 mb-8">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  VardMD was born from a simple observation: despite Nigeria's
                  growing economy and technological advancement, millions of
                  Nigerians still lacked access to quality healthcare. Our
                  founders, Dr. Adebayo Ogundimu and Fatima Nasir, witnessed
                  firsthand the challenges facing both patients and healthcare
                  providers.
                </p>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Dr. Ogundimu, while serving as Chief Medical Officer at Lagos
                  General Hospital, saw how outdated systems and limited reach
                  prevented excellent doctors from helping more patients.
                  Meanwhile, Fatima, fresh from her success at Paystack,
                  recognized how technology could bridge these gaps.
                </p>

                <p className="text-lg text-muted-foreground leading-relaxed">
                  Together, they envisioned a platform that would not just
                  enable telemedicine, but provide a comprehensive healthcare
                  ecosystem - from virtual consultations to full hospital
                  management, all while maintaining the highest standards of
                  security and compliance with Nigerian regulations.
                </p>
              </div>

              {/* Timeline */}
              <div className="mt-12">
                <h3 className="text-2xl font-bold text-foreground mb-8">
                  Our Journey
                </h3>
                <div className="space-y-8">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            {milestone.year}
                          </span>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-foreground">
                          {milestone.title}
                        </h4>
                        <p className="text-muted-foreground">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Meet the experienced healthcare and technology leaders driving
              VardMD forward
            </p>
          </div> 

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadership.map((leader, index) => (
              <Card key={index} className="border-0 shadow-lg text-center">
                <CardHeader className="pb-4">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                    <ImageWithFallback
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {leader.name}
                  </h3>
                  <p className="text-sm text-primary font-medium">
                    {leader.role}
                  </p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {leader.bio}
                  </p>
                  <div className="flex justify-center space-x-2">
                    <Button size="sm" variant="outline" className="p-2">
                      <Mail className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="p-2">
                      <Linkedin className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition & Awards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Recognition & Awards
            </h2>
            <p className="text-xl text-muted-foreground">
              Recognized for innovation in healthcare technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-950/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Best HealthTech Startup 2024
              </h3>
              <p className="text-muted-foreground">Nigeria FinTech Awards</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-950/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                NDPR Compliance Excellence
              </h3>
              <p className="text-muted-foreground">
                Nigeria Data Protection Bureau
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-950/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Innovation in Healthcare
              </h3>
              <p className="text-muted-foreground">West Africa Health Summit</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Join Us in Transforming Healthcare
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Whether you're a healthcare provider looking to expand your reach or
            a patient seeking quality care, VardMD is here to serve you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button
              size="lg"
              onClick={onGetStarted}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg"
            >
              Get Started Today
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg"
            >
              View Careers
              <Users className="h-5 w-5 ml-2" />
            </Button>
          </div>

          <div className="text-blue-100 text-sm">
            <p>📍 Lagos, Nigeria • 📞 +234 800 VARDMD • ✉️ hello@vardmd.com</p>
          </div>
        </div>
      </section>
    </div>
  );
}
