import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallButton from "@/components/MobileCallButton";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Calendar, ImageIcon } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

type Category = "all" | "plomberie" | "chauffage";

interface Project {
  id: number;
  title: string;
  category: Category;
  location: string;
  description: string;
  image: string;
  date: string;
}

const Realisations = () => {
  const [activeFilter, setActiveFilter] = useState<Category>("all");

  const filters: { key: Category; label: string }[] = [
    { key: "all", label: "Tous les projets" },
    { key: "plomberie", label: "Plomberie & Salle de bain" },
    { key: "chauffage", label: "Chauffage & Installation" }
  ];

  // Placeholder projects - À personnaliser avec vos réalisations
  const projects: Project[] = [
    {
      id: 1,
      title: "Rénovation salle de bain",
      category: "plomberie",
      location: "Votre ville",
      description: "Décrivez ici votre projet de rénovation de salle de bain. Mentionnez les travaux réalisés, les matériaux utilisés et les points forts de cette réalisation.",
      image: "", // Ajouter votre image
      date: "Mois 2024"
    },
    {
      id: 2,
      title: "Installation sanitaire",
      category: "plomberie",
      location: "Votre ville",
      description: "Décrivez ici votre projet d'installation sanitaire. Détaillez les équipements installés et la qualité de finition apportée.",
      image: "", // Ajouter votre image
      date: "Mois 2024"
    },
    {
      id: 3,
      title: "Installation chaudière",
      category: "chauffage",
      location: "Votre ville",
      description: "Décrivez ici votre projet d'installation de chaudière. Mentionnez la marque, le type d'installation et les avantages pour le client.",
      image: "", // Ajouter votre image
      date: "Mois 2024"
    },
    {
      id: 4,
      title: "Création salle d'eau",
      category: "plomberie",
      location: "Votre ville",
      description: "Décrivez ici votre projet de création de salle d'eau. Expliquez les contraintes techniques surmontées et le résultat final.",
      image: "", // Ajouter votre image
      date: "Mois 2024"
    },
    {
      id: 5,
      title: "Remplacement système chauffage",
      category: "chauffage",
      location: "Votre ville",
      description: "Décrivez ici votre projet de remplacement de système de chauffage. Indiquez les économies d'énergie réalisées et le confort apporté.",
      image: "", // Ajouter votre image
      date: "Mois 2024"
    },
    {
      id: 6,
      title: "Installation radiateurs",
      category: "chauffage",
      location: "Votre ville",
      description: "Décrivez ici votre projet d'installation de radiateurs. Mentionnez le nombre de radiateurs, le type choisi et la qualité de l'installation.",
      image: "", // Ajouter votre image
      date: "Mois 2024"
    }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94] as const
      }
    }
  };

  // Composant placeholder pour les images manquantes
  const ImagePlaceholder = () => (
    <div className="w-full h-full bg-muted flex flex-col items-center justify-center text-muted-foreground">
      <ImageIcon className="w-12 h-12 mb-2 opacity-50" />
      <span className="text-sm">Ajouter une image</span>
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Nos Réalisations | {siteConfig.businessName} - Travaux Plomberie Chauffage</title>
        <meta name="description" content={`Découvrez nos réalisations en plomberie et chauffage à ${siteConfig.serviceArea.main}. Photos de chantiers et projets réalisés par ${siteConfig.businessName}.`} />
      </Helmet>

      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-primary to-primary/90 py-16 md:py-24 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-white/20 blur-3xl" />
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <motion.div 
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary-foreground">
                Nos Réalisations
              </h1>
              <p className="text-xl text-primary-foreground/90">
                Découvrez quelques-uns de nos chantiers réalisés à {siteConfig.serviceArea.main} et ses environs
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 bg-background border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-3">
              {filters.map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                    activeFilter === filter.key
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <motion.div 
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                key={activeFilter}
              >
                {filteredProjects.map((project) => (
                  <motion.div 
                    key={project.id}
                    variants={itemVariants}
                    className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group border border-border"
                    whileHover={{ y: -5 }}
                  >
                    {/* Image */}
                    <div className="aspect-[4/3] relative overflow-hidden">
                      {project.image ? (
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <ImagePlaceholder />
                      )}
                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Category badge */}
                      <div className="absolute top-4 left-4">
                        <span className={`px-4 py-1.5 rounded-full text-xs font-semibold text-white shadow-lg ${
                          project.category === "plomberie" 
                            ? "bg-secondary" 
                            : "bg-orange-500"
                        }`}>
                          {project.category === "plomberie" ? "Plomberie" : "Chauffage"}
                        </span>
                      </div>

                      {/* Date badge */}
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/90 text-foreground shadow-lg flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {project.date}
                        </span>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-lg font-bold mb-2 text-card-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-3">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>{project.location}</span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {filteredProjects.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Aucune réalisation dans cette catégorie pour le moment.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-background border-y border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
              {[
                { value: "XX+", label: "Années d'expérience" },
                { value: "XXX+", label: "Chantiers réalisés" },
                { value: "100%", label: "Clients satisfaits" },
                { value: "XXh", label: "Réponse rapide" }
              ].map((stat, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary to-primary/90 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/20 blur-3xl" />
          </div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-primary-foreground mb-4">
                Vous Avez un Projet ?
              </h2>
              <p className="text-primary-foreground/90 mb-8 text-lg max-w-2xl mx-auto">
                Contactez-nous pour discuter de votre projet et obtenir un devis gratuit sous 24h
              </p>
              <Button asChild size="lg" variant="secondary" className="shadow-lg">
                <Link to="/contact">
                  Demander un Devis Gratuit
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCallButton />
    </>
  );
};

export default Realisations;
