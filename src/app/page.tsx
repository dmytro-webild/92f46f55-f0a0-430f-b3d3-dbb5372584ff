"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import TextAbout from '@/components/sections/about/TextAbout';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { CheckCircle, Search, Shield, Smartphone, Target, Zap, ChevronRight } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeLargeTitles"
        background="grid"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        { name: "Home", id: "hero" },
        { name: "Process", id: "process" },
        { name: "Services", id: "features" },
        { name: "Testimonials", id: "testimonials" },
        { name: "FAQ", id: "faq" },
      ]}
      brandName="Axiora"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{ variant: "sparkles-gradient" }}
      logoText="Websites Built to Rank, Convert, and Win in the Age of AI"
      description="We design high-converting websites optimized for Google and AI search—so your business gets found, trusted, and chosen. \n\nHelping Denver businesses grow with AI-optimized websites"
      buttons={[
        { text: "Get Your Free 5-Minute Website Audit Video", href: "#contact" },
        { text: "See How It Works", href: "#process" },
      ]}
      buttonAnimation="slide-up"
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/a-futuristic-digital-workspace-interface-1776102494702-945e95f3.png?_wi=1"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={["Denver Local Shops", "Tech Innovators", "Service Pro Giants", "Creative Agencies", "Local Med Spas", "Building Contractors", "Growth Partners"]}
      title="Trusted by growing Denver businesses"
      description="Built for SEO, AEO, and real revenue growth."
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      title="The Axiora AI Site System: Designed to convert visitors into loyal clients using next-gen strategy and AI performance."
      useInvertedBackground={false}
      buttons={[{ text: "Learn More" }]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSixteen
      animationType="blur-reveal"
      textboxLayout="default"
      useInvertedBackground={false}
      title="What You Get"
      description="Powerful features designed to convert."
      positiveCard={{ items: ["High Conversion Focus", "SEO & AEO Architecture", "Performance Optimized"] }}
      negativeCard={{ items: ["No Fluff/Slow Code", "No Outdated SEO", "No Generic Designs"] }}
    />
  </div>

  <div id="process" data-section="process">
      <MetricCardThree
      animationType="blur-reveal"
      textboxLayout="default"
      useInvertedBackground={false}
      title="A Simple, Proven Process"
      description="From strategy to growth, we deliver results."
      metrics={[
        { id: "1", icon: Target, title: "Strategy First", value: "Data-driven" },
        { id: "2", icon: Zap, title: "AI Build", value: "SEO/AEO" },
        { id: "3", icon: CheckCircle, title: "Growth", value: "Scale" },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="blur-reveal"
      textboxLayout="default"
      useInvertedBackground={false}
      title="What Clients Are Saying"
      description="Real results for real businesses."
      kpiItems={[{ value: "150%", label: "Lead Growth" }, { value: "45%", label: "Bounce Rate Reduction" }, { value: "2x", label: "Speed Gain" }]}
      testimonials={[
        { id: "1", name: "Sarah J.", role: "CEO", company: "Denver Tech", rating: 5 },
        { id: "2", name: "Mark D.", role: "Founder", company: "Local Growth", rating: 5 },
      ]}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      faqsAnimation="blur-reveal"
      useInvertedBackground={false}
      sideTitle="Frequently Asked Questions"
      sideDescription="Everything you need to know."
      faqs={[
        { id: "1", title: "What makes Axiora different?", content: "We focus on performance and AI-structure." },
        { id: "2", title: "How long does it take?", content: "Typically 2-4 weeks." },
        { id: "3", title: "What is AEO?", content: "Optimizing for AI answers." },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      tag="Get Started"
      title="Get Your Free 5-Minute Website Audit Video"
      description="Record a personalized video breaking down what's missing from your SEO and how to fix it fast."
      useInvertedBackground={false}
      background={{ variant: "sparkles-gradient" }}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Axiora"
      copyrightText="© 2025 | Axiora"
      socialLinks={[{ icon: ChevronRight, href: "#", ariaLabel: "Social" }]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}