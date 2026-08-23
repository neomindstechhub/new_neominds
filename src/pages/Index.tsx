import ExploreAddOns from "@/components/ExploreAddOns";
import ScrollWords from "@/components/ScrollWords";
import ProblemStatement from "@/components/ProblemStatement";
import NeoMindsDifference from "@/components/NeoMindsDifference";
import GoogleReviews from "@/components/GoogleReviews";
import InstagramFeed from "@/components/InstagramFeed";
import HowItWorks3D from "@/components/HowItWorks3D";
import ClientProjects3D from "@/components/ClientProjects3D";
import MentorsShowcase from "@/components/MentorsShowcase";
import HomepageFAQ, { HOMEPAGE_FAQS } from "@/components/HomepageFAQ";
import FinalCTABanner from "@/components/FinalCTABanner";
import IndustryPartnerships from "@/components/IndustryPartnerships";
import SEO from "@/components/SEO";
import { getOrganizationSchema, getLocalBusinessSchema, getWebSiteSchema, getFAQSchema } from "@/lib/structuredData";
import Hero11 from "@/components/lightswind/Hero11";

const Index = () => {
  const organizationSchema = getOrganizationSchema();
  const websiteSchema = getWebSiteSchema();
  const localBusinessSchema = getLocalBusinessSchema();
  const faqSchema = getFAQSchema(HOMEPAGE_FAQS.map(f => ({ question: f.question, answer: f.answer })));

  return (
    <>
      <SEO
        title="India's AI Studio & Bootcamp | NeoMinds TechHub | Build AI Products"
        description="NeoMinds TechHub is India's leading AI studio and bootcamp. We build AI products for businesses and train engineers using those same real client projects."
        keywords="AI studio India, AI bootcamp India, AI product development Hyderabad, AI services India, hands-on AI training, real client projects, machine learning bootcamp, NeoMinds TechHub, data science course, AI agency India"
        url="/"
        structuredData={[organizationSchema, websiteSchema, localBusinessSchema, faqSchema]}
      />
      <div className="min-h-screen bg-transparent pt-24 sm:pt-28 md:pt-32 lg:pt-36 overflow-x-hidden relative">

        {/* ── Hero Section (Lightswind Hero11 3D) ── */}
        <Hero11 />

        {/* ── Industry Partnerships ── */}
        <IndustryPartnerships />

        {/* ── Problem Statement ── */}
        <ProblemStatement />

        {/* ── NeoMinds Difference ── */}
        <NeoMindsDifference />

        {/* ── How It Works (3D Roadmap) ── */}
        <HowItWorks3D />

        {/* ── Domain Programs ── */}
        <div id="domain-programs" className="scroll-mt-24">
          {/* Sticky scroll layout with built-in header */}
          <ExploreAddOns />
        </div>

        {/* ── Featured Live Client Projects (3D Showcase) ── */}
        <ClientProjects3D />

        {/* ── Google Reviews ── */}
        <GoogleReviews />

        {/* ── Meet Your Mentors (3D Cards) ── */}
        <MentorsShowcase />

        {/* ── Instagram Feed ── */}
        <InstagramFeed />

        {/* ── Homepage FAQ Accordion ── */}
        <HomepageFAQ />

        {/* ── Final Hero CTA Banner ── */}
        <FinalCTABanner />

        {/* ── Scroll Words ── */}
        <ScrollWords />

      </div>
    </>
  );
};

export default Index;
