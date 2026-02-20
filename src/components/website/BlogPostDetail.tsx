import { ArrowLeft, Calendar, Clock, User, Share2, BookmarkPlus, Heart } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";

interface BlogPostDetailProps {
  postId: string;
  onBack: () => void;
}

export function BlogPostDetail({ postId, onBack }: BlogPostDetailProps) {
  // Mock blog post data - in real app this would come from API/props
  const blogPosts: Record<string, any> = {
    "1": {
      title: "The Future of Telemedicine in Nigeria: Bridging Healthcare Gaps",
      author: "Dr. Adunni Oladapo",
      date: "December 15, 2024",
      readTime: "8 min read",
      category: "Healthcare Technology",
      featuredImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&q=80",
      excerpt: "Exploring how telemedicine is revolutionizing healthcare delivery across Nigeria's diverse landscape.",
      content: [
        {
          type: "paragraph",
          content: "Nigeria's healthcare system is undergoing a digital transformation that promises to revolutionize how medical services are delivered across the nation. With over 200 million people spread across diverse geographical terrains, from bustling urban centers like Lagos and Abuja to remote rural communities in the Niger Delta and Northern regions, telemedicine emerges as a critical solution to bridge the healthcare accessibility gap."
        },
        {
          type: "heading",
          content: "Current Healthcare Challenges in Nigeria"
        },
        {
          type: "paragraph",
          content: "The Nigerian healthcare system faces numerous challenges that telemedicine is uniquely positioned to address. Rural communities often lack adequate healthcare infrastructure, with many areas having doctor-to-patient ratios that fall far below WHO recommendations. The concentration of specialists in major cities like Lagos, Abuja, and Port Harcourt leaves millions without access to specialized care."
        },
        {
          type: "paragraph",
          content: "Transportation costs and time barriers further compound these challenges. A patient in rural Sokoto seeking cardiac consultation in Lagos faces not just the financial burden of travel and accommodation, but also the opportunity cost of time away from work or family obligations."
        },
        {
          type: "heading",
          content: "The Telemedicine Revolution"
        },
        {
          type: "paragraph",
          content: "Telemedicine technology is breaking down these barriers by bringing healthcare directly to patients' homes and local clinics. Through high-definition video consultations, secure messaging platforms, and remote monitoring devices, patients can now access quality healthcare regardless of their geographic location."
        },
        {
          type: "paragraph",
          content: "The integration of mobile technology has been particularly transformative in Nigeria, where mobile phone penetration exceeds 80%. Smartphone-based telemedicine platforms allow patients to consult with doctors, receive prescriptions, and even undergo basic diagnostic procedures through connected devices."
        },
        {
          type: "heading",
          content: "Local Success Stories"
        },
        {
          type: "paragraph",
          content: "Several Nigerian healthcare institutions have already demonstrated the potential of telemedicine. The Lagos State University Teaching Hospital's telemedicine program has successfully provided remote consultations to over 10,000 patients across Lagos State, reducing emergency room overcrowding by 30%."
        },
        {
          type: "paragraph",
          content: "In rural Kaduna, a pilot program connecting local health centers with specialist doctors in Abuja has improved maternal health outcomes by 45%. Pregnant women can now receive prenatal consultations without traveling long distances, leading to better pregnancy monitoring and reduced complications."
        },
        {
          type: "heading",
          content: "Technology Infrastructure and Solutions"
        },
        {
          type: "paragraph",
          content: "The success of telemedicine in Nigeria depends heavily on robust technological infrastructure. Recent investments in 4G and emerging 5G networks across major Nigerian cities are creating the foundation for high-quality video consultations and real-time data transmission."
        },
        {
          type: "paragraph",
          content: "Local software development companies are creating Nigeria-specific solutions that account for local languages, cultural preferences, and healthcare practices. These platforms support consultations in English, Yoruba, Hausa, and Igbo, making healthcare more accessible to diverse populations."
        },
        {
          type: "heading",
          content: "Regulatory Framework and Compliance"
        },
        {
          type: "paragraph",
          content: "The Medical and Dental Council of Nigeria (MDCN) has established guidelines for telemedicine practice, ensuring that remote consultations maintain the same quality standards as in-person visits. These regulations cover patient privacy, data protection, prescription protocols, and cross-state medical licensing."
        },
        {
          type: "paragraph",
          content: "The National Health Insurance Scheme (NHIS) is also adapting to include telemedicine services, making remote healthcare more affordable for insured patients. This integration is expected to increase telemedicine adoption significantly over the next five years."
        },
        {
          type: "heading",
          content: "Economic Impact and Cost Savings"
        },
        {
          type: "paragraph",
          content: "Telemedicine offers substantial economic benefits for both patients and healthcare providers. Patients save an average of ₦15,000-25,000 per consultation in transportation and accommodation costs when using telemedicine instead of traveling to distant specialists."
        },
        {
          type: "paragraph",
          content: "Healthcare facilities can serve more patients efficiently, with some reporting 200-300% increases in consultation capacity. This efficiency translates to improved revenue while maintaining or enhancing quality of care."
        },
        {
          type: "heading",
          content: "Future Prospects and Innovations"
        },
        {
          type: "paragraph",
          content: "The future of telemedicine in Nigeria looks increasingly promising with emerging technologies like artificial intelligence, Internet of Things (IoT) devices, and blockchain for secure health records. AI-powered diagnostic tools are being integrated into telemedicine platforms to assist doctors in making more accurate diagnoses during remote consultations."
        },
        {
          type: "paragraph",
          content: "Wearable health monitoring devices are becoming more affordable and accessible, enabling continuous patient monitoring for chronic conditions like diabetes and hypertension. This technology allows for proactive healthcare management rather than reactive treatment."
        },
        {
          type: "paragraph",
          content: "As Nigeria continues to invest in digital infrastructure and healthcare technology, telemedicine will play an increasingly central role in achieving universal healthcare coverage. The combination of improved internet connectivity, smartphone adoption, and supportive regulatory frameworks creates an environment where telemedicine can truly transform healthcare delivery across the nation."
        }
      ],
      tags: ["Telemedicine", "Nigeria Healthcare", "Digital Health", "Medical Technology", "Rural Healthcare"]
    },
    "2": {
      title: "Digital Transformation in Nigerian Hospitals: A Comprehensive Guide",
      author: "Prof. Emeka Okafor",
      date: "December 10, 2024",
      readTime: "12 min read",
      category: "Digital Health",
      featuredImage: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80",
      excerpt: "Complete roadmap for implementing digital solutions in Nigerian healthcare facilities.",
      content: [
        {
          type: "paragraph",
          content: "The digital transformation of healthcare in Nigeria represents one of the most significant opportunities to improve patient outcomes, increase operational efficiency, and enhance the overall quality of medical services across the nation. This comprehensive guide explores the strategies, challenges, and best practices for successfully implementing digital health solutions in Nigerian hospitals and healthcare facilities."
        }
        // Additional content would continue here
      ],
      tags: ["Digital Health", "Hospital Management", "EMR", "Healthcare IT", "Nigeria"]
    },
    "3": {
      title: "Patient Data Security in the Digital Age: Nigerian Healthcare Compliance",
      author: "Dr. Kemi Adebayo",
      date: "December 5, 2024",
      readTime: "10 min read",
      category: "Healthcare Security",
      featuredImage: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
      excerpt: "Understanding data protection requirements and best practices for Nigerian healthcare providers.",
      content: [
        {
          type: "paragraph",
          content: "In an era where healthcare data breaches can have devastating consequences for both patients and healthcare providers, understanding and implementing robust data security measures has become paramount for Nigerian healthcare institutions. This article explores the critical aspects of patient data security within the context of Nigerian healthcare regulations and international best practices."
        }
        // Additional content would continue here
      ],
      tags: ["Data Security", "NDPR", "Healthcare Compliance", "Patient Privacy", "Cybersecurity"]
    }
  };

  const post = blogPosts[postId];

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Button onClick={onBack} variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Button>
          <div className="text-center">
            <h1>Blog post not found</h1>
            <p className="text-muted-foreground mt-4">The requested blog post could not be found.</p>
          </div>
        </div>
      </div>
    );
  }

  const relatedPosts = Object.entries(blogPosts)
    .filter(([id]) => id !== postId)
    .slice(0, 3)
    .map(([id, post]) => ({ id, ...post }));

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button onClick={onBack} variant="ghost" className="mb-6 hover:bg-accent">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Blog
        </Button>

        <article className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="mb-4">
              <Badge variant="secondary" className="mb-4">
                {post.category}
              </Badge>
              <h1 className="mb-4">{post.title}</h1>
              <p className="text-xl text-muted-foreground mb-6">
                {post.excerpt}
              </p>
            </div>

            {/* Meta information */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-6">
              <div className="flex items-center">
                <User className="mr-2 h-4 w-4" />
                {post.author}
              </div>
              <div className="flex items-center">
                <Calendar className="mr-2 h-4 w-4" />
                {post.date}
              </div>
              <div className="flex items-center">
                <Clock className="mr-2 h-4 w-4" />
                {post.readTime}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-3 mb-8">
              <Button variant="outline" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <BookmarkPlus className="mr-2 h-4 w-4" />
                Save
              </Button>
              <Button variant="outline" size="sm">
                <Heart className="mr-2 h-4 w-4" />
                Like
              </Button>
            </div>

            <Separator />
          </div>

          {/* Featured Image */}
          <div className="mb-8">
            <img 
              src={post.featuredImage} 
              alt={post.title}
              className="w-full h-80 object-cover rounded-lg"
            />
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none mb-12">
            {post.content.map((section: any, index: number) => {
              if (section.type === 'heading') {
                return (
                  <h2 key={index} className="mt-8 mb-4">
                    {section.content}
                  </h2>
                );
              }
              return (
                <p key={index} className="mb-6 text-muted-foreground leading-relaxed">
                  {section.content}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          <div className="mb-12">
            <Separator className="mb-6" />
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag: string, index: number) => (
                <Badge key={index} variant="outline" className="hover:bg-accent cursor-pointer">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Author Bio */}
          <Card className="mb-12">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="h-16 w-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-medium text-xl">
                  {post.author.split(' ').map((n: string) => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">{post.author}</h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    Healthcare technology expert specializing in Nigerian healthcare systems. 
                    Over 15 years of experience in digital health implementation and healthcare policy.
                  </p>
                  <Button variant="outline" size="sm">
                    Follow Author
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Related Posts */}
          <div>
            <h2 className="mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Card key={relatedPost.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="aspect-video">
                    <img 
                      src={relatedPost.featuredImage} 
                      alt={relatedPost.title}
                      className="w-full h-full object-cover rounded-t-lg"
                    />
                  </div>
                  <CardContent className="p-4">
                    <Badge variant="secondary" className="mb-2 text-xs">
                      {relatedPost.category}
                    </Badge>
                    <h4 className="font-semibold mb-2 line-clamp-2">
                      {relatedPost.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
                      {relatedPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{relatedPost.author}</span>
                      <span>{relatedPost.readTime}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}