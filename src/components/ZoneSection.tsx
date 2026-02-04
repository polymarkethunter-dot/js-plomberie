import { MapPin, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";

const ZoneSection = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Zone d'intervention</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Nous intervenons à <span className="gradient-text">{siteConfig.serviceArea.main}</span> et ses environs
            </h2>

            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              {siteConfig.businessName} intervient sur toute la métropole de {siteConfig.serviceArea.main} et les communes environnantes. 
              Besoin d'un plombier dans votre secteur ? Contactez-nous pour vérifier notre disponibilité.
            </p>

            {/* Zones Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {siteConfig.serviceArea.cities.map((zone, index) => (
                <motion.div
                  key={zone}
                  className="flex items-center gap-2 bg-card rounded-lg px-3 py-2 border border-border/50"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02, x: 3 }}
                >
                  <CheckCircle className="h-4 w-4 text-secondary shrink-0" />
                  <span className="text-sm font-medium text-foreground">{zone}</span>
                </motion.div>
              ))}
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              Et toutes les communes du {siteConfig.serviceArea.department} ({siteConfig.serviceArea.departmentCode})
            </p>
          </motion.div>

          {/* Map */}
          <motion.div 
            className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-elevated"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <iframe
              src={siteConfig.googleMaps.embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Zone d'intervention ${siteConfig.businessName}`}
            />
            
            {/* Map Overlay Badge */}
            <motion.div 
              className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-semibold text-sm text-foreground">{siteConfig.address.street}</p>
                  <p className="text-xs text-muted-foreground">{siteConfig.address.postalCode} {siteConfig.address.city}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ZoneSection;
