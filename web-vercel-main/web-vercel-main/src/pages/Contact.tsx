import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin, MessageCircle, Send, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import SEO from "@/components/SEO";
import { getLocalBusinessSchema, getBreadcrumbSchema } from "@/lib/structuredData";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Ensure page scrolls to top and renders properly on mount
  useEffect(() => {
    // Scroll to top immediately
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    
    // Force a reflow to ensure content renders
    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      // Force layout recalculation
      document.body.offsetHeight;
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send email via SMTP API endpoint
      // For Vercel: uses /api/send-email
      // For local dev: make sure Vercel CLI is running or use full URL
      const apiUrl = import.meta.env.VITE_API_URL || '/api/send-email';
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          inquiryType: formData.inquiryType,
          message: formData.message,
        }),
      });

      // Check if response has content before parsing JSON
      const contentType = response.headers.get("content-type");
      let data;
      
      if (contentType && contentType.includes("application/json")) {
        const text = await response.text();
        if (text) {
          try {
            data = JSON.parse(text);
          } catch (e) {
            throw new Error('Invalid response from server');
          }
        } else {
          data = {};
        }
      } else {
        data = {};
      }

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Contact form API is not available in local development. The form will work when deployed to Vercel. For local testing, run "npm run dev:vercel" or contact us directly at neominds90@gmail.com');
        }
        // Show more detailed error message
        const errorMsg = data.error || `Failed to send email (${response.status})`;
        const hint = data.hint ? `\n\n${data.hint}` : '';
        throw new Error(errorMsg + hint);
      }

      // Success
      toast({
        title: "Message Sent! ✅",
        description: "Thank you for your inquiry! We'll get back to you within 24 hours.",
        variant: "default",
        className: "bg-[#FF6B35] text-white border-[#FF6B35]",
      });

      // Reset form
      setFormData({ name: "", email: "", phone: "", inquiryType: "", message: "" });
    } catch (error: any) {
      console.error("Email Error:", error);
      toast({
        title: "Error Sending Message",
        description: error.message || "Something went wrong. Please try again or contact us directly at neominds90@gmail.com",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const localBusinessSchema = getLocalBusinessSchema();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" }
  ]);

  return (
    <>
      <SEO
        title="Contact Us | Book Free Demo | neominds TechHub"
        description="Contact neominds TechHub for AI training. Hyderabad office: +91 95156 54804. Book a free demo today."
        keywords="contact neomindstechhub, hands-on AI training inquiry, AI bootcamp demo, neominds techhub contact, neominds techhub Hyderabad, real client projects inquiry"
        url="/contact"
        structuredData={localBusinessSchema}
      />
      <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 relative z-10">
        {/* Header Section */}
        <div className="text-center space-y-4 mb-8 sm:mb-10 md:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]">
            Get In Touch
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            Have questions? We're here to help. Reach out to us and let's start your AI journey together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information Cards */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30">
                    <MapPin className="w-5 h-5 text-[#FF6B35]" />
                  </div>
                  <CardTitle className="text-white">Office Address</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/70 break-words">
                  Office Space No. 704, 7th Floor, 5-9-59 & 60, Moguls Court Building, Basheerbagh, Hyderabad-500001, Telangana State
                  <br />
                  <span className="text-sm">Visit us at our corporate office</span>
                </CardDescription>
                <Button
                  variant="outline"
                  className="mt-4 w-full border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35]/10"
                  asChild
                >
                  <a href="https://calendly.com/neominds90/30min" target="_blank" rel="noopener noreferrer">
                    Schedule a Visit
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30">
                    <Phone className="w-5 h-5 text-[#FF6B35]" />
                  </div>
                  <CardTitle className="text-white">Phone</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/70">
                  +91 95156 54804
                  <br />
                  <span className="text-sm">Mon - Sat, 10:00 AM - 10:00 PM</span>
                </CardDescription>
                <Button
                  variant="outline"
                  className="mt-4 w-full border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35]/10"
                  asChild
                >
                  <a href="tel:+919515654804">Call Now</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30">
                    <Mail className="w-5 h-5 text-[#FF6B35]" />
                  </div>
                  <CardTitle className="text-white">Email</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/70">
                  neominds90@gmail.com
                  <br />
                  <span className="text-sm">We'll respond within 24 hours</span>
                </CardDescription>
                <Button
                  variant="outline"
                  className="mt-4 w-full border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35]/10"
                  asChild
                >
                  <a href="mailto:neominds90@gmail.com">Send Email</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30">
                    <MessageCircle className="w-5 h-5 text-[#FF6B35]" />
                  </div>
                  <CardTitle className="text-white">WhatsApp</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/70">
                  Chat with us instantly
                  <br />
                  <span className="text-sm">Available 24/7</span>
                </CardDescription>
                <Button
                  variant="outline"
                  className="mt-4 w-full border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35]/10"
                  asChild
                >
                  <a href="https://wa.me/919515654804" target="_blank" rel="noopener noreferrer">
                    Chat on WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-white">Send us a Message</CardTitle>
                <CardDescription className="text-white/70">
                  Fill out the form below and we'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-white/90 mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        className="bg-black/50 border-white/20 text-white placeholder:text-white/40"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className="bg-black/50 border-white/20 text-white placeholder:text-white/40"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-white/90 mb-2">
                        Phone Number *
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        className="bg-black/50 border-white/20 text-white placeholder:text-white/40"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label htmlFor="inquiryType" className="block text-sm font-medium text-white/90 mb-2">
                        Inquiry Type *
                      </label>
                      <Select
                        value={formData.inquiryType}
                        onValueChange={(value) => handleChange("inquiryType", value)}
                        required
                      >
                        <SelectTrigger className="bg-black/50 border-white/20 text-white">
                          <SelectValue placeholder="Select inquiry type" />
                        </SelectTrigger>
                        <SelectContent className="bg-black border-white/20">
                          <SelectItem value="course" className="text-white">
                            Course Inquiry
                          </SelectItem>
                          <SelectItem value="corporate-training" className="text-white">
                            Corporate Training
                          </SelectItem>
                          <SelectItem value="ai-services" className="text-white">
                            AI Services
                          </SelectItem>
                          <SelectItem value="partnership" className="text-white">
                            Partnership
                          </SelectItem>
                          <SelectItem value="other" className="text-white">
                            Other
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white/90 mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      required
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      className="bg-black/50 border-white/20 text-white placeholder:text-white/40 min-h-[120px]"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-[#FF6B35] text-black hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.5)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Chat Bot Note */}
            <div className="mt-6 p-4 rounded-lg border border-[#FF6B35]/30 bg-[#FF6B35]/5 backdrop-blur-sm">
              <p className="text-sm text-white/80 text-center">
                💬 <strong>Quick Question?</strong> Our AI chatbot is available 24/7. Click the chat icon in the bottom right corner to get instant answers.
              </p>
            </div>

            {/* Google Maps Section */}
            <Card className="mt-8 border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-white flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-[#FF6B35]" />
                  Find Us on Map
                </CardTitle>
                <CardDescription className="text-white/70">
                  Visit us at our office in Hyderabad
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="w-full h-[400px] sm:h-[450px] md:h-[500px] rounded-lg overflow-hidden border border-white/10 bg-black/20">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.2345678901234!2d78.4747!3d17.3850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sMoguls+Court+Building%2C+5-9-59%2F60%2C+Basheerbagh%2C+Hyderabad%2C+Telangana+500001!5e0!3m2!1sen!2sin!4v1703000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="NeoMinds Office Location - Moguls Court Building, Basheerbagh, Hyderabad"
                    className="w-full h-full"
                  />
                </div>
                <div className="mt-4 p-4 rounded-lg bg-black/30 border border-white/10">
                  <p className="text-sm text-white/80 break-words">
                    <strong className="text-white">Office Address:</strong> Office Space No. 704, 7th Floor, 5-9-59 & 60, Moguls Court Building, Basheerbagh, Hyderabad-500001, Telangana State
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4 border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35]/10"
                    asChild
                  >
                    <a 
                      href="https://www.google.com/maps/search/?api=1&query=Moguls+Court+Building+Basheerbagh+Hyderabad" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      Open in Google Maps
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default Contact;

