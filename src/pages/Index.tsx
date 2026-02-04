import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallButton from "@/components/MobileCallButton";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WhyUsSection from "@/components/WhyUsSection";
import ZoneSection from "@/components/ZoneSection";
import ContactSection from "@/components/ContactSection";
import { Helmet } from "react-helmet-async";
import { siteConfig } from "@/config/siteConfig";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>{siteConfig.seo.defaultTitle}</title>
        <meta
          name="description"
          content={siteConfig.seo.defaultDescription}
        />
        <meta name="keywords" content={`plombier ${siteConfig.serviceArea.main.toLowerCase()}, chauffage, dépannage plomberie, recherche fuite`} />
        <link rel="canonical" href={siteConfig.seo.siteUrl} />
        
        {/* Open Graph */}
        <meta property="og:title" content={siteConfig.seo.defaultTitle} />
        <meta property="og:description" content={siteConfig.seo.defaultDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="fr_FR" />

        {/* Schema.org JSON-LD */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Plumber",
            "name": siteConfig.businessName,
            "founder": {
              "@type": "Person",
              "name": siteConfig.owner.name
            },
            "address": {
              "@type": "PostalAddress",
              "streetAddress": siteConfig.address.street,
              "addressLocality": siteConfig.address.city,
              "postalCode": siteConfig.address.postalCode,
              "addressCountry": siteConfig.address.country
            },
            "telephone": siteConfig.phoneInternational,
            "priceRange": "$$",
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": siteConfig.hours.opens,
              "closes": siteConfig.hours.closes
            },
            "areaServed": siteConfig.serviceArea.cities,
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": siteConfig.rating.value,
              "reviewCount": siteConfig.rating.count
            }
          })}
        </script>
      </Helmet>

      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <TestimonialsSection />
        <WhyUsSection />
        <ZoneSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileCallButton />
    </>
  );
};

export default Index;
