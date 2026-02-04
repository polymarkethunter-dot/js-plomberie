import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallButton from "@/components/MobileCallButton";
import { CheckCircle, Award, Shield, Heart, Wrench, Users, Phone } from "lucide-react";
import { motion } from "framer-motion";
import giovanniImage from "@/assets/giovanni-portrait.jpg";
import { siteConfig, certifications } from "@/config/siteConfig";

const QuiSommesNous = () => {
  const values = [
    {
      icon: Heart,
      title: "Passion du Métier",
      description: "Un amour pour le travail bien fait et la satisfaction client"
    },
    {
      icon: Shield,
      title: "Transparence Totale",
      description: "Devis détaillés, pas de surprise sur la facture finale"
    },
    {
      icon: Users,
      title: "Proximité Client",
      description: "À l'écoute de vos besoins, conseils personnalisés"
    },
    {
      icon: Wrench,
      title: "Expertise Technique",
      description: "Formation continue sur les dernières technologies"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Qui Sommes-Nous ? | {siteConfig.businessName} {siteConfig.serviceArea.main}</title>
        <meta name="description" content={`Découvrez ${siteConfig.businessName}, entreprise artisanale à ${siteConfig.serviceArea.main}. Plombier chauffagiste de confiance, expertise et proximité.`} />
      </Helmet>

      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-primary to-foreground py-20 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          <div className="container mx-auto px-4 relative">
            <motion.div 
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                {siteConfig.owner.name} et {siteConfig.businessName}
              </h1>
              <p className="text-xl md:text-2xl text-white/90">
                {siteConfig.owner.title} de Confiance
              </p>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              {/* Photo */}
              <motion.div 
                className="relative"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-elevated">
                  <img 
                    src={giovanniImage} 
                    alt={`${siteConfig.owner.name} - ${siteConfig.owner.title}`} 
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Badge */}
                <motion.div 
                  className="absolute -bottom-4 -right-4 bg-primary text-white px-6 py-3 rounded-xl shadow-lg"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, type: "spring" }}
                >
                  <p className="font-bold">Artisan qualifié</p>
                </motion.div>
              </motion.div>

              {/* Text content */}
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Une Entreprise à Taille Humaine
                </h2>
                
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    <strong className="text-foreground">{siteConfig.businessName}</strong> est née 
                    d'une passion pour le métier et d'une volonté d'offrir un service de qualité aux habitants 
                    de {siteConfig.serviceArea.main} et de sa métropole.
                  </p>
                  
                  <p>
                    En tant qu'artisan indépendant, je m'engage personnellement sur chaque intervention. 
                    Pas de sous-traitance, pas d'intermédiaire : <strong className="text-foreground">c'est moi qui 
                    viens chez vous</strong>, qui analyse votre problème et qui le résout.
                  </p>
                  
                  <p>
                    Ma spécialité ? La <strong className="text-foreground">recherche de fuites non destructive</strong>. 
                    Grâce à des équipements de pointe (caméra thermique, gaz traceur, écoute électro-acoustique), 
                    je localise précisément les fuites enterrées ou encastrées sans casser inutilement.
                  </p>
                  
                  <p>
                    Mon engagement : vous conseiller les <strong className="text-foreground">solutions les plus 
                    adaptées à votre budget</strong>, sans pression commerciale. Un devis détaillé et transparent 
                    vous est toujours remis avant toute intervention.
                  </p>
                </div>

                {/* Company info */}
                <div className="bg-muted/50 rounded-xl p-6 space-y-2 border border-border/50">
                  <p className="font-semibold text-foreground">{siteConfig.legal.companyType} {siteConfig.businessName.toUpperCase()}</p>
                  <p className="text-sm text-muted-foreground">Capital social : {siteConfig.legal.capital}</p>
                  <p className="text-sm text-muted-foreground">SIRET : {siteConfig.legal.siret}</p>
                  <p className="text-sm text-muted-foreground">{siteConfig.address.full}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Nos Valeurs
              </motion.h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {values.map((value, index) => (
                  <motion.div 
                    key={index}
                    className="bg-card rounded-xl p-6 shadow-card text-center hover:shadow-elevated transition-all duration-300 border border-border/50"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                  >
                    <motion.div 
                      className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4"
                      whileHover={{ scale: 1.1, rotate: 10 }}
                    >
                      <value.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div 
                className="text-center mb-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Award className="w-16 h-16 text-primary mx-auto mb-4" />
                </motion.div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                  Certifications & Garanties
                </h2>
                <p className="text-muted-foreground text-lg">
                  Votre tranquillité d'esprit est notre priorité
                </p>
              </motion.div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center gap-4 bg-muted/50 rounded-xl p-4 border border-border/50"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                    <span className="font-medium text-foreground">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary to-primary/80 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <div className="container mx-auto px-4 text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-4">
                Prêt à Travailler avec un Artisan de Confiance ?
              </h2>
              <p className="text-white/90 mb-8 text-lg">
                Contactez-moi pour un devis gratuit et sans engagement
              </p>
              <motion.a
                href={`tel:${siteConfig.phoneInternational}`}
                className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-white/95 transition-colors shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Phone className="w-5 h-5" />
                {siteConfig.phone}
              </motion.a>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCallButton />
    </>
  );
};

export default QuiSommesNous;
