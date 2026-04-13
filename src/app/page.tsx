"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { CheckCircle, Search, Shield, Smartphone, Target, Zap } from "lucide-react";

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
      <HeroBillboardTestimonial
      title="Websites Built to Rank, Convert, and Win in the Age of AI"
      description="We design high-converting websites optimized for Google and AI search—so your business gets found, trusted, and chosen."
      background={{ variant: "sparkles-gradient" }}
      testimonials={[
        { id: "1", name: "Sarah J.", handle: "@ceo", testimonial: "Axiora completely transformed our online presence.", icon: Zap },
        { id: "2", name: "Mark D.", handle: "@founder", testimonial: "Finally a website that actually brings in business.", icon: Target }
      ]}
      buttons={[{ text: "Get Your Audit", href: "#contact" }, { text: "See Process", href: "#process" }]}
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      names={[
        "Denver Local Shops",        "Tech Innovators",        "Service Pro Giants",        "Creative Agencies",        "Local Med Spas"
      ]}
      title="Trusted by growing businesses"
      description="Built for SEO, AEO, and real revenue growth."
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      title="The Axiora AI Site System"
      description={[
        "We don't just build websites; we engineer growth platforms.",        "By combining human-centric design with AI-ready architecture, we ensure your business remains competitive in an increasingly automated search landscape."
      ]}
      useInvertedBackground={true}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyOne
      title="What You Get"
      description="Powerful features designed to convert."
      accordionItems={[
        { id: "1", title: "Conversion Focus", content: "Design that turns browsers into buyers." },
        { id: "2", title: "SEO & AEO", content: "Structured for both human and AI search." },
        { id: "3", title: "Performance", content: "Mobile-first, fast-loading, and secure." }
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/a-clean-modern-professional-setting-with-1776102504113-c5ba6f49.png"
      useInvertedBackground={false}
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="process" data-section="process">
      <MetricCardSeven
      title="A Simple, Proven Process"
      description="From strategy to growth, we deliver results."
      animationType="depth-3d"
      metrics={[
        { id: "1", value: "01", title: "Strategy First", items: ["Data-driven analysis", "Competitor research"] },
        { id: "2", value: "02", title: "AI Build", items: ["SEO-ready architecture", "Rapid deployment"] },
        { id: "3", value: "03", title: "Grow", items: ["Performance tracking", "Continuous scaling"] }
      ]}
      useInvertedBackground={true}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      title="What Clients Are Saying"
      description="Real results for real businesses."
      animationType="slide-up"
      textboxLayout="default"
      testimonials={[
        { id: "1", name: "Sarah J.", handle: "@ceo", testimonial: "Axiora completely transformed our online presence." },
        { id: "2", name: "Mark D.", handle: "@founder", testimonial: "Finally a website that actually brings in business." },
        { id: "3", name: "Elena R.", handle: "@owner", testimonial: "They understood exactly what we needed.", icon: CheckCircle }
      ]}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      sideTitle="Frequently Asked Questions"
      sideDescription="Everything you need to know about our process."
      faqs={[
        { id: "1", title: "What makes Axiora different?", content: "Focus on performance and AI-structure." },
        { id: "2", title: "Do you serve Denver?", content: "Yes, we specialize in local Denver growth." }
      ]}
      faqsAnimation="slide-up"
      useInvertedBackground={true}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      title="Get Your Audit"
      description="Record a personalized video breaking down what's missing from your SEO."
      inputs={[
        { name: "name", type: "text", placeholder: "Your Name" },
        { name: "email", type: "email", placeholder: "Your Email" }
      ]}
      useInvertedBackground={false}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Axiora"
      columns={[
        { title: "Navigation", items: [{ label: "Home", href: "#hero" }, { label: "Services", href: "#features" }] },
        { title: "Legal", items: [{ label: "Privacy", href: "#" }, { label: "Terms", href: "#" }] }
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}