import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, MessageCircle, Send, Loader2, Sparkles, Clock, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import SEO from "@/components/SEO";
import { getLocalBusinessSchema, getBreadcrumbSchema } from "@/lib/structuredData";
import { Breadcrumb } from "@/components/Breadcrumb";

const inquiryOptions = [
  { id: "course", label: "Course Inquiry" },
  { id: "corporate-training", label: "Corporate Training" },
  { id: "ai-services", label: "AI Services" },
  { id: "partnership", label: "Partnership" },
  { id: "other", label: "Other Inquiry" },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "course",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const inquiryLabel = inquiryOptions.find(o => o.id === formData.inquiryType)?.label || formData.inquiryType;

    const waMessage =
      `*NEW INQUIRY FOR NEOMINDS TECHHUB*%0A%0A` +
      `*Name:* ${encodeURIComponent(formData.name)}%0A` +
      `*Phone:* ${encodeURIComponent(formData.phone)}%0A` +
      `*Email:* ${encodeURIComponent(formData.email)}%0A` +
      `*Inquiry Type:* ${encodeURIComponent(inquiryLabel)}%0A` +
      `*Message:* ${encodeURIComponent(formData.message || "I am interested in learning more about NeoMinds TechHub.")}`;

    const waUrl = `https://wa.me/919515654804?text=${waMessage}`;

    toast({
      title: "Redirecting to WhatsApp... 💬",
      description: "Opening direct chat with our counselor (+91 95156 54804).",
      variant: "default",
      className: "bg-emerald-600 text-white border-emerald-500 shadow-2xl",
    });

    setTimeout(() => {
      window.open(waUrl, "_blank");
      setIsSubmitting(false);
      setFormData({ name: "", email: "", phone: "", inquiryType: "course", message: "" });
    }, 600);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const localBusinessSchema = getLocalBusinessSchema();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" },
  ]);

  return (
    <>
      <SEO
        title="Contact Us | Book Free Demo | NeoMinds TechHub"
        description="Get in touch with NeoMinds TechHub for AI training. Hyderabad office: +91 95156 54804. Book a free demo and start your AI journey today!"
        keywords="contact neomindstechhub, hands-on AI training inquiry, AI bootcamp demo, NeoMinds TechHub contact, NeoMinds TechHub Hyderabad, real client projects inquiry"
        url="/contact"
        structuredData={localBusinessSchema}
      />
      <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 relative z-10">
          <Breadcrumb items={[{ label: "Contact", href: "/contact" }]} />
          
          {/* Header Section */}
          <div className="text-center space-y-4 mb-10 sm:mb-14">
            <Badge className="bg-[#FF6B35]/20 text-[#FF6B35] border-[#FF6B35]/40 px-3.5 py-1 text-xs uppercase tracking-wider font-bold">
              Direct Communication Channel
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Get In Touch With NeoMinds TechHub
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/70 max-w-2xl mx-auto px-4 leading-relaxed">
              Have questions about AI training programs or custom technical services? Reach out and start your journey with us.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Contact Information Cards */}
            <div className="lg:col-span-4 space-y-5">
              {/* Office Address Card */}
              <CardSpotlight
                color="rgba(255, 107, 53, 0.15)"
                borderGlowColor="rgba(255, 107, 53, 0.4)"
                className="rounded-2xl p-6 text-white space-y-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-[#FF6B35]/15 border border-[#FF6B35]/30">
                    <MapPin className="w-5 h-5 text-[#FF6B35]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">Office Address</h3>
                    <p className="text-xs text-[#FF6B35] font-medium">Corporate Headquarters</p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  Office Space No. 704, 7th Floor, 5-9-59 & 60, Moguls Court Building, Basheerbagh, Hyderabad-500001, Telangana State
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-[#FF6B35]/40 text-[#FF6B35] hover:bg-[#FF6B35]/10 font-semibold"
                  asChild
                >
                  <a href="https://calendly.com/neominds90/30min" target="_blank" rel="noopener noreferrer">
                    Schedule a Personal Visit
                  </a>
                </Button>
              </CardSpotlight>

              {/* Phone Card */}
              <CardSpotlight
                color="rgba(255, 140, 66, 0.15)"
                borderGlowColor="rgba(255, 140, 66, 0.4)"
                className="rounded-2xl p-6 text-white space-y-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-[#FF8C42]/15 border border-[#FF8C42]/30">
                    <Phone className="w-5 h-5 text-[#FF8C42]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">Phone Hotline</h3>
                    <p className="text-xs text-[#FF8C42] font-medium">Mon - Sat, 10:00 AM - 10:00 PM</p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-white/90">
                  +91 95156 54804
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-[#FF8C42]/40 text-[#FF8C42] hover:bg-[#FF8C42]/10 font-semibold"
                  asChild
                >
                  <a href="tel:+919515654804">Call Admission Desk</a>
                </Button>
              </CardSpotlight>

              {/* Email Card */}
              <CardSpotlight
                color="rgba(255, 107, 53, 0.15)"
                borderGlowColor="rgba(255, 107, 53, 0.4)"
                className="rounded-2xl p-6 text-white space-y-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-[#FF6B35]/15 border border-[#FF6B35]/30">
                    <Mail className="w-5 h-5 text-[#FF6B35]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">Official Email</h3>
                    <p className="text-xs text-[#FF6B35] font-medium">24-Hour Response Guarantee</p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-white/90">
                  support@neomindstechhub.com
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-[#FF6B35]/40 text-[#FF6B35] hover:bg-[#FF6B35]/10 font-semibold"
                  asChild
                >
                  <a href="mailto:support@neomindstechhub.com">Send Email Query</a>
                </Button>
              </CardSpotlight>

              {/* WhatsApp Card */}
              <CardSpotlight
                color="rgba(34, 197, 94, 0.15)"
                borderGlowColor="rgba(34, 197, 94, 0.4)"
                className="rounded-2xl p-6 text-white space-y-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-green-500/15 border border-green-500/30">
                    <MessageCircle className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">WhatsApp Support</h3>
                    <p className="text-xs text-green-400 font-medium">Instant Chat 24/7</p>
                  </div>
                </div>
                <p className="text-xs text-white/70">
                  Connect directly with our tech counsellors on WhatsApp.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-green-500/40 text-green-400 hover:bg-green-500/10 font-semibold"
                  asChild
                >
                  <a href="https://wa.me/message/66JOVUC6IVP3G1" target="_blank" rel="noopener noreferrer">
                    Open Instant WhatsApp Chat
                  </a>
                </Button>
              </CardSpotlight>
            </div>

            {/* Interactive Glassmorphic Contact Form */}
            <div className="lg:col-span-8 space-y-8">
              <CardSpotlight
                color="rgba(255, 107, 53, 0.15)"
                borderGlowColor="rgba(255, 107, 53, 0.5)"
                className="rounded-[32px] p-6 sm:p-8 md:p-10 luminous-border text-white shadow-2xl relative overflow-hidden"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Send Us A Message</h2>
                      <p className="text-sm text-white/70 mt-1">
                        Fill out the form below to receive a personalized callback or details.
                      </p>
                    </div>
                    <Sparkles className="w-6 h-6 text-[#FF6B35] hidden sm:block animate-pulse" />
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Inquiry Type Interactive Selection Chips */}
                    <div className="space-y-2.5">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/60">
                        What would you like to discuss? *
                      </label>
                      <div className="flex flex-wrap gap-2.5">
                        {inquiryOptions.map((opt) => {
                          const isSelected = formData.inquiryType === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleChange("inquiryType", opt.id)}
                              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 border ${
                                isSelected
                                  ? "bg-[#FF6B35] text-white border-[#FF6B35] shadow-[0_0_20px_rgba(255,107,53,0.4)] scale-105"
                                  : "bg-white/[0.04] text-white/70 border-white/10 hover:border-white/30 hover:text-white"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Inputs Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-white/70">
                          Full Name *
                        </label>
                        <Input
                          id="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          className="bg-black/60 border-white/15 text-white placeholder:text-white/30 focus:border-[#FF6B35] focus:ring-[#FF6B35]/30 rounded-xl h-11"
                          placeholder="e.g. Rahul Sharma"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-white/70">
                          Email Address *
                        </label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          className="bg-black/60 border-white/15 text-white placeholder:text-white/30 focus:border-[#FF6B35] focus:ring-[#FF6B35]/30 rounded-xl h-11"
                          placeholder="e.g. rahul@example.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-white/70">
                        Phone / WhatsApp Number *
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        className="bg-black/60 border-white/15 text-white placeholder:text-white/30 focus:border-[#FF6B35] focus:ring-[#FF6B35]/30 rounded-xl h-11"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-white/70">
                        Detailed Requirement / Query *
                      </label>
                      <Textarea
                        id="message"
                        required
                        value={formData.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        className="bg-black/60 border-white/15 text-white placeholder:text-white/30 focus:border-[#FF6B35] focus:ring-[#FF6B35]/30 rounded-xl min-h-[130px] leading-relaxed"
                        placeholder="Tell us about your learning goals, current background, or project specifications..."
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:shadow-[0_0_45px_rgba(16,185,129,0.7)] transition-all duration-300 rounded-xl h-12 text-base"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin text-white" />
                          Redirecting to WhatsApp...
                        </>
                      ) : (
                        <>
                          <MessageCircle className="w-5 h-5 mr-2 text-white" />
                          Send Inquiry via WhatsApp
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              </CardSpotlight>

              {/* Google Map Card */}
              <CardSpotlight
                color="rgba(255, 107, 53, 0.1)"
                borderGlowColor="rgba(255, 107, 53, 0.3)"
                className="rounded-3xl p-6 text-white space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#FF6B35]" />
                    <h3 className="text-xl font-bold text-white">Find Us On Google Maps</h3>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-[#FF6B35]/40 text-[#FF6B35] hover:bg-[#FF6B35]/10 text-xs font-semibold"
                    asChild
                  >
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Moguls+Court+Building+Basheerbagh+Hyderabad"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open Map
                    </a>
                  </Button>
                </div>
                <div className="w-full h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.2345678901234!2d78.4747!3d17.3850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sMoguls+Court+Building%2C+5-9-59%2F60%2C+Basheerbagh%2C+Hyderabad%2C+Telangana+500001!5e0!3m2!1sen!2sin!4v1703000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="NeoMinds Office Location - Moguls Court Building, Basheerbagh, Hyderabad"
                  />
                </div>
              </CardSpotlight>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;


