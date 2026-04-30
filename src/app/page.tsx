"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Award, Briefcase, MessageCircle, Shield, ShoppingCart, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSmallSizeMediumTitles"
        background="none"
        cardStyle="soft-shadow"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Marketplace",
          id: "marketplace",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="CampusConnect"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "plain",
      }}
      title="Empowering the Campus Community"
      description="The ultimate marketplace and skill exchange platform, exclusive to verified students."
      buttons={[
        {
          text: "Get Started",
          href: "#",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/people-business-technology-communication_273609-6340.jpg?_wi=1",
          imageAlt: "student campus tech digital platform",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169856.jpg",
          imageAlt: "student campus tech digital platform",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/reading-female-sitting-stairs-with-book_23-2147864197.jpg?_wi=1",
          imageAlt: "student campus tech digital platform",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/banking-app-interface-theme_23-2148589531.jpg",
          imageAlt: "student campus tech digital platform",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/banking-app-interface-template-collection_23-2148593866.jpg",
          imageAlt: "student campus tech digital platform",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/app-learn-languages_23-2148609716.jpg",
          imageAlt: "student campus tech digital platform",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Building a Better Campus Ecosystem"
      metrics={[
        {
          icon: Users,
          label: "Verified Students",
          value: "10k+",
        },
        {
          icon: Briefcase,
          label: "Skills Shared",
          value: "500+",
        },
        {
          icon: ShoppingCart,
          label: "Items Traded",
          value: "2000+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Secure Marketplace",
          description: "Buy and sell used items securely within your college community.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-vector/flat-design-product-card-template_23-2149678495.jpg?_wi=1",
            imageAlt: "marketplace UI card listing",
          },
          items: [
            {
              icon: Shield,
              text: "Verified Users",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/people-business-technology-communication_273609-6340.jpg?_wi=2",
          imageAlt: "marketplace UI card listing",
        },
        {
          title: "Skill Exchange",
          description: "Offer your tutoring, coding, or design skills to peers.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/laptop-with-blank-screen-surrounded-by-shopping-cart-palm-tree-sheep_187299-47338.jpg",
            imageAlt: "marketplace UI card listing",
          },
          items: [
            {
              icon: Award,
              text: "Verified Ratings",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/african-woman-sitting-outdoors-park-using-laptop-computer_171337-13800.jpg",
          imageAlt: "marketplace UI card listing",
        },
        {
          title: "Trusted Community",
          description: "Connect directly with peers and build trust through ratings.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-vector/purchase-online-concept-app_23-2148651948.jpg",
            imageAlt: "marketplace UI card listing",
          },
          items: [
            {
              icon: MessageCircle,
              text: "In-app Chat",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/young-female-adult-listening-therapy-music-working-her-bachelor-paper_482257-123353.jpg",
          imageAlt: "marketplace UI card listing",
        },
      ]}
      title="Everything You Need, One Platform"
      description="Simplify your campus life with centralized buying, selling, and skill-based collaboration."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Growing Fast"
      tag="Milestones"
      metrics={[
        {
          id: "m1",
          value: "12",
          description: "Campuses Joined",
        },
        {
          id: "m2",
          value: "85%",
          description: "Student Satisfaction",
        },
        {
          id: "m3",
          value: "$100k+",
          description: "Value Exchanged",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="marketplace" data-section="marketplace">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Tech",
          name: "Used Laptop",
          price: "$450",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/jars-with-brushes-spatulas_23-2147802020.jpg?_wi=1",
          imageAlt: "used laptop for sale",
        },
        {
          id: "p2",
          brand: "Gear",
          name: "Camera Lens",
          price: "$120",
          rating: 4,
          reviewCount: "8",
          imageSrc: "http://img.b2bpic.net/free-photo/camera-lens-binocular-canvas-shoes-sports-bottle-retro-wooden-table_1387-38.jpg",
          imageAlt: "used laptop for sale",
        },
        {
          id: "p3",
          brand: "Study",
          name: "Textbooks",
          price: "$40",
          rating: 5,
          reviewCount: "20",
          imageSrc: "http://img.b2bpic.net/free-photo/asia-woman-shopping-online-home-searching-product-shopping-website-pay-by-credit-card-copyspace-shopping-online-delivery-product-home-concept_1421-147.jpg",
          imageAlt: "used laptop for sale",
        },
        {
          id: "p4",
          brand: "Music",
          name: "Headphones",
          price: "$80",
          rating: 4,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-girl-with-books_93675-134274.jpg",
          imageAlt: "used laptop for sale",
        },
        {
          id: "p5",
          brand: "Art",
          name: "Art Supplies",
          price: "$30",
          rating: 5,
          reviewCount: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-using-mobile-phone-while-repairing-bicycle_1170-2414.jpg",
          imageAlt: "used laptop for sale",
        },
        {
          id: "p6",
          brand: "Travel",
          name: "Bicycle",
          price: "$150",
          rating: 4,
          reviewCount: "10",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-reading-library-with-her-friend_1098-2271.jpg",
          imageAlt: "used laptop for sale",
        },
      ]}
      title="Popular Listings"
      description="Check out some of the most recent items listed by your peers."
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
          title: "Computer Science Student",
          quote: "I found a great tutor for my C++ class. Life saver!",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/african-woman-sitting-outdoors-park-using-laptop-computer_171337-13800.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/people-business-technology-communication_273609-6340.jpg?_wi=3",
          imageAlt: "university student portrait",
        },
        {
          id: "2",
          name: "Mark D.",
          date: "Nov 2023",
          title: "Arts Student",
          quote: "Sold my old camera in just two hours on this app.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-female-adult-listening-therapy-music-working-her-bachelor-paper_482257-123353.jpg",
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-product-card-template_23-2149678495.jpg?_wi=2",
          imageAlt: "university student portrait",
        },
        {
          id: "3",
          name: "Emily R.",
          date: "Dec 2023",
          title: "Business Major",
          quote: "Everything is verified, so I felt safe transacting here.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/smiling-woman-correcting-chart_23-2147707727.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-holding-papers_23-2149647836.jpg",
          imageAlt: "university student portrait",
        },
        {
          id: "4",
          name: "David K.",
          date: "Jan 2024",
          title: "Engineering Student",
          quote: "The skill exchange is so intuitive. Great experience.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/smiling-confidently-pointing-own-broad-smile_1194-413860.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/jars-with-brushes-spatulas_23-2147802020.jpg?_wi=2",
          imageAlt: "university student portrait",
        },
        {
          id: "5",
          name: "Jessica B.",
          date: "Feb 2024",
          title: "Graphic Designer",
          quote: "Amazing community and very reliable platform.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169856.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/reading-female-sitting-stairs-with-book_23-2147864197.jpg?_wi=2",
          imageAlt: "university student portrait",
        },
      ]}
      title="Trusted by Students"
      description="See what your peers are saying about the platform."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "How do I sign up?",
          content: "Just use your official college email ID.",
        },
        {
          id: "q2",
          title: "Are all users verified?",
          content: "Yes, we verify all users through their college emails.",
        },
        {
          id: "q3",
          title: "Is there a fee?",
          content: "Currently, the service is free for basic transactions.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Still have questions? Check our help center."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Ready to get started?"
      description="Sign up with your campus email today and join our growing student ecosystem."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="CampusConnect"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
