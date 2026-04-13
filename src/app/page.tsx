"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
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
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Process",
          id: "process",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
      ]}
      brandName="Axiora"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "sparkles-gradient",
      }}
      logoText="Websites Built to Rank, Convert, and Win in the Age of AI"
      description="We design high-converting websites optimized for Google and AI search—so your business gets found, trusted, and chosen. \n\nHelping Denver businesses grow with AI-optimized websites"
      buttons={[
        {
          text: "Get Your Free 5-Minute Website Audit Video",
          href: "#contact",
        },
        {
          text: "See How It Works",
          href: "#process",
        },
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
      names={[
        "Denver Local Shops",
        "Tech Innovators",
        "Service Pro Giants",
        "Creative Agencies",
        "Local Med Spas",
        "Building Contractors",
        "Growth Partners",
      ]}
      title="Trusted by growing Denver businesses"
      description="Built for SEO, AEO, and real revenue growth."
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "The Axiora AI Site System: ",
        },
        {
          type: "image",
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/a-clean-modern-professional-setting-with-1776102504113-c5ba6f49.png",
          alt: "Strategy",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: CheckCircle,
          title: "Conversion Focus",
          description: "Design that turns browsers into buyers.",
        },
        {
          icon: Search,
          title: "SEO & AEO",
          description: "Structured for both human and AI search.",
        },
        {
          icon: Zap,
          title: "Performance First",
          description: "Mobile-first, fast-loading, and secure.",
        },
        {
          icon: Target,
          title: "Strategic CTA",
          description: "Clear messaging at every turn.",
        },
        {
          icon: Shield,
          title: "Trust Built-in",
          description: "Messaging that builds instant credibility.",
        },
        {
          icon: Smartphone,
          title: "Mobile Optimized",
          description: "Looks perfect on every device.",
        },
      ]}
      title="What You Get"
      description="Powerful features designed to convert."
    />
  </div>

  <div id="process" data-section="process">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "01",
          title: "Strategy First",
          description: "Data-driven plans for your business goals.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/abstract-icon-representing-conversion-op-1776102525274-ec74de95.png?_wi=1",
        },
        {
          id: "2",
          value: "02",
          title: "AI Build",
          description: "SEO and AI-structured site development.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/abstract-icon-for-seo-magnifying-glass-o-1776102533689-a6a035c1.png?_wi=1",
        },
        {
          id: "3",
          value: "03",
          title: "Grow",
          description: "Launched, optimized, and ready to scale.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/abstract-icon-representing-ai-structure--1776102542016-88f6b4f4.png",
        },
      ]}
      title="A Simple, Proven Process"
      description="From strategy to growth, we deliver results."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          date: "Oct 2023",
          title: "CEO",
          quote: "Axiora completely transformed our online presence. We started getting leads within days of launch.",
          tag: "5 Stars",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/professional-headshot-of-a-happy-busines-1776102552221-5c3136c1.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/a-futuristic-digital-workspace-interface-1776102494702-945e95f3.png?_wi=2",
          imageAlt: "Professional headshot of a happy business owner, soft studio lighting, neutral background.",
        },
        {
          id: "2",
          name: "Mark D.",
          date: "Nov 2023",
          title: "Founder",
          quote: "Finally a website that actually brings in business. Best investment we’ve made.",
          tag: "5 Stars",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/professional-headshot-of-a-female-entrep-1776102561034-95420ec7.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/a-clean-modern-professional-setting-with-1776102504113-c5ba6f49.png",
          imageAlt: "Professional headshot of a happy business owner, soft studio lighting, neutral background.",
        },
        {
          id: "3",
          name: "Elena R.",
          date: "Dec 2023",
          title: "Owner",
          quote: "They understood exactly what we needed and executed perfectly. Highly recommend.",
          tag: "5 Stars",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/professional-headshot-of-a-confident-tec-1776102572010-d1f274b4.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/minimalist-representation-of-a-video-rep-1776102513494-ce9cd39b.png",
          imageAlt: "Professional headshot of a happy business owner, soft studio lighting, neutral background.",
        },
        {
          id: "4",
          name: "David K.",
          date: "Jan 2024",
          title: "Director",
          quote: "The AI integration has already boosted our traffic significantly.",
          tag: "5 Stars",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/professional-headshot-of-a-successful-ma-1776102580507-006b03ed.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/abstract-icon-representing-conversion-op-1776102525274-ec74de95.png?_wi=2",
          imageAlt: "Professional headshot of a happy business owner, soft studio lighting, neutral background.",
        },
        {
          id: "5",
          name: "Jessica M.",
          date: "Feb 2024",
          title: "Manager",
          quote: "Professional, fast, and results-oriented. A+ team.",
          tag: "5 Stars",
          avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/professional-headshot-of-a-modern-creati-1776102590448-81abdff6.png",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/abstract-icon-for-seo-magnifying-glass-o-1776102533689-a6a035c1.png?_wi=2",
          imageAlt: "Professional headshot of a happy business owner, soft studio lighting, neutral background.",
        },
      ]}
      title="What Clients Are Saying"
      description="Real results for real businesses."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "What makes Axiora different?",
          content: "We focus on performance and AI-structure, not just design.",
        },
        {
          id: "2",
          title: "Do you only work with new websites?",
          content: "No, we also redesign outdated sites.",
        },
        {
          id: "3",
          title: "How long does it take?",
          content: "Typically 2-4 weeks depending on scope.",
        },
        {
          id: "4",
          title: "What is AEO?",
          content: "AEO optimizes content so AI tools like ChatGPT can recommend you.",
        },
        {
          id: "5",
          title: "Do you serve Denver?",
          content: "Yes, we specialize in helping local Denver businesses grow.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CIznw66EMKICHOG1DhcWJh8Qxx/a-clean-modern-professional-setting-with-1776102599217-4d4ed7cf.png"
      title="Frequently Asked Questions"
      description="Everything you need to know."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Get Started"
      title="Get Your Free 5-Minute Website Audit Video"
      description="Record a personalized video breaking down what's missing from your SEO and how to fix it fast."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Axiora"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
