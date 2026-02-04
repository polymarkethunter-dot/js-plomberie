import { Link } from "react-router-dom";
import { Search, Flame, Droplets, Wind, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import leakImage from "@/assets/leak-detection.jpg";
import heatingImage from "@/assets/heating-system.jpg";
import bathroomImage from "@/assets/bathroom-renovation.jpg";
import vmcImage from "@/assets/vmc-system.jpg";

const services = [
  {
    icon: Search,
    title: "Recherche de Fuite Enterrée",
    description: "Détection sans casse grâce à la technologie de pointe : caméra thermique, gaz traceur, écoute acoustique.",
    href: "/services/recherche-fuite",
    image: leakImage,
    color: "from-primary to-primary/70",
  },
  {
    icon: Flame,
    title: "Chauffage & Pompe à Chaleur",
    description: "Installation, entretien et dépannage de chaudières gaz, PAC et systèmes de chauffage.",
    href: "/services/chauffage",
    image: heatingImage,
    color: "from-orange-500 to-orange-400",
  },
  {
    icon: Droplets,
    title: "Plomberie & Sanitaire",
    description: "Rénovation salle de bain, adoucisseur d'eau, débouchage et réparation de fuites.",
    href: "/services/plomberie",
    image: bathroomImage,
    color: "from-secondary to-secondary/70",
  },
  {
    icon: Wind,
    title: "Ventilation (VMC)",
    description: "Installation et entretien VMC pour une qualité d'air optimale et lutter contre l'humidité.",
    href: "/services/vmc",
    image: vmcImage,
    color: "from-emerald-500 to-emerald-400",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const ServicesSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Nos <span className="gradient-text">Services Phares</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Des solutions professionnelles pour tous vos besoins en plomberie et chauffage
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants}>
              <Link
                to={service.href}
                className="group block bg-card rounded-2xl overflow-hidden border border-border/50 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className={`absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg`}>
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Link Arrow */}
                  <div className="flex items-center text-primary font-medium text-sm">
                    <span>En savoir plus</span>
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
