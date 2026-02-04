import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

interface ServiceHeroProps {
  backgroundImage: string;
  icon: LucideIcon;
  iconLabel: string;
  title: string;
  subtitle: string;
  description: string;
  primaryButtonText: string;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
}

const ServiceHero = ({
  backgroundImage,
  icon: Icon,
  iconLabel,
  title,
  subtitle,
  description,
  primaryButtonText,
  gradientFrom = "from-primary",
  gradientVia = "via-primary",
  gradientTo = "to-foreground",
}: ServiceHeroProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  // Preload image
  useEffect(() => {
    const img = new Image();
    img.src = backgroundImage;
    if (img.complete) {
      setImageLoaded(true);
    } else {
      img.onload = () => setImageLoaded(true);
    }
  }, [backgroundImage]);

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background - Gradient base (always visible, no flash) */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradientFrom} ${gradientVia} ${gradientTo}`} />
      
      {/* Background Image with Fade Overlay */}
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt=""
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        {/* Gradient Overlay for fade effect */}
        <div className={`absolute inset-0 bg-gradient-to-br ${gradientFrom} ${gradientVia} ${gradientTo} opacity-85`} />
        {/* Additional dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Icon className="w-5 h-5" />
            <span className="font-medium">{iconLabel}</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            {title}
            <span className="block mt-2 text-white/80">{subtitle}</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/85 mb-8 max-w-3xl mx-auto">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="xl"
              className="bg-white text-foreground hover:bg-white/90 shadow-lg"
            >
              <a href={`tel:${siteConfig.phoneInternational}`}>
                <Phone className="w-5 h-5 mr-2" />
                {primaryButtonText}
              </a>
            </Button>
            <Button
              asChild
              size="xl"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              <Link to="/contact">
                Demander un Devis
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceHero;
